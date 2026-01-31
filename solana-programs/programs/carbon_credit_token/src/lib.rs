use anchor_lang::prelude::*;
use anchor_spl::token::{self, Mint, Token, TokenAccount, MintTo};

declare_id!("CCTok1111111111111111111111111111111111111");

#[program]
pub mod carbon_credit_token {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let authority = &mut ctx.accounts.authority;
        authority.authority = ctx.accounts.admin.key();
        authority.total_supply = 0;
        authority.bump = ctx.bumps.authority;
        Ok(())
    }

    pub fn mint_credits(
        ctx: Context<MintCredits>,
        amount: u64,
        project_name: String,
        land_coordinates: String,
        ndvi_reading_id: u64,
    ) -> Result<()> {
        // Verify the signer is authorized
        require!(
            ctx.accounts.authority.authority == ctx.accounts.signer.key(),
            ErrorCode::Unauthorized
        );

        // Mint tokens to recipient
        let cpi_accounts = MintTo {
            mint: ctx.accounts.mint.to_account_info(),
            to: ctx.accounts.recipient_token_account.to_account_info(),
            authority: ctx.accounts.authority.to_account_info(),
        };
        let seeds = &[
            b"authority".as_ref(),
            &[ctx.accounts.authority.bump],
        ];
        let signer = &[&seeds[..]];
        let cpi_program = ctx.accounts.token_program.to_account_info();
        let cpi_ctx = CpiContext::new_with_signer(cpi_program, cpi_accounts, signer);
        token::mint_to(cpi_ctx, amount)?;

        // Create credit batch record
        let credit_batch = &mut ctx.accounts.credit_batch;
        credit_batch.batch_id = ctx.accounts.authority.total_supply + 1;
        credit_batch.project_contract = ctx.accounts.project_contract.key();
        credit_batch.recipient = ctx.accounts.recipient.key();
        credit_batch.amount = amount;
        credit_batch.mint_timestamp = Clock::get()?.unix_timestamp;
        credit_batch.project_name = project_name;
        credit_batch.land_coordinates = land_coordinates;
        credit_batch.ndvi_reading_id = ndvi_reading_id;
        credit_batch.retired = false;

        // Update total supply
        ctx.accounts.authority.total_supply += 1;

        emit!(CreditsMinted {
            batch_id: credit_batch.batch_id,
            recipient: ctx.accounts.recipient.key(),
            amount,
            project_name: credit_batch.project_name.clone(),
        });

        Ok(())
    }

    pub fn get_balance(ctx: Context<GetBalance>) -> Result<u64> {
        Ok(ctx.accounts.token_account.amount)
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = admin,
        space = 8 + 32 + 8 + 1,
        seeds = [b"authority"],
        bump
    )]
    pub authority: Account<'info, ProgramAuthority>,
    
    #[account(mut)]
    pub admin: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct MintCredits<'info> {
    #[account(
        mut,
        seeds = [b"authority"],
        bump = authority.bump
    )]
    pub authority: Account<'info, ProgramAuthority>,
    
    #[account(mut)]
    pub mint: Account<'info, Mint>,
    
    #[account(mut)]
    pub recipient_token_account: Account<'info, TokenAccount>,
    
    /// CHECK: This is the recipient's public key
    pub recipient: AccountInfo<'info>,
    
    /// CHECK: This is the project contract address
    pub project_contract: AccountInfo<'info>,
    
    #[account(
        init,
        payer = signer,
        space = 8 + CreditBatch::INIT_SPACE,
        seeds = [b"credit_batch", authority.total_supply.to_le_bytes().as_ref()],
        bump
    )]
    pub credit_batch: Account<'info, CreditBatch>,
    
    #[account(mut)]
    pub signer: Signer<'info>,
    
    pub token_program: Program<'info, Token>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct GetBalance<'info> {
    pub token_account: Account<'info, TokenAccount>,
}

#[account]
pub struct ProgramAuthority {
    pub authority: Pubkey,
    pub total_supply: u64,
    pub bump: u8,
}

#[account]
#[derive(InitSpace)]
pub struct CreditBatch {
    pub batch_id: u64,
    pub project_contract: Pubkey,
    pub recipient: Pubkey,
    pub amount: u64,
    pub mint_timestamp: i64,
    #[max_len(100)]
    pub project_name: String,
    #[max_len(200)]
    pub land_coordinates: String,
    pub ndvi_reading_id: u64,
    pub retired: bool,
}

#[event]
pub struct CreditsMinted {
    pub batch_id: u64,
    pub recipient: Pubkey,
    pub amount: u64,
    pub project_name: String,
}

#[error_code]
pub enum ErrorCode {
    #[msg("Unauthorized access")]
    Unauthorized,
}

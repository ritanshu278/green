use anchor_lang::prelude::*;
use anchor_spl::token::{self, Token, TokenAccount, Transfer};

declare_id!("GWall1111111111111111111111111111111111111");

#[program]
pub mod government_wallet {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let wallet = &mut ctx.accounts.wallet;
        wallet.authority = ctx.accounts.admin.key();
        wallet.balance = 0;
        wallet.total_minted = 0;
        wallet.total_allocated = 0;
        wallet.bump = ctx.bumps.wallet;
        Ok(())
    }

    pub fn update_balance(
        ctx: Context<UpdateBalance>,
        new_balance: u64,
        operation: BalanceOperation,
    ) -> Result<()> {
        require!(
            ctx.accounts.wallet.authority == ctx.accounts.authority.key(),
            ErrorCode::Unauthorized
        );

        let wallet = &mut ctx.accounts.wallet;
        
        match operation {
            BalanceOperation::Mint => {
                wallet.balance = wallet.balance.checked_add(new_balance).unwrap();
                wallet.total_minted = wallet.total_minted.checked_add(new_balance).unwrap();
            }
            BalanceOperation::Allocate => {
                require!(
                    wallet.balance >= new_balance,
                    ErrorCode::InsufficientBalance
                );
                wallet.balance = wallet.balance.checked_sub(new_balance).unwrap();
                wallet.total_allocated = wallet.total_allocated.checked_add(new_balance).unwrap();
            }
        }

        emit!(BalanceUpdated {
            new_balance: wallet.balance,
            operation,
            amount: new_balance,
        });

        Ok(())
    }

    pub fn allocate_credits_to_company(
        ctx: Context<AllocateCredits>,
        amount: u64,
        allocation_id: String,
    ) -> Result<()> {
        require!(
            ctx.accounts.wallet.authority == ctx.accounts.authority.key(),
            ErrorCode::Unauthorized
        );

        let wallet = &mut ctx.accounts.wallet;
        
        require!(
            wallet.balance >= amount,
            ErrorCode::InsufficientBalance
        );

        // Create allocation record
        let allocation = &mut ctx.accounts.allocation;
        allocation.allocation_id = allocation_id.clone();
        allocation.company = ctx.accounts.company.key();
        allocation.amount = amount;
        allocation.timestamp = Clock::get()?.unix_timestamp;
        allocation.completed = true;

        // Update wallet balance
        wallet.balance = wallet.balance.checked_sub(amount).unwrap();
        wallet.total_allocated = wallet.total_allocated.checked_add(amount).unwrap();

        emit!(CreditsAllocated {
            company: ctx.accounts.company.key(),
            amount,
            allocation_id,
        });

        Ok(())
    }

    pub fn get_government_balance(ctx: Context<GetBalance>) -> Result<u64> {
        Ok(ctx.accounts.wallet.balance)
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = admin,
        space = 8 + GovernmentWallet::INIT_SPACE,
        seeds = [b"government_wallet"],
        bump
    )]
    pub wallet: Account<'info, GovernmentWallet>,
    
    #[account(mut)]
    pub admin: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct UpdateBalance<'info> {
    #[account(
        mut,
        seeds = [b"government_wallet"],
        bump = wallet.bump
    )]
    pub wallet: Account<'info, GovernmentWallet>,
    
    pub authority: Signer<'info>,
}

#[derive(Accounts)]
#[instruction(allocation_id: String)]
pub struct AllocateCredits<'info> {
    #[account(
        mut,
        seeds = [b"government_wallet"],
        bump = wallet.bump
    )]
    pub wallet: Account<'info, GovernmentWallet>,
    
    #[account(
        init,
        payer = authority,
        space = 8 + Allocation::INIT_SPACE,
        seeds = [b"allocation", allocation_id.as_bytes()],
        bump
    )]
    pub allocation: Account<'info, Allocation>,
    
    /// CHECK: This is the company's public key
    pub company: AccountInfo<'info>,
    
    #[account(mut)]
    pub authority: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct GetBalance<'info> {
    #[account(
        seeds = [b"government_wallet"],
        bump = wallet.bump
    )]
    pub wallet: Account<'info, GovernmentWallet>,
}

#[account]
#[derive(InitSpace)]
pub struct GovernmentWallet {
    pub authority: Pubkey,
    pub balance: u64,
    pub total_minted: u64,
    pub total_allocated: u64,
    pub bump: u8,
}

#[account]
#[derive(InitSpace)]
pub struct Allocation {
    #[max_len(50)]
    pub allocation_id: String,
    pub company: Pubkey,
    pub amount: u64,
    pub timestamp: i64,
    pub completed: bool,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq)]
pub enum BalanceOperation {
    Mint,
    Allocate,
}

#[event]
pub struct BalanceUpdated {
    pub new_balance: u64,
    pub operation: BalanceOperation,
    pub amount: u64,
}

#[event]
pub struct CreditsAllocated {
    pub company: Pubkey,
    pub amount: u64,
    pub allocation_id: String,
}

#[error_code]
pub enum ErrorCode {
    #[msg("Unauthorized access")]
    Unauthorized,
    #[msg("Insufficient balance")]
    InsufficientBalance,
}

use anchor_lang::prelude::*;

declare_id!("BRReg1111111111111111111111111111111111111");

#[program]
pub mod blue_reef_registry {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let registry = &mut ctx.accounts.registry;
        registry.authority = ctx.accounts.admin.key();
        registry.total_applications = 0;
        registry.bump = ctx.bumps.registry;
        Ok(())
    }

    pub fn submit_application(
        ctx: Context<SubmitApplication>,
        organization_name: String,
        document_hash: String,
        land_coordinates: String,
        area_hectares: u64,
        plant_species: String,
    ) -> Result<()> {
        let application = &mut ctx.accounts.application;
        let registry = &mut ctx.accounts.registry;

        application.id = registry.total_applications + 1;
        application.applicant = ctx.accounts.applicant.key();
        application.user_type = UserType::NGO; // Default to NGO
        application.organization_name = organization_name;
        application.document_hash = document_hash;
        application.land_coordinates = land_coordinates;
        application.area_hectares = area_hectares;
        application.plant_species = plant_species;
        application.status = ApplicationStatus::Pending;
        application.submission_timestamp = Clock::get()?.unix_timestamp;
        application.review_timestamp = 0;
        application.reviewer = Pubkey::default();
        application.review_comments = String::new();
        application.project_contract_address = Pubkey::default();

        registry.total_applications += 1;

        emit!(ApplicationSubmitted {
            application_id: application.id,
            applicant: application.applicant,
            organization_name: application.organization_name.clone(),
        });

        Ok(())
    }

    pub fn update_application_status(
        ctx: Context<UpdateApplicationStatus>,
        new_status: ApplicationStatus,
        comments: String,
    ) -> Result<()> {
        let application = &mut ctx.accounts.application;
        
        // Verify the signer is the registry authority (government)
        require!(
            ctx.accounts.registry.authority == ctx.accounts.reviewer.key(),
            ErrorCode::Unauthorized
        );

        application.status = new_status;
        application.review_comments = comments;
        application.reviewer = ctx.accounts.reviewer.key();
        application.review_timestamp = Clock::get()?.unix_timestamp;

        emit!(ApplicationStatusUpdated {
            application_id: application.id,
            new_status,
            reviewer: ctx.accounts.reviewer.key(),
        });

        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(
        init,
        payer = admin,
        space = 8 + 32 + 8 + 1,
        seeds = [b"registry"],
        bump
    )]
    pub registry: Account<'info, Registry>,
    
    #[account(mut)]
    pub admin: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct SubmitApplication<'info> {
    #[account(
        mut,
        seeds = [b"registry"],
        bump = registry.bump
    )]
    pub registry: Account<'info, Registry>,
    
    #[account(
        init,
        payer = applicant,
        space = 8 + Application::INIT_SPACE,
        seeds = [b"application", registry.total_applications.to_le_bytes().as_ref()],
        bump
    )]
    pub application: Account<'info, Application>,
    
    #[account(mut)]
    pub applicant: Signer<'info>,
    
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct UpdateApplicationStatus<'info> {
    #[account(
        seeds = [b"registry"],
        bump = registry.bump
    )]
    pub registry: Account<'info, Registry>,
    
    #[account(mut)]
    pub application: Account<'info, Application>,
    
    pub reviewer: Signer<'info>,
}

#[account]
pub struct Registry {
    pub authority: Pubkey,
    pub total_applications: u64,
    pub bump: u8,
}

#[account]
#[derive(InitSpace)]
pub struct Application {
    pub id: u64,
    pub applicant: Pubkey,
    pub user_type: UserType,
    #[max_len(100)]
    pub organization_name: String,
    #[max_len(100)]
    pub document_hash: String,
    #[max_len(200)]
    pub land_coordinates: String,
    pub area_hectares: u64,
    #[max_len(100)]
    pub plant_species: String,
    pub status: ApplicationStatus,
    pub submission_timestamp: i64,
    pub review_timestamp: i64,
    pub reviewer: Pubkey,
    #[max_len(500)]
    pub review_comments: String,
    pub project_contract_address: Pubkey,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq, InitSpace)]
pub enum UserType {
    NGO,
    Panchayat,
    Government,
}

#[derive(AnchorSerialize, AnchorDeserialize, Clone, Copy, PartialEq, Eq, InitSpace)]
pub enum ApplicationStatus {
    Pending,
    UnderReview,
    Approved,
    Rejected,
    RequiresMoreInfo,
}

#[event]
pub struct ApplicationSubmitted {
    pub application_id: u64,
    pub applicant: Pubkey,
    pub organization_name: String,
}

#[event]
pub struct ApplicationStatusUpdated {
    pub application_id: u64,
    pub new_status: ApplicationStatus,
    pub reviewer: Pubkey,
}

#[error_code]
pub enum ErrorCode {
    #[msg("Unauthorized access")]
    Unauthorized,
}

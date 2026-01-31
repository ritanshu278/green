import { Connection, clusterApiUrl, PublicKey } from '@solana/web3.js';

// Solana testnet configuration
export const SOLANA_NETWORK = 'testnet';
export const SOLANA_RPC_URL = clusterApiUrl(SOLANA_NETWORK);

// Government wallet address (your Solana testnet account)
export const GOVERNMENT_WALLET_ADDRESS = new PublicKey('Duy3y9DAeDV2B4N9ESvejx6PvUXZPc75KNuDbxZ1e2u6');

// Program IDs (will be updated after deployment)
export const PROGRAM_IDS = {
    CARBON_CREDIT_TOKEN: new PublicKey('11111111111111111111111111111111'), // Placeholder
    BLUE_REEF_REGISTRY: new PublicKey('11111111111111111111111111111111'), // Placeholder
    GOVERNMENT_WALLET: new PublicKey('11111111111111111111111111111111'), // Placeholder
} as const;

// Create Solana connection
export const connection = new Connection(SOLANA_RPC_URL, 'confirmed');

// Application status enum (matches program)
export enum ApplicationStatus {
    Pending = 0,
    UnderReview = 1,
    Approved = 2,
    Rejected = 3,
    RequiresMoreInfo = 4
}

// User type enum
export enum UserType {
    NGO = 0,
    Panchayat = 1,
    Government = 2
}

export default {
    SOLANA_NETWORK,
    SOLANA_RPC_URL,
    GOVERNMENT_WALLET_ADDRESS,
    PROGRAM_IDS,
    connection,
    ApplicationStatus,
    UserType,
};

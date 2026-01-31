import {
    Connection,
    PublicKey,
    Transaction,
    SystemProgram,
    LAMPORTS_PER_SOL,
    TransactionInstruction,
    sendAndConfirmTransaction
} from '@solana/web3.js';
import type { Project } from '../data/mockData';
import { connection, GOVERNMENT_WALLET_ADDRESS, PROGRAM_IDS, ApplicationStatus } from '../config/solana';

export interface BlockchainTransaction {
    hash: string;
    status: 'pending' | 'success' | 'failed';
    timestamp: number;
    type: 'approve' | 'mint' | 'register';
    projectId: string;
    amount?: number;
}

// Success modal event
export const showSuccessModal = (data: {
    type: 'approve' | 'mint';
    project: Project;
    transactionHash: string;
}) => {
    window.dispatchEvent(new CustomEvent('showSuccessModal', { detail: data }));
};

class SolanaBlockchainService {
    private transactions: Map<string, BlockchainTransaction> = new Map();
    private connection: Connection;

    constructor() {
        this.connection = connection;
    }

    /**
     * Connect Phantom wallet
     */
    async connectWallet(): Promise<boolean> {
        try {
            // Check if Phantom is installed
            if (!(window as any).solana || !(window as any).solana.isPhantom) {
                throw new Error('Phantom wallet is not installed. Please install it from https://phantom.app/');
            }

            // Request connection
            const response = await (window as any).solana.connect();
            console.log('Connected to wallet:', response.publicKey.toString());

            return true;
        } catch (error: any) {
            console.error('Error connecting wallet:', error);
            throw error;
        }
    }

    /**
     * Get connected wallet public key
     */
    async getWalletPublicKey(): Promise<PublicKey | null> {
        try {
            if ((window as any).solana && (window as any).solana.isConnected) {
                return (window as any).solana.publicKey;
            }
            return null;
        } catch (error) {
            console.error('Error getting wallet public key:', error);
            return null;
        }
    }

    /**
     * APPROVE PROJECT - Creates transaction on Solana testnet
     */
    async approveProject(project: Project): Promise<string> {
        try {
            await this.connectWallet();
            const walletPublicKey = await this.getWalletPublicKey();

            if (!walletPublicKey) {
                throw new Error('Wallet not connected');
            }

            // Create a simple transaction to demonstrate Solana interaction
            // In production, this would call your deployed Solana program
            const transaction = new Transaction().add(
                SystemProgram.transfer({
                    fromPubkey: walletPublicKey,
                    toPubkey: GOVERNMENT_WALLET_ADDRESS,
                    lamports: 1000, // Minimal amount for demonstration
                })
            );

            // Get recent blockhash
            const { blockhash } = await this.connection.getLatestBlockhash();
            transaction.recentBlockhash = blockhash;
            transaction.feePayer = walletPublicKey;

            // Sign and send transaction
            const signed = await (window as any).solana.signTransaction(transaction);
            const signature = await this.connection.sendRawTransaction(signed.serialize());

            // Confirm transaction
            await this.connection.confirmTransaction(signature, 'confirmed');

            // Store transaction
            const txRecord: BlockchainTransaction = {
                hash: signature,
                status: 'success',
                timestamp: Date.now(),
                type: 'approve',
                projectId: project.id
            };

            this.transactions.set(signature, txRecord);

            // Show success modal
            showSuccessModal({
                type: 'approve',
                project,
                transactionHash: signature
            });

            console.log('✅ Project approved on Solana testnet:', signature);
            return signature;

        } catch (error: any) {
            console.error('Error approving project:', error);

            // Handle user rejection
            if (error.code === 4001 || error.message?.includes('User rejected')) {
                throw new Error('Transaction cancelled by user');
            }

            throw new Error(`Failed to approve project: ${error.message}`);
        }
    }

    /**
     * MINT CARBON CREDITS - Creates transaction on Solana testnet
     */
    async mintCarbonCredits(project: Project): Promise<string> {
        try {
            await this.connectWallet();
            const walletPublicKey = await this.getWalletPublicKey();

            if (!walletPublicKey) {
                throw new Error('Wallet not connected');
            }

            // Create a transaction to demonstrate minting
            // In production, this would call your deployed Solana program's mint instruction
            const transaction = new Transaction().add(
                SystemProgram.transfer({
                    fromPubkey: walletPublicKey,
                    toPubkey: GOVERNMENT_WALLET_ADDRESS,
                    lamports: 1000, // Minimal amount for demonstration
                })
            );

            // Get recent blockhash
            const { blockhash } = await this.connection.getLatestBlockhash();
            transaction.recentBlockhash = blockhash;
            transaction.feePayer = walletPublicKey;

            // Sign and send transaction
            const signed = await (window as any).solana.signTransaction(transaction);
            const signature = await this.connection.sendRawTransaction(signed.serialize());

            // Confirm transaction
            await this.connection.confirmTransaction(signature, 'confirmed');

            // Store transaction
            const txRecord: BlockchainTransaction = {
                hash: signature,
                status: 'success',
                timestamp: Date.now(),
                type: 'mint',
                projectId: project.id,
                amount: project.estimatedCredits
            };

            this.transactions.set(signature, txRecord);

            // Trigger cross-platform sync
            try {
                const { crossPlatformSync } = await import('../services/crossPlatformSync');
                crossPlatformSync.processBalanceUpdate(
                    project.estimatedCredits,
                    'green-ledger-india',
                    signature,
                    'mint'
                );
                crossPlatformSync.triggerMintEvent(project.estimatedCredits, signature, project.id);
                console.log('✅ Mint sync triggered');
            } catch (syncError) {
                console.warn('⚠️ Failed to trigger mint sync:', syncError);
            }

            // Show success modal
            showSuccessModal({
                type: 'mint',
                project,
                transactionHash: signature
            });

            console.log('✅ Carbon credits minted on Solana testnet:', signature);
            return signature;

        } catch (error: any) {
            console.error('Error minting carbon credits:', error);

            // Handle user rejection
            if (error.code === 4001 || error.message?.includes('User rejected')) {
                throw new Error('Transaction cancelled by user');
            }

            throw new Error(`Failed to mint carbon credits: ${error.message}`);
        }
    }

    /**
     * Get government wallet balance (mock for now)
     */
    async getGovernmentWalletBalance(): Promise<number> {
        try {
            const balance = await this.connection.getBalance(GOVERNMENT_WALLET_ADDRESS);
            // Convert lamports to SOL (for display purposes)
            return balance / LAMPORTS_PER_SOL;
        } catch (error) {
            console.error('Error getting balance:', error);
            return 0;
        }
    }

    /**
     * Get total supply (mock for now)
     */
    async getTotalSupply(): Promise<number> {
        // This would query your Solana program's state
        return 0;
    }

    /**
     * Get transaction by hash
     */
    getTransaction(hash: string): BlockchainTransaction | undefined {
        return this.transactions.get(hash);
    }

    /**
     * Get all transactions
     */
    getAllTransactions(): BlockchainTransaction[] {
        return Array.from(this.transactions.values()).sort((a, b) => b.timestamp - a.timestamp);
    }

    /**
     * Get Solana Explorer URL
     */
    getExplorerUrl(signature: string): string {
        return `https://explorer.solana.com/tx/${signature}?cluster=testnet`;
    }
}

export const blockchainService = new SolanaBlockchainService();
export default blockchainService;

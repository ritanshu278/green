# Requirements Document

## Introduction

This document outlines the requirements for integrating blockchain functionality into the existing Blue Reef Registry frontend application. The integration will add Web3 capabilities using MetaMask, smart contracts on Ethereum Sepolia testnet, and backend services for geospatial data processing and mock data management. The existing frontend will remain unchanged while new blockchain features are added as enhancements.

## Requirements

### Requirement 1: Smart Contract Infrastructure

**User Story:** As a system administrator, I want smart contracts deployed on Ethereum Sepolia testnet, so that the registry data is immutable and transparent.

#### Acceptance Criteria

1. WHEN the system is deployed THEN there SHALL be a Registry Contract that manages user applications and stores applicant wallet addresses
2. WHEN an application is approved THEN the system SHALL deploy a new Project Contract for that specific project
3. WHEN carbon credits are calculated THEN the system SHALL use an ERC-20 Token Contract to mint and transfer carbon credit tokens
4. WHEN contracts are deployed THEN they SHALL be deployed on Ethereum Sepolia testnet with contract addresses stored for frontend integration

### Requirement 2: MetaMask Integration

**User Story:** As a user (NGO, Panchayat, Government), I want to connect my MetaMask wallet to the application, so that I can interact with blockchain features securely.

#### Acceptance Criteria

1. WHEN a user visits the application THEN they SHALL see a "Connect Wallet" button
2. WHEN a user clicks "Connect Wallet" THEN the system SHALL check for MetaMask installation and prompt connection
3. WHEN MetaMask is connected THEN the system SHALL display the user's wallet address in the UI
4. WHEN MetaMask is not installed THEN the system SHALL show installation instructions
5. WHEN the wallet is connected THEN the system SHALL automatically detect the network and prompt to switch to Sepolia if needed

### Requirement 3: Blockchain Data Storage

**User Story:** As a government official, I want application data stored immutably on the blockchain, so that records cannot be tampered with.

#### Acceptance Criteria

1. WHEN an NGO or Panchayat submits an application THEN the system SHALL store application details and document hashes on the blockchain
2. WHEN land coordinates are submitted THEN they SHALL be stored in the smart contract with polygon data
3. WHEN a project is approved THEN the system SHALL create a unique Project ID linked to a smart contract address
4. WHEN project data is updated THEN all changes SHALL be logged as blockchain transactions

### Requirement 4: Automated Carbon Credit Calculation

**User Story:** As a project manager, I want carbon credits automatically calculated based on vegetation growth data, so that the MRV process is transparent and automated.

#### Acceptance Criteria

1. WHEN NDVI data reaches predefined thresholds THEN the system SHALL automatically calculate carbon credits using a transparent algorithm
2. WHEN carbon credits are calculated THEN the system SHALL mint ERC-20 tokens representing the credits
3. WHEN tokens are minted THEN they SHALL be transferred to the appropriate wallet addresses
4. WHEN calculations occur THEN the algorithm SHALL consider plant type, area, growth percentage, and scientifically-backed sequestration rates

### Requirement 5: Mock Backend Services

**User Story:** As a developer, I want mock backend services that simulate real-world data sources, so that the application can demonstrate full functionality without external dependencies.

#### Acceptance Criteria

1. WHEN the backend starts THEN it SHALL provide mock NDVI data for different land coordinates
2. WHEN satellite data is requested THEN the system SHALL return simulated vegetation growth data over time
3. WHEN geospatial analysis is triggered THEN the system SHALL simulate Google Earth Engine API responses
4. WHEN project monitoring occurs THEN the system SHALL provide mock satellite imagery metadata and analysis results
5. WHEN carbon credit calculations are needed THEN the system SHALL use mock but realistic environmental data

### Requirement 6: Web3 Frontend Integration

**User Story:** As a user, I want the existing frontend enhanced with blockchain features, so that I can access both traditional and Web3 functionality seamlessly.

#### Acceptance Criteria

1. WHEN users access existing pages THEN all current functionality SHALL remain unchanged
2. WHEN blockchain features are available THEN they SHALL be integrated as additional options in existing dashboards
3. WHEN smart contract interactions occur THEN users SHALL see transaction confirmations and status updates
4. WHEN blockchain data is displayed THEN it SHALL be clearly distinguished from traditional database data
5. WHEN errors occur THEN the system SHALL provide clear feedback about blockchain transaction status

### Requirement 7: Multi-Role Dashboard Enhancement

**User Story:** As different types of users (NGO, Government, Panchayat), I want role-specific blockchain features integrated into my existing dashboard, so that I can access relevant Web3 functionality.

#### Acceptance Criteria

1. WHEN an NGO logs in THEN they SHALL see blockchain project status and token balances in their dashboard
2. WHEN a Government official accesses their dashboard THEN they SHALL see blockchain verification tools and contract management features
3. WHEN a Panchayat user views their projects THEN they SHALL see immutable project records and verification status from the blockchain
4. WHEN any user performs blockchain actions THEN the system SHALL show transaction history and current blockchain state

### Requirement 8: Development Environment Setup

**User Story:** As a developer, I want a complete development environment with all necessary tools and configurations, so that I can build and test the blockchain integration.

#### Acceptance Criteria

1. WHEN the development environment is set up THEN it SHALL include Hardhat for smart contract development
2. WHEN contracts are developed THEN the system SHALL provide testing frameworks and deployment scripts
3. WHEN frontend integration is needed THEN Web3 libraries (ethers.js, wagmi) SHALL be properly configured
4. WHEN testing occurs THEN the system SHALL connect to Sepolia testnet with proper test ETH funding instructions
5. WHEN the application runs THEN it SHALL support both development and production blockchain configurations
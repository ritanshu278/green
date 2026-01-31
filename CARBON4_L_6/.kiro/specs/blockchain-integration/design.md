# Design Document

## Overview

The blockchain integration will enhance the existing Blue Reef Registry frontend with Web3 capabilities while maintaining all current functionality. The architecture follows a hybrid approach where traditional UI components are enhanced with blockchain features, smart contracts handle immutable data storage, and a mock backend simulates real-world geospatial services.

## Architecture

### High-Level Architecture

```mermaid
graph TB
    subgraph "Frontend (React + Vite)"
        UI[Existing UI Components]
        Web3[Web3 Integration Layer]
        Wallet[MetaMask Connector]
    end
    
    subgraph "Backend Services"
        API[Express.js API Server]
        Mock[Mock Data Services]
        GEO[Geospatial Mock Service]
    end
    
    subgraph "Blockchain (Sepolia)"
        Registry[Registry Contract]
        Project[Project Contracts]
        Token[ERC-20 Token Contract]
    end
    
    subgraph "External Mock"
        Satellite[Mock Satellite Data]
        NDVI[Mock NDVI Calculator]
    end
    
    UI --> Web3
    Web3 --> Wallet
    Web3 --> Registry
    Web3 --> Project
    Web3 --> Token
    UI --> API
    API --> Mock
    API --> GEO
    GEO --> Satellite
    GEO --> NDVI
```

### Technology Stack

- **Frontend Enhancement**: Existing React/Vite app + ethers.js + wagmi + web3modal
- **Smart Contracts**: Solidity contracts deployed via Hardhat
- **Backend**: Node.js/Express.js with mock data services
- **Blockchain**: Ethereum Sepolia testnet
- **Development**: Hardhat, TypeScript, Jest for testing

## Components and Interfaces

### 1. Smart Contract Layer

#### Registry Contract (`RegistryContract.sol`)
```solidity
contract BlueReefRegistry {
    struct Application {
        address applicant;
        string documentHash;
        string landCoordinates;
        ApplicationStatus status;
        uint256 timestamp;
    }
    
    mapping(uint256 => Application) public applications;
    mapping(address => uint256[]) public userApplications;
    
    function submitApplication(string memory documentHash, string memory coordinates) external;
    function approveApplication(uint256 applicationId) external onlyGovernment;
    function getApplicationsByUser(address user) external view returns (uint256[] memory);
}
```

#### Project Contract (`ProjectContract.sol`)
```solidity
contract ProjectContract {
    struct ProjectData {
        string landCoordinates;
        string plantSpecies;
        uint256 areaHectares;
        address ngoAddress;
        uint256 createdAt;
    }
    
    struct NDVIReading {
        uint256 timestamp;
        uint256 ndviValue;
        uint256 carbonCreditsEarned;
    }
    
    ProjectData public projectData;
    NDVIReading[] public ndviReadings;
    
    function addNDVIReading(uint256 ndviValue) external;
    function calculateCarbonCredits(uint256 ndviValue) internal pure returns (uint256);
}
```

#### Carbon Credit Token (`CarbonCreditToken.sol`)
```solidity
contract CarbonCreditToken is ERC20 {
    mapping(address => bool) public authorizedMinters;
    
    function mint(address to, uint256 amount) external onlyAuthorized;
    function burn(uint256 amount) external;
    function getTokenBalance(address account) external view returns (uint256);
}
```

### 2. Web3 Integration Layer

#### Wallet Connection Service
```typescript
interface WalletService {
  connectWallet(): Promise<string>;
  disconnectWallet(): void;
  getCurrentAccount(): string | null;
  switchToSepolia(): Promise<void>;
  isMetaMaskInstalled(): boolean;
}
```

#### Contract Interaction Service
```typescript
interface ContractService {
  submitApplication(documentHash: string, coordinates: string): Promise<string>;
  approveApplication(applicationId: number): Promise<string>;
  getUserApplications(address: string): Promise<Application[]>;
  getProjectData(contractAddress: string): Promise<ProjectData>;
  mintCarbonCredits(projectAddress: string, amount: number): Promise<string>;
}
```

### 3. Backend Mock Services

#### Mock Data Structure
```typescript
interface MockNDVIData {
  projectId: string;
  coordinates: string;
  readings: {
    timestamp: number;
    ndviValue: number;
    satelliteImageUrl: string;
    weatherData: {
      temperature: number;
      rainfall: number;
      humidity: number;
    };
  }[];
}

interface MockProjectData {
  id: string;
  name: string;
  location: string;
  coordinates: string;
  plantSpecies: string;
  areaHectares: number;
  startDate: string;
  ngoName: string;
  status: 'active' | 'completed' | 'pending';
  totalCarbonCredits: number;
}
```

#### API Endpoints
```typescript
// Mock Backend API Routes
GET /api/mock/projects - Get all mock projects
GET /api/mock/projects/:id - Get specific project data
GET /api/mock/ndvi/:projectId - Get NDVI data for project
POST /api/mock/ndvi/:projectId - Add new NDVI reading
GET /api/mock/satellite/:coordinates - Get mock satellite imagery
POST /api/mock/calculate-credits - Calculate carbon credits
```

### 4. Frontend Component Enhancement

#### Enhanced Dashboard Components
```typescript
interface BlockchainDashboardProps {
  walletAddress?: string;
  isConnected: boolean;
  onConnectWallet: () => void;
  blockchainData: {
    applications: Application[];
    projects: ProjectData[];
    tokenBalance: number;
  };
}
```

#### Web3 Context Provider
```typescript
interface Web3ContextType {
  account: string | null;
  isConnected: boolean;
  chainId: number | null;
  connect: () => Promise<void>;
  disconnect: () => void;
  contracts: {
    registry: Contract | null;
    token: Contract | null;
  };
}
```

## Data Models

### Application Data Model
```typescript
interface Application {
  id: number;
  applicantAddress: string;
  documentHash: string;
  landCoordinates: string;
  status: 'pending' | 'approved' | 'rejected';
  submissionDate: Date;
  approvalDate?: Date;
  projectContractAddress?: string;
}
```

### Project Data Model
```typescript
interface Project {
  contractAddress: string;
  id: string;
  name: string;
  coordinates: string;
  plantSpecies: string;
  areaHectares: number;
  ngoAddress: string;
  status: 'active' | 'monitoring' | 'completed';
  ndviReadings: NDVIReading[];
  totalCarbonCredits: number;
  createdAt: Date;
}
```

### Mock Data Models
```typescript
interface MockSatelliteData {
  coordinates: string;
  imageUrl: string;
  captureDate: Date;
  cloudCover: number;
  resolution: string;
  ndviCalculated: number;
}

interface MockEnvironmentalData {
  temperature: number;
  humidity: number;
  rainfall: number;
  soilMoisture: number;
  carbonSequestrationRate: number;
}
```

## Error Handling

### Blockchain Error Handling
```typescript
enum BlockchainErrorType {
  WALLET_NOT_CONNECTED = 'WALLET_NOT_CONNECTED',
  WRONG_NETWORK = 'WRONG_NETWORK',
  TRANSACTION_FAILED = 'TRANSACTION_FAILED',
  INSUFFICIENT_FUNDS = 'INSUFFICIENT_FUNDS',
  CONTRACT_ERROR = 'CONTRACT_ERROR'
}

interface BlockchainError {
  type: BlockchainErrorType;
  message: string;
  details?: any;
}
```

### Error Recovery Strategies
1. **Network Issues**: Automatic retry with exponential backoff
2. **Transaction Failures**: Clear error messages with retry options
3. **Wallet Connection**: Fallback to read-only mode with mock data
4. **Contract Errors**: Graceful degradation to traditional functionality

## Testing Strategy

### Smart Contract Testing
```typescript
// Using Hardhat and Chai
describe("BlueReefRegistry", function () {
  it("Should submit application correctly", async function () {
    const registry = await deployRegistry();
    await registry.submitApplication("hash123", "coordinates");
    expect(await registry.getApplicationCount()).to.equal(1);
  });
});
```

### Frontend Integration Testing
```typescript
// Using Jest and React Testing Library
describe("Web3 Integration", function () {
  it("Should connect wallet and display address", async function () {
    render(<App />);
    fireEvent.click(screen.getByText("Connect Wallet"));
    await waitFor(() => {
      expect(screen.getByText(/0x[a-fA-F0-9]{40}/)).toBeInTheDocument();
    });
  });
});
```

### Mock Backend Testing
```typescript
describe("Mock API Endpoints", function () {
  it("Should return mock NDVI data", async function () {
    const response = await request(app)
      .get("/api/mock/ndvi/project123")
      .expect(200);
    expect(response.body).toHaveProperty("readings");
  });
});
```

### Integration Testing Strategy
1. **Unit Tests**: Individual components and functions
2. **Contract Tests**: Smart contract functionality
3. **Integration Tests**: Frontend-blockchain interaction
4. **E2E Tests**: Complete user workflows
5. **Mock Service Tests**: Backend API reliability

## Implementation Phases

### Phase 1: Smart Contract Development
- Deploy Registry, Project, and Token contracts to Sepolia
- Implement core contract functions
- Set up Hardhat development environment

### Phase 2: Backend Mock Services
- Create Express.js server with mock data endpoints
- Implement NDVI calculation simulation
- Set up satellite data mocking

### Phase 3: Web3 Frontend Integration
- Add Web3 libraries to existing React app
- Implement wallet connection functionality
- Create contract interaction services

### Phase 4: UI Enhancement
- Enhance existing dashboards with blockchain features
- Add transaction status indicators
- Implement blockchain data visualization

### Phase 5: Testing and Deployment
- Comprehensive testing across all components
- Deploy contracts to Sepolia testnet
- Configure production environment settings
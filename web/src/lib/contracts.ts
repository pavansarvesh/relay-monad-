// Contract addresses - will be updated after deployment
export const CONTRACT_ADDRESSES = {
  socialRegistry: process.env.NEXT_PUBLIC_SOCIAL_REGISTRY_ADDRESS as `0x${string}` || '0x0000000000000000000000000000000000000000',
  paymentRouter: process.env.NEXT_PUBLIC_PAYMENT_ROUTER_ADDRESS as `0x${string}` || '0x0000000000000000000000000000000000000000',
  mockUSDC: process.env.NEXT_PUBLIC_MOCK_USDC_ADDRESS as `0x${string}` || '0x0000000000000000000000000000000000000000',
} as const

export const socialRegistryAddress = CONTRACT_ADDRESSES.socialRegistry
export const paymentRouterAddress = CONTRACT_ADDRESSES.paymentRouter
export const mockUSDCAddress = CONTRACT_ADDRESSES.mockUSDC

// ABIs - will be imported from generated artifacts after deployment
export const socialRegistryAbi = [
  'function register(string handle) external',
  'function resolve(string handle) external view returns (address)',
  'function setHandle(string handle) external',
  'function getHandle(address user) external view returns (string)',
  'event UserRegistered(string indexed handle, address indexed user)',
  'event HandleUpdated(string indexed oldHandle, string indexed newHandle, address indexed user)',
] as const

export const paymentRouterAbi = [
  'function sendGift(address to, uint256 amount, string note) external payable',
  'function tipCreator(address to, uint256 amount) external payable',
  'function splitBill(address[] recipients, uint256[] amounts) external payable',
  'function claim(uint256 paymentId) external',
  'function getPayment(uint256 paymentId) external view returns (address from, address to, uint256 amount, string note, uint8 kind, bool claimed, uint256 createdAt)',
  'event PaymentSent(uint256 indexed id, address indexed from, address indexed to, uint256 amount, string note)',
  'event GiftClaimed(uint256 indexed id, address indexed claimant)',
  'event TipReceived(uint256 indexed id, address indexed from, address indexed to, uint256 amount)',
  'event SplitExecuted(uint256 indexed id, address indexed from, address[] recipients, uint256[] amounts)',
] as const

export const mockUSDCAbi = [
  'function name() external view returns (string)',
  'function symbol() external view returns (string)',
  'function decimals() external view returns (uint8)',
  'function totalSupply() external view returns (uint256)',
  'function balanceOf(address account) external view returns (uint256)',
  'function transfer(address to, uint256 amount) external returns (bool)',
  'function allowance(address owner, address spender) external view returns (uint256)',
  'function approve(address spender, uint256 amount) external returns (bool)',
  'function mint(address to, uint256 amount) external',
  'function faucet() external',
  'function permit(address owner, address spender, uint256 value, uint256 deadline, uint8 v, bytes32 r, bytes32 s) external',
  'event Transfer(address indexed from, address indexed to, uint256 value)',
  'event Approval(address indexed owner, address indexed spender, uint256 value)',
] as const
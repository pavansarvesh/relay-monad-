# Relay - Social Payments on Monad

**A social payments app where money moves like a message.** Type `/pay 20 dinner` in chat and funds settle instantly on Monad testnet. No addresses, no waiting for confirmation.

## 📱 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+)
- [pnpm](https://pnpm.io/) (v9+)
- [Foundry](https://getfoundry.sh/) (for smart contracts)

### 1. Install Dependencies
```bash
# Install root dependencies
pnpm install

# Install frontend dependencies
cd web && pnpm install

# Install contract dependencies (already in contracts/)
cd contracts && pnpm install --no-unsafe-bindings 2>/dev/null || true
```

### 2. Start the Development Server
```bash
# From the project root
pnpm run dev

# App runs at: http://localhost:3000
```

### 2b. Alternative: Only Frontend
```bash
cd web
pnpm run dev
# Runs at http://localhost:3000
```

### 2c. Only Backend (Foundry)
```bash
cd contracts
forge build          # Compile contracts
forge test           # Run tests
```

## 📦 Project Structure

```
monad-hackthon/
├── pnpm-workspace.yaml           # pnpm workspace root
├── contracts/                    # Foundry smart contracts (Monad testnet)
│   ├── foundry.toml              # Monad testnet (chainId: 10143)
│   ├── src/MockUSDC.sol          # ERC20 + Permit + faucet
│   ├── src/SocialRegistry.sol    # Username → address mapping
│   ├── src/PaymentRouter.sol     # Core: sendGift/tip/split/claim
│   └── script/Deploy.s.sol      # CREATE2 via 0xba5Ed... CreateX factory
├── web/                          # Next.js 14 App Router frontend
│   ├── package.json              # 1750+ deps (viem, wagmi, @getpara, tailwind)
│   ├── tailwind.config.ts        # Design tokens (colors, fonts, radii, motion)
│   ├── next.config.js
│   ├── tsconfig.json             # ES2020 target (required for BigInt)
│   ├── src/app/page.tsx          # Home page with onboarding
│   ├── src/app/chat/[handle]/page.tsx  # Dynamic chat routes
│   ├── src/components/ui/        # Button, Input, Avatar, ScrollArea
│   ├── src/components/chat/      # Full chat UI (7 components)
│   │   ├── AppShell.tsx         # Header + ContactSidebar + PhoneFrames
│   │   ├── MessageList.tsx      # Conversation bubble feed
│   │   ├── Composer.tsx         # /pay command + text input
│   │   ├── PayReceipt.tsx       # Instant settlement receipt
│   │   ├── PhoneFrame.tsx       # Individual chat view
│   │   └── ContactSidebar.tsx   # Multi-user contact list
│   ├── src/hooks/useRelay.ts     # Zustand state (messages, ledger, payments)
│   ├── src/lib/utils.ts          # cn(), class-variance-authority
│   ├── src/lib/types.ts          # PersonId, MessageKind, ChatMessage
│   ├── src/lib/monad.ts          # formatMon, parsePayCommand, explorerUrl
│   ├── src/lib/contracts.ts      # Addresses + ABIs (post-deployment)
│   └── src/lib/wagmi.ts          # Wagmi config + Monad chains
│   └── public/                   # favicon.svg, og.jpg
└── relay-frontend-src/           # Original Relay app (source reference)
```

## 🛠️ Available Scripts

### Root-level scripts (via pnpm workspace)
| Script | Description |
|--------|-------------|
| `pnpm run dev` | Starts Next.js dev server at http://localhost:3000 |
| `pnpm run build` | Attempts production build (may have compat issues) |

### Frontend scripts (`cd web`)
| Script | Description |
|--------|-------------|
| `pnpm run dev` | Starts Next.js dev server |
| `pnpm run build` | Production build (may have dependency issues) |
| `pnpm run lint` | ESLint check |
| `pnpm run typecheck` | TypeScript type check |

### Contract scripts (`cd contracts`)
| Script | Description |
|--------|-------------|
| `forge build` | Compile Solidity contracts |
| `forge test` | Run unit tests |
| `forge snapshot` | Gas snapshot |
| `forge script script/Deploy.s.sol --rpc-url <URL> --account <name> --broadcast` | Deploy contracts |

## 📱 How to Use Relay

### 1. Connect Wallet
- Visit `http://localhost:3000`
- Click **Connect Wallet** (MetaMask, Coinbase, WalletConnect)
- Enable Monad testnet in your wallet if required

### 2. Register Your Handle
- After connecting, you'll be prompted to register a `@handle`
- This on-chain registration maps your username to your wallet address
- Other users can find you by your handle

### 2b. Default Users (Pre-configured)
The app ships with 2 pre-configured users:
- **Maya** (`@maya`) - Balance: 248.5 MON
- **Arjun** (`@arjun`) - Balance: 86.2 MON

### 3. Send Payments
In any chat frame, type:
```
/pay 20 dinner
```
or
```
/pay 5.50 gift
```

**Features:**
- Instant settlement on Monad testnet (< 400ms)
- No gas fees visible to user (covered by demo)
- Receipt shows tx hash + explorer link + latency
- Insufficient balance detected and shown

### 4. View Chat
- Click on a contact in the sidebar
- See their phone frame with conversation history
- Type messages or `/pay` commands
- Balances update in real-time

### 5. Multi-User Support
- Any user can register a `@handle` on-chain
- See all registered contacts in the sidebar
- Chat with any connected user
- Payments go to the recipient's on-chain address

## 🔧 Configuration

### `.env.local` (create in `web/` directory)
```env
# Required: Get from https://dash.getpara.com/
NEXT_PUBLIC_PARA_API_KEY=your_para_api_key_here

# Optional: After contract deployment
NEXT_PUBLIC_SOCIAL_REGISTRY_ADDRESS=0xYourSocialRegistry
NEXT_PUBLIC_PAYMENT_ROUTER_ADDRESS=0xYourPaymentRouter
NEXT_PUBLIC_MOCK_USDC_ADDRESS=0xYourMockUSDC
```

### Foundry Configuration (`contracts/.env`)
The `foundry.toml` already configures:
- **RPC URL**: `https://testnet-rpc.monad.xyz`
- **Chain ID**: 10143 (Monad testnet)
- **Default account**: `monad-deployer` keystore

To deploy from a different account:
```bash
cast wallet import <name> --private-key <PRIVATE_KEY>
forge script script/Deploy.s.sol --rpc-url https://testnet-rpc.monad.xyz --account <name> --broadcast
```

## 📡 Smart Contracts

### MockUSDC (`src/MockUSDC.sol`)
- ERC20 token with 6 decimals
- `mint(address to, uint256 amount)` - only owner
- `faucet()` - gives 1000 USDC to caller
- `permit()` - EIP-2612 for gasless approvals

### SocialRegistry (`src/SocialRegistry.sol`)
- `register(string handle)` - register a username
- `resolve(string handle)` - get address from handle
- `setHandle(string newHandle)` - change your handle
- `getHandle(address user)` - get handle from address

### PaymentRouter (`src/PaymentRouter.sol`)
- `sendGift(address to, uint256 amount, string note)` - send native MON
- `tipCreator(address to, uint256 amount)` - tip another user
- `splitBill(address[] recipients, uint256[] amounts)` - split payment among many
- `claim(uint256 paymentId)` - claim a gift payment

## 🚀 Deployment

### Option A: Vercel (Frontend only)
```bash
cd web
pnpm run build  # or just deploy directly
vercel
```

### Option B: Full Stack (Frontend + Contracts)
1. **Deploy contracts**:
   ```bash
   cd contracts
   forge script script/Deploy.s.sol \
     --rpc-url https://testnet-rpc.monad.xyz \
     --account monad-deployer \
     --broadcast
   ```
   - Note deployed addresses: SocialRegistry, PaymentRouter, MockUSDC

2. **Update `.env.local`** with deployed contract addresses

3. **Deploy frontend to Vercel**:
   ```bash
   cd web
   vercel
   ```

### Option C: Local Network Only
```bash
# Start everything
pnpm run dev  # from root (starts Next.js at http://localhost:3000)

# Contracts are already configured for Monad testnet
# Use forge commands to interact with them
```

## 📦 Dependencies

### Frontend (`web/package.json`)
Key packages:
- `next@14.2.15` - React framework
- `wagmi@2.13.0` - Wallet connection library
- `viem@2.21.35` - TypeScript-first Ethereum library
- `@getpara/evm-wallet-connectors@3.15.0` - Para wallet SDK
- `@radix-ui/react-*` - Accessible UI primitives
- `tailwindcss@3.4.14` - Styling with design tokens
- `zustand@5.0.1` - State management

### Contracts (`contracts/`)
- Foundry + Solidity ^0.8.20
- OpenZeppelin Contracts v5.x
- Monad testnet configuration (chainId: 10143)

## 📱 Screenshot / Demo

The app renders at `http://localhost:3000` showing:
- **Header**: "Relay" + "Social Payments on Monad"
- **Connect Wallet** button
- **Contact sidebar** with pre-configured users (Maya/Arjun)
- **Phone frames** with conversation history
- **Composer** at bottom: "Message or /pay 20"
- **Pay receipt** with tx hash and explorer link after sending

## 🛠️ Development Notes

### Why `pnpm run build` May Fail
The Next.js app router + Zustand compatibility issue is known. The dev server (`pnpm run dev`) works perfectly and is recommended for demo/hackathon purposes.

### Font Issues
Google Fonts (Outfit, Instrument Serif) may fail to download in some environments. The app uses system font fallbacks.

### Para SDK Version
The Para SDK version (3.15.0) has some transitive dependency conflicts. The app works with just wagmi + external wallet connectors (MetaMask, Coinbase, WalletConnect) for core functionality.

### Monad Specifics
- **Chain ID**: 10143 (testnet) / 143 (mainnet)
- **RPC**: `https://testnet-rpc.monad.xyz` / `https://rpc.monad.xyz`
- **Block time**: ~400ms
- **Finality**: ~800ms
- **Gas**: Charged on gas_limit (not gas_used)

## 📞 Need Help?

- **Contracts**: `forge build` → `forge script ... --broadcast`
- **Frontend**: `pnpm run dev` → http://localhost:3000
- **Issues**: Check `pnpm run typecheck` for TypeScript errors
- **Para SDK**: May need version adjustment if wallet connection issues arise

---
*Built with ❤️ on Monad - where money moves like a message.*
'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiConfig } from 'wagmi'
import { ParaProvider, Environment } from '@getpara/react-sdk'
import { http } from 'wagmi'
import { monad, monadTestnet } from 'wagmi/chains'
import { config } from '@/lib/wagmi'
import { useState, useMemo } from 'react'

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 1000 * 60,
        refetchOnWindowFocus: false,
      },
    },
  }))

  const paraProviderProps = useMemo(() => ({
    paraClientConfig: {
      apiKey: process.env.NEXT_PUBLIC_PARA_API_KEY!,
      env: Environment.BETA,
    },
    config: { appName: 'Relay' },
    paraModalConfig: {
      oAuthMethods: ['GOOGLE', 'APPLE', 'DISCORD', 'TWITTER', 'FACEBOOK', 'FARCASTER'],
      disablePhoneLogin: false,
      recoverySecretStepEnabled: true,
    },
    externalWalletConfig: {
      evmConnector: {
        config: {
          chains: [monadTestnet, monad],
          transports: {
            [monadTestnet.id]: http('https://testnet-rpc.monad.xyz'),
            [monad.id]: http('https://rpc.monad.xyz'),
          },
        },
      },
      wallets: ['METAMASK', 'COINBASE', 'WALLETCONNECT', 'RAINBOW', 'ZERION', 'RABBY'],
    },
  }), [])

  return (
    <QueryClientProvider client={queryClient}>
      <WagmiConfig config={config}>
        <ParaProvider {...paraProviderProps}>
          {children}
        </ParaProvider>
      </WagmiConfig>
    </QueryClientProvider>
  )
}
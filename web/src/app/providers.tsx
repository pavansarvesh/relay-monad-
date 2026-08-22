'use client'

import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { WagmiConfig } from 'wagmi'
import { paraWallet } from '@getpara/evm-wallet-connectors'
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

  const wallet = paraWallet({
    projectId: process.env.NEXT_PUBLIC_PARA_API_KEY!,
    environment: 'beta' as const,
  })

  const wagmiConfig = useMemo(() => {
    return config({
      chains: [monadTestnet, monad],
      connectors: [wallet],
      ssr: true,
    })
  }, [])

  return (
    <QueryClientProvider client={queryClient}>
      <WagmiConfig config={wagmiConfig}>
        {children}
      </WagmiConfig>
    </QueryClientProvider>
  )
}
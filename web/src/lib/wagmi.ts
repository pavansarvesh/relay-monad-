import { createConfig } from 'wagmi'
import { monad, monadTestnet } from 'wagmi/chains'
import { paraConnector } from '@/lib/para'

export const config = createConfig({
  chains: [monadTestnet, monad],
  connectors: [
    paraConnector(),
  ],
  ssr: true,
})
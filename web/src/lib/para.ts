import { createConnector } from 'wagmi'
import { ParaEthereumConnector } from '@getpara/evm-wallet-connectors'
import { monad, monadTestnet } from 'wagmi/chains'

export function paraConnector() {
  return createConnector(() => {
    const connector = new ParaEthereumConnector({
      chains: [monadTestnet, monad],
      options: {
        // These will be populated by ParaProvider
        rpcUrls: {
          [monadTestnet.id]: { http: ['https://testnet-rpc.monad.xyz'] },
          [monad.id]: { http: ['https://rpc.monad.xyz'] },
        },
      },
    })
    return connector
  })
}
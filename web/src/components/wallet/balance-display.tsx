'use client'

import { useBalance } from 'wagmi'
import { formatMon } from '@/lib/monad'
import { monadTestnet } from 'wagmi/chains'
import { useAccount } from 'wagmi'

export function BalanceDisplay() {
  const { address, chainId } = useAccount()
  const isMonadTestnet = chainId === monadTestnet.id

  const { data: balance, isLoading, refetch } = useBalance({
    address,
    chainId: monadTestnet.id,
    query: {
      enabled: isMonadTestnet && !!address,
      refetchInterval: 10000,
    },
  })

  if (!isMonadTestnet || !address) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <span className="text-[11px]">Switch to Monad Testnet</span>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex items-center gap-2 text-muted-foreground">
        <span className="text-[11px]">Loading balance…</span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      <span className="font-mono text-sm tabular-nums text-foreground">
        {balance ? formatMon(balance.value) : '0.00'} MON
      </span>
      <button
        onClick={() => refetch()}
        className="text-[11px] text-muted-foreground hover:text-foreground"
        aria-label="Refresh balance"
      >
        ⟳
      </button>
    </div>
  )
}
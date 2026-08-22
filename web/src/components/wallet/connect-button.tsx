'use client'

import { useConnect, useAccount, useDisconnect } from 'wagmi'
import { Button } from '@/components/ui/button'
import { LoaderCircle, LogOut, Wallet } from 'lucide-react'

export function ConnectButton() {
  const { connect, connectors, isPending } = useConnect()
  const { address, isConnected } = useAccount()
  const { disconnect } = useDisconnect()

  if (isConnected && address) {
    return (
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon-sm" onClick={disconnect} aria-label="Disconnect wallet">
          <LogOut className="size-4" />
        </Button>
        <span className="hidden sm:inline-flex font-mono text-xs text-muted-foreground">
          {address.slice(0, 6)}…{address.slice(-4)}
        </span>
      </div>
    )
  }

  return (
    <div className="flex items-center gap-2">
      {connectors.map((connector) => (
        <Button
          key={connector.id}
          variant="outline"
          size="sm"
          onClick={() => connect({ connector })}
          disabled={isPending}
          aria-label={`Connect with ${connector.name}`}
        >
          {isPending ? <LoaderCircle className="size-4 animate-spin" /> : <Wallet className="size-4" />}
          <span className="hidden sm:inline">{connector.name}</span>
        </Button>
      ))}
    </div>
  )
}
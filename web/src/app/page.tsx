'use client'

import { useEffect } from 'react'
import { useAccount } from 'wagmi'
import { useRouter } from 'next/navigation'
import { Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ConnectButton } from '@/components/wallet/connect-button'
import { BalanceDisplay } from '@/components/wallet/balance-display'

export default function Home() {
  const { isConnected, address } = useAccount()
  const router = useRouter()

  useEffect(() => {
    if (isConnected && address) {
      router.push('/chat/maya')
    }
  }, [isConnected, address, router])

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4">
      <div className="w-full max-w-md text-center">
        <div className="mx-auto flex size-16 items-center justify-center rounded-2xl bg-primary/10">
          <Zap className="size-8 text-primary" />
        </div>
        <h1 className="mt-6 font-display text-4xl tracking-tight text-foreground">Relay</h1>
        <p className="mt-3 text-lg text-muted-foreground">
          Venmo inside your chat. Type <span className="font-mono text-foreground">/pay 20</span> and money lands instantly on Monad.
        </p>

        <div className="mt-8 space-y-4">
          {!isConnected ? (
            <div className="space-y-3">
              <ConnectButton />
              <p className="text-sm text-muted-foreground">
                Sign in with email, social, or connect your wallet
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <BalanceDisplay />
              <Button size="lg" className="w-full" onClick={() => router.push('/chat/maya')}>
                Open Chat
                <Zap className="size-4 ml-2" />
              </Button>
            </div>
          )}

          <div className="mt-8 rounded-xl border border-border bg-surface p-6">
            <h2 className="font-display text-lg">How it works</h2>
            <ol className="mt-4 space-y-2 text-sm text-left text-muted-foreground">
              <li className="flex gap-3">
                <span className="font-mono text-foreground">01</span>
                Connect your wallet or sign in with email/social
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-foreground">02</span>
                Register your @handle on Monad
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-foreground">03</span>
                Type <span className="font-mono">/pay 20 dinner</span> in any chat
              </li>
              <li className="flex gap-3">
                <span className="font-mono text-foreground">04</span>
                Money settles in <400ms on Monad testnet
              </li>
            </ol>
          </div>
        </div>

        <footer className="mt-10 text-center text-[11px] text-muted-foreground">
          Built on Monad · Non-custodial · Open source
        </footer>
      </div>
    </div>
  )
}
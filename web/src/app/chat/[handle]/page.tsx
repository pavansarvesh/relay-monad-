'use client'

import { useEffect } from 'react'
import { useParams } from 'next/navigation'
import { useAccount } from 'wagmi'
import { useRouter } from 'next/navigation'
import { AppShell } from '@/components/chat/app-shell'
import { ConnectButton } from '@/components/wallet/connect-button'

export default function ChatPage() {
  const params = useParams()
  const handle = params.handle as string
  const { isConnected, address } = useAccount()
  const router = useRouter()

  useEffect(() => {
    if (!isConnected) {
      router.push('/')
    }
  }, [isConnected, router])

  if (!isConnected) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background px-4">
        <div className="w-full max-w-md text-center">
          <ConnectButton />
          <p className="mt-4 text-sm text-muted-foreground">Connect your wallet to access chat</p>
        </div>
      </div>
    )
  }

  return <AppShell />
}
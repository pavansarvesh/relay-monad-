'use client'

import { RotateCcw, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatMon } from '@/lib/monad'
import { useRelayStore } from '@/hooks/useRelayStore'
import { cn } from '@/lib/utils'
import { IntroOverlay } from './intro-overlay'
import { PhoneFrame } from './phone-frame'
import { ContactSidebar } from './contact-sidebar'

export function AppShell() {
  const active = useRelayStore((s) => s.active)
  const setActive = useRelayStore((s) => s.setActive)
  const ledger = useRelayStore((s) => s.ledger)
  const resetDemo = useRelayStore((s) => s.resetDemo)
  const paying = useRelayStore((s) => s.paying)

  return (
    <div className="relative flex min-h-dvh flex-col bg-background text-foreground">
      <header className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-6">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-md border border-border bg-surface">
            <Zap className="size-3.5" />
          </span>
          <div>
            <p className="font-display text-lg leading-none tracking-tight">Relay</p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">Money in the conversation</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={paying}
            onClick={() => void (async () => {
              const { sendPay } = await import('@/hooks/useRelayStore')
              sendPay('maya', 20, 'dinner')
            })()}
          >
            Demo /pay 20
          </Button>
          <Button variant="ghost" size="icon-sm" onClick={resetDemo} aria-label="Reset demo">
            <RotateCcw className="size-4" />
          </Button>
        </div>
      </header>

      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2 sm:px-6">
        <p className="text-[11px] text-muted-foreground">
          Monad testnet simulation · sub-second settlement
        </p>
        <p className="hidden font-mono text-[11px] tabular-nums text-muted-foreground sm:block">
          Maya {formatMon(ledger.maya)} · Arjun {formatMon(ledger.arjun)}
        </p>
      </div>

      <div className="flex justify-center gap-1 px-4 pt-3 sm:hidden">
        {(['maya', 'arjun'] as const).map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => setActive(id)}
            className={cn(
              'h-10 min-w-24 rounded-full px-4 text-sm font-medium',
              active === id ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'
            )}
          >
            {id === 'maya' ? 'Maya' : 'Arjun'}
          </button>
        ))}
      </div>

      <main className="mx-auto grid w-full max-w-5xl flex-1 grid-cols-1 gap-5 p-4 sm:grid-cols-[280px_1fr_1fr] sm:p-6">
        <ContactSidebar />
        <div className={cn('min-h-0 h-[min(72dvh,640px)]', active === 'maya' ? 'block' : 'hidden sm:block')}>
          <PhoneFrame viewer="maya" />
        </div>
        <div className={cn('min-h-0 h-[min(72dvh,640px)]', active === 'arjun' ? 'block' : 'hidden sm:block')}>
          <PhoneFrame viewer="arjun" />
        </div>
      </main>

      <footer className="px-4 pb-5 text-center text-[11px] text-muted-foreground sm:px-6">
        Non-custodial by design. Demo settles a simulated Monad transfer in under a second.
      </footer>

      <IntroOverlay />
    </div>
  )
}
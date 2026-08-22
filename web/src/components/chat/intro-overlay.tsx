'use client'

import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRelayStore } from '@/hooks/useRelayStore'

export function IntroOverlay() {
  const seen = useRelayStore((s) => s.introSeen)
  const dismiss = useRelayStore((s) => s.dismissIntro)
  if (seen) return null

  return (
    <div className="absolute inset-0 z-20 flex items-end justify-center bg-background/80 p-4 sm:items-center">
      <div className="w-full max-w-md rounded-2xl border border-border bg-surface p-6 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.6)]">
        <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          Relay
        </p>
        <h2 className="mt-2 font-display text-3xl leading-tight tracking-tight text-foreground">
          Venmo, inside the chat.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Type <span className="font-mono text-foreground">/pay 20</span> while you talk.
          Money settles on Monad in a few hundred milliseconds — no addresses, no
          waiting for confirmation.
        </p>
        <ol className="mt-5 space-y-2 text-sm text-foreground">
          <li className="flex gap-3">
            <span className="font-mono text-muted-foreground">01</span>
            Open both sides of the conversation.
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-muted-foreground">02</span>
            As Maya, send <span className="font-mono">/pay 20 dinner</span>.
          </li>
          <li className="flex gap-3">
            <span className="font-mono text-muted-foreground">03</span>
            Watch Arjun's balance update before the next sentence.
          </li>
        </ol>
        <Button className="mt-6 w-full" size="lg" onClick={dismiss}>
          Open the chat
          <ArrowRight className="size-4" />
        </Button>
      </div>
    </div>
  )
}
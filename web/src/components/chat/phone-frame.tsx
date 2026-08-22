'use client'

import { formatMon } from '@/lib/monad'
import { PEOPLE } from '@/lib/people'
import { useRelayStore } from '@/hooks/useRelayStore'
import type { PersonId } from '@/lib/types'
import { Composer } from './composer'
import { MessageList } from './message-list'

export function PhoneFrame({ viewer }: { viewer: PersonId }) {
  const messages = useRelayStore((s) => s.messages)
  const ledger = useRelayStore((s) => s.ledger)
  const other = PEOPLE[viewer === 'maya' ? 'arjun' : 'maya']
  const self = PEOPLE[viewer]

  return (
    <section className="flex h-full min-h-0 flex-col overflow-hidden rounded-[1.75rem] border border-border bg-phone shadow-[0_24px_60px_-28px_rgba(0,0,0,0.55)]">
      <header className="flex items-center gap-3 border-b border-border px-4 py-3">
        <span className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-medium text-foreground">
          {other.name.slice(0, 1)}
        </span>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium leading-tight">{other.name}</p>
          <p className="text-[11px] text-muted-foreground">Relay · on Monad</p>
        </div>
        <div className="text-right">
          <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{self.role}</p>
          <p className="font-mono text-xs tabular-nums text-foreground">
            {formatMon(ledger[viewer])} MON
          </p>
        </div>
      </header>
      <MessageList messages={messages} viewer={viewer} />
      <Composer from={viewer} />
    </section>
  )
}
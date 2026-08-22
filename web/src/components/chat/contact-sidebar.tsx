'use client'

import { formatMon } from '@/lib/monad'
import { PEOPLE } from '@/lib/people'
import { useRelayStore } from '@/hooks/useRelayStore'
import type { PersonId } from '@/lib/types'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ContactSidebar() {
  const active = useRelayStore((s) => s.active)
  const setActive = useRelayStore((s) => s.setActive)
  const ledger = useRelayStore((s) => s.ledger)

  const contacts: PersonId[] = ['maya', 'arjun']

  return (
    <div className="hidden sm:flex sm:flex-col gap-2 p-4 border-r border-border">
      <h3 className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        Conversations
      </h3>
      {contacts.map((id) => {
        const person = PEOPLE[id]
        const isActive = active === id
        return (
          <Button
            key={id}
            variant={isActive ? 'default' : 'ghost'}
            className={cn(
              'w-full justify-start gap-3 px-3 py-2.5 rounded-xl',
              isActive ? 'bg-primary text-primary-foreground' : 'text-foreground hover:bg-muted'
            )}
            onClick={() => setActive(id)}
          >
            <span className="flex size-9 items-center justify-center rounded-full bg-muted text-xs font-medium text-foreground">
              {person.name.slice(0, 1)}
            </span>
            <div className="min-w-0 flex-1 text-left">
              <p className="truncate text-sm font-medium leading-tight">{person.name}</p>
              <p className="text-[11px] text-muted-foreground truncate">@{person.handle}</p>
            </div>
            <span className="font-mono text-xs tabular-nums text-foreground">
              {formatMon(ledger[id])} MON
            </span>
          </Button>
        )
      })}
    </div>
  )
}
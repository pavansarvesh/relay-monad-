'use client'

import { Send, Zap } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { parsePayCommand } from '@/lib/monad'
import { useRelayStore } from '@/hooks/useRelayStore'
import type { PersonId } from '@/lib/types'
import { cn } from '@/lib/utils'

export function Composer({ from }: { from: PersonId }) {
  const [value, setValue] = useState('')
  const submit = useRelayStore((s) => s.submitComposer)
  const paying = useRelayStore((s) => s.paying)
  const pay = useMemo(() => parsePayCommand(value), [value])

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const raw = value
    if (!raw.trim() || paying) return
    setValue('')
    await submit(from, raw)
  }

  return (
    <form onSubmit={onSubmit} className="border-t border-border bg-surface p-2.5">
      {pay ? (
        <p className="mb-2 flex items-center gap-1.5 px-1 text-[11px] text-pay">
          <Zap className="size-3" />
          Instant pay {pay.amount} MON
          {pay.note ? ` · ${pay.note}` : ""}
        </p>
      ) : null}
      <div className="flex items-center gap-2">
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Message or /pay 20"
          aria-label="Message"
          className={cn(
            'h-11 min-w-0 flex-1 rounded-xl border border-border bg-input px-3.5 text-sm text-foreground',
            'placeholder:text-muted-foreground',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring'
          )}
        />
        <Button
          type="submit"
          size="icon"
          disabled={!value.trim() || paying}
          variant={pay ? 'pay' : 'default'}
          aria-label={pay ? 'Send payment' : 'Send message'}
        >
          {pay ? <Zap className="size-4" /> : <Send className="size-4" />}
        </Button>
      </div>
    </form>
  )
}
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { parsePayCommand, settleOnMonad } from '@/lib/monad'
import type { ChatMessage, Ledger, PersonId } from '@/lib/types'

const START_TS = Date.now() - 1000 * 60 * 18

function seed(): ChatMessage[] {
  return [
    { id: 'seed-0', from: 'arjun', kind: 'text', text: "That biryani place was unreal.", status: 'sent', createdAt: START_TS },
    { id: 'seed-1', from: 'maya', kind: 'text', text: "Worth every rupee. Still thinking about the raita.", status: 'sent', createdAt: START_TS + 90000 },
    { id: 'seed-2', from: 'arjun', kind: 'text', text: "Dinner was on me last time — you can get this one.", status: 'sent', createdAt: START_TS + 180000 },
  ]
}

const INITIAL_BALANCES = {
  maya: 248.5,
  arjun: 86.2,
}

interface RelayState {
  messages: ChatMessage[]
  ledger: Ledger
  active: PersonId
  introSeen: boolean
  paying: boolean
  setActive: (id: PersonId) => void
  dismissIntro: () => void
  resetDemo: () => void
  sendText: (from: PersonId, text: string) => void
  sendPay: (from: PersonId, amount: number, note: string) => Promise<void>
  submitComposer: (from: PersonId, raw: string) => Promise<void>
}

export const useRelayStore = create<RelayState>()(
  persist(
    (set, get) => ({
      messages: seed(),
      ledger: { ...INITIAL_BALANCES },
      active: 'maya',
      introSeen: true,
      paying: false,

      setActive: (id) => set({ active: id }),
      dismissIntro: () => set({ introSeen: true }),

      resetDemo: () =>
        set({
          messages: seed(),
          ledger: { ...INITIAL_BALANCES },
          paying: false,
          introSeen: true,
        }),

      sendText: (from, text) => {
        const trimmed = text.trim()
        if (!trimmed) return
        const msg: ChatMessage = {
          id: crypto.randomUUID(),
          from,
          kind: 'text',
          text: trimmed,
          status: 'sent',
          createdAt: Date.now(),
        }
        set({ messages: [...get().messages, msg] })
      },

      sendPay: async (from, amount, note) => {
        if (get().paying) return
        const to: PersonId = from === 'maya' ? 'arjun' : 'maya'
        const balance = get().ledger[from]
        if (amount > balance) {
          const fail: ChatMessage = {
            id: crypto.randomUUID(),
            from,
            kind: 'pay',
            text: note || 'Payment',
            amount,
            status: 'failed',
            createdAt: Date.now(),
          }
          set({ messages: [...get().messages, fail] })
          return
        }

        const pendingId = crypto.randomUUID()
        const pending: ChatMessage = {
          id: pendingId,
          from,
          kind: 'pay',
          text: note || 'Payment',
          amount,
          status: 'sending',
          createdAt: Date.now(),
        }
        set({ paying: true, messages: [...get().messages, pending] })

        try {
          const { hash, latencyMs } = await settleOnMonad()
          const ledger = { ...get().ledger }
          ledger[from] = Number((ledger[from] - amount).toFixed(2))
          ledger[to] = Number((ledger[to] + amount).toFixed(2))
          set({
            paying: false,
            ledger,
            messages: get().messages.map((m) =>
              m.id === pendingId ? { ...m, status: 'sent', txHash: hash, latencyMs } : m
            ),
          })
        } catch {
          set({
            paying: false,
            messages: get().messages.map((m) => (m.id === pendingId ? { ...m, status: 'failed' } : m)),
          })
        }
      },

      submitComposer: async (from, raw) => {
        const pay = parsePayCommand(raw)
        if (pay) {
          await get().sendPay(from, pay.amount, pay.note)
          return
        }
        get().sendText(from, raw)
      },
    }),
    {
      name: 'relay-chat-v2',
      skipHydration: true,
      partialize: (s) => ({
        messages: s.messages,
        ledger: s.ledger,
        introSeen: s.introSeen,
      }),
    }
  )
)
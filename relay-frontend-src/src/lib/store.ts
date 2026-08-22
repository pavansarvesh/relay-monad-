import { create } from "zustand";
import { persist } from "zustand/middleware";
import { parsePayCommand, settleOnMonad } from "./monad";
import { INITIAL_BALANCES, SEED_MESSAGES } from "./people";
import type { ChatMessage, Ledger, PersonId } from "./types";

const START_TS = Date.now() - 1000 * 60 * 18;

function seed(): ChatMessage[] {
  return SEED_MESSAGES.map((m, i) => ({
    id: `seed-${i}`,
    from: m.from,
    kind: "text" as const,
    text: m.text,
    status: "sent" as const,
    createdAt: START_TS + i * 1000 * 90,
  }));
}

interface RelayState {
  messages: ChatMessage[];
  ledger: Ledger;
  active: PersonId;
  introSeen: boolean;
  paying: boolean;
  sendText: (from: PersonId, text: string) => void;
  sendPay: (from: PersonId, amount: number, note: string) => Promise<void>;
  submitComposer: (from: PersonId, raw: string) => Promise<void>;
  setActive: (id: PersonId) => void;
  dismissIntro: () => void;
  resetDemo: () => void;
}

export const useRelay = create<RelayState>()(
  persist(
    (set, get) => ({
      messages: seed(),
      ledger: { ...INITIAL_BALANCES },
      active: "maya",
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
        const trimmed = text.trim();
        if (!trimmed) return;
        const msg: ChatMessage = {
          id: crypto.randomUUID(),
          from,
          kind: "text",
          text: trimmed,
          status: "sent",
          createdAt: Date.now(),
        };
        set({ messages: [...get().messages, msg] });
      },

      sendPay: async (from, amount, note) => {
        if (get().paying) return;
        const to: PersonId = from === "maya" ? "arjun" : "maya";
        const balance = get().ledger[from];
        if (amount > balance) {
          const fail: ChatMessage = {
            id: crypto.randomUUID(),
            from,
            kind: "pay",
            text: note || "Payment",
            amount,
            status: "failed",
            createdAt: Date.now(),
          };
          set({ messages: [...get().messages, fail] });
          return;
        }

        const pendingId = crypto.randomUUID();
        const pending: ChatMessage = {
          id: pendingId,
          from,
          kind: "pay",
          text: note || "Payment",
          amount,
          status: "sending",
          createdAt: Date.now(),
        };
        set({
          paying: true,
          messages: [...get().messages, pending],
        });

        try {
          const { hash, latencyMs } = await settleOnMonad();
          const ledger = { ...get().ledger };
          ledger[from] = Number((ledger[from] - amount).toFixed(2));
          ledger[to] = Number((ledger[to] + amount).toFixed(2));
          set({
            paying: false,
            ledger,
            messages: get().messages.map((m) =>
              m.id === pendingId
                ? { ...m, status: "sent", txHash: hash, latencyMs }
                : m,
            ),
          });
        } catch {
          set({
            paying: false,
            messages: get().messages.map((m) =>
              m.id === pendingId ? { ...m, status: "failed" } : m,
            ),
          });
        }
      },

      submitComposer: async (from, raw) => {
        const pay = parsePayCommand(raw);
        if (pay) {
          await get().sendPay(from, pay.amount, pay.note);
          return;
        }
        get().sendText(from, raw);
      },
    }),
    {
      name: "relay-chat-v2",
      skipHydration: true,
      partialize: (s) => ({
        messages: s.messages,
        ledger: s.ledger,
        introSeen: s.introSeen,
      }),
    },
  ),
);

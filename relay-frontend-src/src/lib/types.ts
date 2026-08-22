export type PersonId = "maya" | "arjun";

export type MessageKind = "text" | "pay";

export type MessageStatus = "sending" | "sent" | "failed";

export interface Person {
  id: PersonId;
  name: string;
  handle: string;
  role: string;
}

export interface ChatMessage {
  id: string;
  from: PersonId;
  kind: MessageKind;
  text: string;
  amount?: number;
  txHash?: string;
  latencyMs?: number;
  status: MessageStatus;
  createdAt: number;
}

export interface Ledger {
  maya: number;
  arjun: number;
}

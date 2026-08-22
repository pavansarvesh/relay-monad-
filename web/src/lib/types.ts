export type PersonId = string

export type MessageKind = 'text' | 'pay' | 'gift' | 'tip'

export type MessageStatus = 'sending' | 'sent' | 'failed' | 'claimed'

export interface Person {
  id: PersonId
  name: string
  handle: string
  address: `0x${string}`
  role: string
}

export interface ChatMessage {
  id: string
  from: PersonId
  to?: PersonId
  kind: MessageKind
  text: string
  amount?: number
  txHash?: string
  latencyMs?: number
  status: MessageStatus
  createdAt: number
}

export interface Ledger {
  [address: string]: number
}

export interface Payment {
  id: string
  from: `0x${string}`
  to: `0x${string}`
  amount: bigint
  note: string
  kind: 'gift' | 'tip' | 'split'
  status: 'pending' | 'claimed' | 'expired'
  createdAt: number
  txHash?: string
}

export interface UserProfile {
  address: `0x${string}`
  handle: string
  name: string
  avatar?: string
  createdAt: number
}
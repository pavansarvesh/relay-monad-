const HEX = '0123456789abcdef'

export function randomTxHash(): string {
  let out = '0x'
  for (let i = 0; i < 64; i++) {
    out += HEX[Math.floor(Math.random() * 16)]
  }
  return out
}

export function explorerUrl(hash: string): string {
  return `https://testnet.monadexplorer.com/tx/${hash}`
}

export function formatMon(amount: number | bigint): string {
  const num = typeof amount === 'bigint' ? Number(amount) / 1e18 : amount
  return num.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function parseMon(amount: string): bigint {
  return BigInt(Math.round(parseFloat(amount) * 1e18))
}

export function parsePayCommand(input: string): { amount: number; note: string } | null {
  const trimmed = input.trim()
  const match = trimmed.match(/^\/pay\s+(\d+(?:\.\d{1,2})?)(?:\s+(.+))?$/i)
  if (!match) return null
  const amount = Number(match[1])
  if (!Number.isFinite(amount) || amount <= 0) return null
  return { amount, note: (match[2] ?? '').trim() }
}

export function shortHash(hash: string): string {
  return `${hash.slice(0, 6)}…${hash.slice(-4)}`
}

export function formatClock(ts: number): string {
  return new Date(ts).toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
  })
}

export function formatAddress(addr: string): string {
  return `${addr.slice(0, 6)}…${addr.slice(-4)}`
}
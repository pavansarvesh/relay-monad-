const HEX = "0123456789abcdef";

export function randomTxHash(): string {
  let out = "0x";
  for (let i = 0; i < 64; i++) {
    out += HEX[Math.floor(Math.random() * 16)];
  }
  return out;
}

export function explorerUrl(hash: string): string {
  return `https://testnet.monadexplorer.com/tx/${hash}`;
}

export function formatMon(amount: number): string {
  return amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function parsePayCommand(input: string): { amount: number; note: string } | null {
  const trimmed = input.trim();
  const match = trimmed.match(/^\/pay\s+(\d+(?:\.\d{1,2})?)(?:\s+(.+))?$/i);
  if (!match) return null;
  const amount = Number(match[1]);
  if (!Number.isFinite(amount) || amount <= 0) return null;
  return { amount, note: (match[2] ?? "").trim() };
}

export async function settleOnMonad(): Promise<{ hash: string; latencyMs: number }> {
  const start = performance.now();
  const wait = 180 + Math.random() * 220;
  await new Promise((r) => setTimeout(r, wait));
  return {
    hash: randomTxHash(),
    latencyMs: Math.round(performance.now() - start),
  };
}

export function shortHash(hash: string): string {
  return `${hash.slice(0, 6)}…${hash.slice(-4)}`;
}

export function formatClock(ts: number): string {
  return new Date(ts).toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
  });
}

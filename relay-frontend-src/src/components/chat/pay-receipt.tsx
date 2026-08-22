import { ArrowDownLeft, ArrowUpRight, LoaderCircle } from "lucide-react";
import { explorerUrl, formatMon, shortHash } from "@/lib/monad";
import type { ChatMessage, PersonId } from "@/lib/types";
import { PEOPLE } from "@/lib/people";
import { cn } from "@/lib/utils";

export function PayReceipt({
  message,
  viewer,
}: {
  message: ChatMessage;
  viewer: PersonId;
}) {
  const outgoing = message.from === viewer;
  const other = PEOPLE[message.from === "maya" ? "arjun" : "maya"];
  const amount = message.amount ?? 0;
  const failed = message.status === "failed";
  const sending = message.status === "sending";

  return (
    <div
      className={cn(
        "w-[min(100%,17.5rem)] overflow-hidden rounded-xl border bg-card",
        failed ? "border-danger/40" : "border-border",
      )}
    >
      <div className="flex items-start gap-3 px-3.5 py-3">
        <span
          className={cn(
            "mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md",
            failed
              ? "bg-danger/15 text-danger"
              : outgoing
                ? "bg-muted text-foreground"
                : "bg-pay/15 text-pay",
          )}
        >
          {sending ? (
            <LoaderCircle className="size-4 animate-spin" />
          ) : outgoing ? (
            <ArrowUpRight className="size-4" />
          ) : (
            <ArrowDownLeft className="size-4" />
          )}
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium text-muted-foreground">
            {failed
              ? "Could not send"
              : sending
                ? "Settling on Monad"
                : outgoing
                  ? `Paid ${other.name}`
                  : `From ${PEOPLE[message.from].name}`}
          </p>
          <p className="mt-0.5 font-display text-xl tracking-tight text-foreground tabular-nums">
            {formatMon(amount)}{" "}
            <span className="font-sans text-sm font-medium text-muted-foreground">MON</span>
          </p>
          {message.text && message.text !== "Payment" ? (
            <p className="mt-1 truncate text-xs text-muted-foreground">{message.text}</p>
          ) : null}
        </div>
      </div>
      <div className="flex items-center justify-between border-t border-border px-3.5 py-2">
        {sending ? (
          <span className="text-[11px] text-muted-foreground">Confirming…</span>
        ) : failed ? (
          <span className="text-[11px] text-danger">Insufficient balance</span>
        ) : (
          <>
            <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
              {message.latencyMs != null ? `${message.latencyMs} ms` : "Settled"}
            </span>
            {message.txHash ? (
              <a
                href={explorerUrl(message.txHash)}
                target="_blank"
                rel="noreferrer"
                className="font-mono text-[11px] text-foreground underline-offset-2 hover:underline"
              >
                {shortHash(message.txHash)}
              </a>
            ) : null}
          </>
        )}
      </div>
    </div>
  );
}

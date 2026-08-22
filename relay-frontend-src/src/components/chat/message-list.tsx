import { useEffect, useRef } from "react";
import { formatClock } from "@/lib/monad";
import { PEOPLE } from "@/lib/people";
import type { ChatMessage, PersonId } from "@/lib/types";
import { cn } from "@/lib/utils";
import { PayReceipt } from "./pay-receipt";

export function MessageList({
  messages,
  viewer,
}: {
  messages: ChatMessage[];
  viewer: PersonId;
}) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, messages.at(-1)?.status]);

  return (
    <div className="flex flex-1 flex-col gap-2 overflow-y-auto px-3 py-4">
      <p className="mb-2 text-center text-[11px] text-muted-foreground">
        Today · {PEOPLE[viewer === "maya" ? "arjun" : "maya"].name}
      </p>
      {messages.map((m) => {
        const mine = m.from === viewer;
        return (
          <div
            key={m.id}
            className={cn("flex flex-col gap-1", mine ? "items-end" : "items-start")}
          >
            {m.kind === "pay" ? (
              <PayReceipt message={m} viewer={viewer} />
            ) : (
              <div
                className={cn(
                  "max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-snug",
                  mine
                    ? "rounded-br-md bg-primary text-primary-foreground"
                    : "rounded-bl-md bg-bubble text-foreground",
                )}
              >
                {m.text}
              </div>
            )}
            <span className="px-1 text-[10px] text-muted-foreground tabular-nums">
              {formatClock(m.createdAt)}
            </span>
          </div>
        );
      })}
      <div ref={endRef} />
    </div>
  );
}

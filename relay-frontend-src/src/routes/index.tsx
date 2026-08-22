import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/chat/app-shell";
import { useRelay } from "@/lib/store";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    void useRelay.persist.rehydrate();
    setReady(true);
  }, []);

  if (!ready) {
    return <div className="min-h-dvh bg-background" />;
  }

  return <AppShell />;
}

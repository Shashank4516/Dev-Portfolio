"use client";

import { useEffect, useState, type ReactNode } from "react";

export function DbStatusBanner(): ReactNode {
  const [status, setStatus] = useState<"loading" | "ok" | "missing" | "error">(
    "loading"
  );
  const [message, setMessage] = useState<string>("");

  useEffect(() => {
    void fetch("/api/admin/health")
      .then(async (res) => {
        const data = (await res.json()) as {
          database?: boolean;
          connected?: boolean;
          message?: string;
          error?: string;
        };
        if (!data.database) {
          setStatus("missing");
          setMessage(
            data.message ??
              "Add DATABASE_URL (Railway Postgres URL) to your .env file."
          );
          return;
        }
        if (data.connected) {
          setStatus("ok");
          return;
        }
        setStatus("error");
        setMessage(data.error ?? "Could not connect to the database.");
      })
      .catch(() => {
        setStatus("error");
        setMessage("Could not reach the health check endpoint.");
      });
  }, []);

  if (status === "loading" || status === "ok") return null;

  return (
    <div
      role="alert"
      className="mb-8 rounded-2xl border border-amber-500/30 bg-amber-500/10 px-5 py-4 text-sm text-foreground"
    >
      <p className="font-medium">
        {status === "missing" ? "Database not configured" : "Database connection failed"}
      </p>
      <p className="mt-1 text-foreground/70">{message}</p>
      <p className="mt-2 text-foreground/55">
        Paste your Railway <code className="text-foreground/80">DATABASE_PUBLIC_URL</code> as{" "}
        <code className="text-foreground/80">DATABASE_URL</code> in{" "}
        <code className="text-foreground/80">.env</code>, then run{" "}
        <code className="text-foreground/80">npm run db:push</code> and{" "}
        <code className="text-foreground/80">npm run db:seed</code>.
      </p>
    </div>
  );
}

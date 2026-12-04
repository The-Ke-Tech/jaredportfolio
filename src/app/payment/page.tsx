"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, CreditCard, Lock, Smartphone } from "lucide-react";


export default function PaymentPage() {
  const router = useRouter();
  const [method, setMethod] = useState<"card" | "mobile">("card");
  const [busy, setBusy] = useState(false);

  function authorize() {
    setBusy(true);
    window.setTimeout(() => {
     
      router.push("/");
    }, 700);
  }

  return (
    <main className="min-h-screen bg-zinc-950 px-4 py-10 text-zinc-100">
      <div className="mx-auto max-w-xl">
        <p className="inline-flex items-center gap-2 font-mono text-xs text-teal-300">
          <Lock className="h-3.5 w-3.5" /> SECURE PROCEDURE
        </p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight">Access procedure</h1>
        <p className="mt-2 text-sm text-zinc-400">
          Review access, choose a method, then authorize. Local demo — no charge.
        </p>

        <ol className="mt-8 space-y-4 text-sm">
          <li>01 · Review access — one-time unlock for the full portfolio.</li>
          <li>02 · Choose a method — card or mobile money.</li>
          <li className="inline-flex items-center gap-2">
            <Check className="h-4 w-4 text-teal-300" /> 03 · Authorize on this device.
          </li>
        </ol>

        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => setMethod("card")}
            className={`flex min-h-16 items-center gap-3 rounded-xl border px-4 text-left ${
              method === "card" ? "border-teal-300 bg-teal-300/10" : "border-white/10"
            }`}
          >
            <CreditCard className="h-4 w-4 text-teal-300" />
            <span>
              <span className="block text-sm font-medium">Card</span>
              <span className="block text-xs text-zinc-400">Demo token</span>
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMethod("mobile")}
            className={`flex min-h-16 items-center gap-3 rounded-xl border px-4 text-left ${
              method === "mobile" ? "border-teal-300 bg-teal-300/10" : "border-white/10"
            }`}
          >
            <Smartphone className="h-4 w-4 text-teal-300" />
            <span>
              <span className="block text-sm font-medium">Mobile money</span>
              <span className="block text-xs text-zinc-400">Prompt on device</span>
            </span>
          </button>
        </div>

        <button
          type="button"
          disabled={busy}
          onClick={authorize}
          className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl bg-teal-300 text-sm font-semibold text-zinc-950 disabled:opacity-60"
        >
          {busy ? "Authorizing…" : "Authorize and unlock"}
        </button>
      </div>
    </main>
  );
}
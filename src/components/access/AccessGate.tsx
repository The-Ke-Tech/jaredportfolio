"use client";

import { FormEvent, useState } from "react";
import { Lock, ShieldAlert } from "lucide-react";

const UNLOCK_CODE = "7776";
const PAY_NUMBER = "0701804627";

export default function AccessGate({ onUnlock }: { onUnlock: () => void }) {
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    if (code.trim().toUpperCase() === UNLOCK_CODE.toUpperCase()) {
      onUnlock();
      return;
    }
    setError("That code is not valid. Pay first, then enter the code you were sent.");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="access-title"
    >
      <div className="absolute inset-0 bg-black/55 backdrop-blur-md" />
      <div className="relative max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 bg-zinc-950 text-zinc-100 shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-3 font-mono text-xs tracking-wide text-zinc-400">
          <span>SYS / GATE</span>
          <span className="text-amber-400">STATUS · LOCKED</span>
        </div>

        <div className="px-6 pb-6 pt-7">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-zinc-900">
            <Lock className="h-7 w-7 text-teal-300" strokeWidth={1.75} aria-hidden />
          </div>

          <div className="mb-3 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-400/40 bg-amber-400/10 px-3 py-1 font-mono text-[11px] tracking-[0.18em] text-amber-400">
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden />
              ACCESS DENIED
            </span>
          </div>

          <h2 id="access-title" className="text-center text-2xl font-semibold tracking-tight">
            This portfolio is locked
          </h2>
          <p className="mt-2 text-center text-sm text-zinc-400">
            The full profile stays closed until access is paid for. After payment you receive a code. Nothing opens without that code.
          </p>

          <ol className="mt-5 space-y-3 text-sm text-zinc-300">
            <li className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-3">
              <span className="font-mono text-[11px] text-teal-300">01</span>
              <p className="mt-1">Send the access fee by M-Pesa to this number.</p>
              <p className="mt-1 font-mono text-base text-zinc-50">{PAY_NUMBER}</p>
              <p className="text-xs text-zinc-500">Send money direct. Use your name as the reference.</p>
            </li>
            <li className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-3">
              <span className="font-mono text-[11px] text-teal-300">02</span>
              <p className="mt-1">Wait for the unlock code after the payment is confirmed.</p>
            </li>
            <li className="rounded-xl border border-white/10 bg-zinc-900 px-4 py-3">
              <span className="font-mono text-[11px] text-teal-300">03</span>
              <p className="mt-1">Enter that code below. A correct code opens the whole site.</p>
            </li>
          </ol>

          <form onSubmit={onSubmit} className="mt-5">
            <label htmlFor="unlock-code" className="text-sm font-medium">
              Unlock code
            </label>
            <input
              id="unlock-code"
              value={code}
              onChange={(event) => {
                setCode(event.target.value);
                setError("");
              }}
              autoComplete="off"
              placeholder="Enter code"
              className="mt-2 h-12 w-full rounded-xl border border-white/10 bg-zinc-900 px-3 text-sm outline-none focus:border-teal-300"
            />
            {error ? (
              <p role="alert" className="mt-2 text-sm text-red-400">
                {error}
              </p>
            ) : null}
            <button
              type="submit"
              className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-xl bg-teal-300 text-sm font-semibold text-zinc-950"
            >
              Unlock
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
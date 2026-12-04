"use client";

import { useState } from "react";
import AccessGate from "@/components/access/AccessGate";

export default function GateShell({ children }: { children: React.ReactNode }) {
  const [locked, setLocked] = useState(true);

  return (
    <>
      {children}
      {locked ? <AccessGate onUnlock={() => setLocked(false)} /> : null}
    </>
  );
}
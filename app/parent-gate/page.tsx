"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";

export default function ParentGatePage() {
  const router = useRouter();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [holding, setHolding] = useState(false);
  const [approved, setApproved] = useState(false);

  function startHold() {
    setHolding(true);
    timerRef.current = setTimeout(() => {
      setApproved(true);
      setTimeout(() => router.push("/parent"), 500);
    }, 1500);
  }

  function endHold() {
    setHolding(false);
    if (timerRef.current) clearTimeout(timerRef.current);
  }

  return (
    <main className="min-h-screen bg-ink p-5 text-white">
      <section className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center text-center">
        <div className="text-7xl">🔐</div>
        <h1 className="mt-6 text-3xl font-black">Grown-up check</h1>
        <p className="mt-3 text-lg text-white/75">Press and hold the button for a moment.</p>
        <button
          type="button"
          onPointerDown={startHold}
          onPointerUp={endHold}
          onPointerLeave={endHold}
          className={`mt-9 min-h-28 w-full rounded-[28px] text-xl font-black ${approved ? "bg-grass" : holding ? "bg-secondary text-ink" : "bg-primary"}`}
        >
          {approved ? "You&apos;re in!" : holding ? "Keep holding..." : "Press and hold"}
        </button>
        <button type="button" onClick={() => router.push("/home")} className="mt-6 min-h-14 px-7 font-black text-white underline">Cancel</button>
      </section>
    </main>
  );
}

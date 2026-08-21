"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function CompletePage() {
  const params = useParams<{ id: string }>();
  return <main className="cloud-background flex min-h-screen items-center justify-center p-5"><section className="w-full max-w-lg rounded-[38px] bg-surface p-8 text-center shadow-xl"><div className="text-7xl">🎉</div><p className="mt-3 text-2xl">⭐ ⭐ ⭐</p><h1 className="mt-4 text-4xl font-black">You did it!</h1><p className="mt-3 text-lg font-bold text-muted">A shiny new sticker is yours!</p><div className="mt-7 rounded-[26px] bg-secondary/45 p-5 text-6xl">🏆</div><Link href={`/play/${params.id}`} className="mt-8 flex min-h-14 items-center justify-center rounded-full bg-grass text-lg font-black text-white">Play again</Link><Link href="/activities" className="mt-3 flex min-h-14 items-center justify-center rounded-full bg-primary text-lg font-black text-white">Next game</Link><Link href="/home" className="mt-5 inline-block font-black text-primary-deep underline">Home</Link></section></main>;
}

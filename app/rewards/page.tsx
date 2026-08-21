"use client";

import { useEffect, useState } from "react";
import BackButton from "@/components/BackButton";
import { getRecords } from "@/lib/stores/game-store";
import { mockGames } from "@/lib/mock-data";
import type { PlayRecord } from "@/types";

export default function RewardsPage() {
  const [records, setRecords] = useState<PlayRecord[] | null>(null);
  useEffect(() => { getRecords().then(setRecords); }, []);
  const earnedIds = new Set(records?.map((record) => record.gameId));
  return <main className="min-h-screen bg-canvas p-5"><div className="mx-auto max-w-4xl"><BackButton /><header className="mt-6 text-center"><div className="text-6xl">🎁</div><h1 className="mt-2 text-4xl font-black">My sticker book</h1><p className="mt-2 font-bold text-muted">Every game earns a new surprise!</p></header>{records === null ? <div className="mt-9 grid grid-cols-3 gap-4">{[1,2,3,4,5,6].map((item) => <div key={item} className="h-32 animate-pulse rounded-3xl bg-disabled" />)}</div> : <section className="mt-9 grid grid-cols-3 gap-4 sm:grid-cols-4">{mockGames.slice(0, 12).map((game) => <div key={game.id} className={`flex aspect-square flex-col items-center justify-center rounded-[26px] p-2 text-center ${earnedIds.has(game.id) ? "bg-secondary/50" : "bg-disabled"}`}><span className={earnedIds.has(game.id) ? "text-5xl" : "text-4xl grayscale opacity-45"}>{earnedIds.has(game.id) ? game.emoji : "🔒"}</span><span className="mt-2 text-xs font-black">{earnedIds.has(game.id) ? game.reward : "Keep playing!"}</span></div>)}</section>}</div></main>;
}

"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Icon from "@/components/Icon";
import { complete, getById } from "@/lib/stores/game-store";
import type { Game } from "@/types";

export default function PlayPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [game, setGame] = useState<Game | null | undefined>(undefined);
  const [message, setMessage] = useState("Pick the right picture!");
  const [paused, setPaused] = useState(false);
  useEffect(() => { getById(params.id).then(setGame); }, [params.id]);
  async function choose(choice: string) { if (!game || paused) return; if (choice === game.answer) { setMessage("Hooray! You did it!"); await complete(game.id); setTimeout(() => router.push(`/complete/${game.id}`), 700); } else setMessage("Nice try! Try another one!"); }
  if (game === undefined) return <main className="min-h-screen bg-canvas p-8"><div className="h-64 animate-pulse rounded-[32px] bg-disabled" /></main>;
  if (!game) return null;
  return <main className="min-h-screen bg-[#aee4ff] p-5"><div className="mx-auto max-w-3xl"><header className="flex items-center justify-between"><div className="rounded-full bg-surface px-5 py-3 font-black">⭐ ⭐ ⭐</div><button type="button" onClick={() => setPaused(!paused)} className="flex h-14 w-14 items-center justify-center rounded-full bg-surface text-primary-deep"><Icon name={paused ? "play" : "pause"} className="h-6 w-6" /></button></header><section className="mt-12 text-center"><div className="text-7xl">{game.emoji}</div><h1 className="mt-4 text-3xl font-black">{game.prompt}</h1><p className="mt-3 text-xl font-bold text-primary-deep">{message}</p><div className="mt-10 grid grid-cols-3 gap-4">{game.choices.map((choice) => <button key={choice} type="button" onClick={() => choose(choice)} className="flex min-h-36 items-center justify-center rounded-[28px] bg-surface text-6xl shadow-[0_7px_0_#7bc2e4] transition-transform hover:-translate-y-1 active:translate-y-1">{choice}</button>)}</div></section>{paused && <div className="fixed inset-0 flex items-center justify-center bg-ink/40 p-5"><div className="w-full max-w-sm rounded-[30px] bg-surface p-7 text-center"><p className="text-5xl">☕</p><h2 className="mt-3 text-2xl font-black">Taking a break?</h2><button type="button" onClick={() => setPaused(false)} className="mt-6 w-full rounded-full bg-grass py-4 font-black text-white">Keep playing</button><button type="button" onClick={() => router.push("/activities")} className="mt-3 w-full rounded-full bg-canvas py-4 font-black">Leave game</button></div></div>}</div></main>;
}

"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import BackButton from "@/components/BackButton";
import Icon from "@/components/Icon";
import { getById } from "@/lib/stores/game-store";
import type { Game } from "@/types";

export default function ActivityIntroPage() {
  const params = useParams<{ id: string }>();
  const [game, setGame] = useState<Game | null | undefined>(undefined);
  useEffect(() => { getById(params.id).then(setGame); }, [params.id]);
  if (game === undefined) return <main className="min-h-screen bg-canvas p-8"><div className="mx-auto h-96 max-w-xl animate-pulse rounded-[32px] bg-disabled" /></main>;
  if (!game) return <main className="min-h-screen bg-canvas p-8 text-center"><p>That game wandered away.</p><Link href="/activities">Choose another</Link></main>;
  return <main className="cloud-background flex min-h-screen items-center justify-center p-5"><div className="w-full max-w-xl"><BackButton /><section className="mt-7 rounded-[36px] bg-surface p-7 text-center shadow-xl sm:p-10"><div className="text-8xl">{game.emoji}</div><p className="mt-5 text-sm font-black tracking-[0.18em] text-primary-deep uppercase">Little adventure</p><h1 className="mt-2 text-4xl font-black">{game.title}</h1><p className="mt-5 text-xl font-bold text-muted">{game.prompt}</p><button type="button" className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-canvas p-4 font-black text-primary-deep"><Icon name="sound" className="h-6 w-6" />Hear it again</button><Link href={`/play/${game.id}`} className="mt-7 inline-flex min-h-16 w-full items-center justify-center gap-3 rounded-full bg-grass text-xl font-black text-white shadow-[0_7px_0_#35a954]"><Icon name="play" className="h-6 w-6" />Let&apos;s go!</Link></section></div></main>;
}

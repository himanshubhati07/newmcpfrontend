"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { getRecords } from "@/lib/stores/game-store";
import { getProfile } from "@/lib/stores/profile-store";
import { mockGames } from "@/lib/mock-data";
import type { ChildProfile, PlayRecord } from "@/types";

export default function ParentDashboardPage() {
  const [profile, setProfile] = useState<ChildProfile | null>(null); const [records, setRecords] = useState<PlayRecord[] | null>(null);
  useEffect(() => { getProfile().then(setProfile); getRecords().then(setRecords); }, []);
  const recent = records?.slice(0, 3) ?? [];
  return <div><section className="rounded-[28px] bg-primary p-6 text-white"><p className="text-sm font-bold text-white/75">Learning profile</p><div className="mt-3 flex items-center gap-4"><span className="flex h-20 w-20 items-center justify-center rounded-full bg-secondary text-5xl">{profile?.avatar ?? "🧒"}</span><div><h2 className="text-3xl font-black">{profile?.name ?? "Loading..."}</h2><p className="mt-1 font-bold">{profile?.stars ?? 0} happy stars collected</p></div></div></section><section className="mt-6 grid gap-5 sm:grid-cols-3"><article className="rounded-3xl bg-surface p-5 shadow-sm"><p className="font-bold text-muted">Activities played</p><strong className="mt-2 block text-4xl font-black">{records?.length ?? "..."}</strong></article><article className="rounded-3xl bg-surface p-5 shadow-sm"><p className="font-bold text-muted">Play time today</p><strong className="mt-2 block text-4xl font-black">12 <small className="text-lg">min</small></strong></article><article className="rounded-3xl bg-surface p-5 shadow-sm"><p className="font-bold text-muted">Favorite trail</p><strong className="mt-2 block text-2xl font-black">Colors 🎨</strong></article></section><section className="mt-7 rounded-[28px] bg-surface p-6 shadow-sm"><div className="flex items-center justify-between"><h2 className="text-2xl font-black">Recently played</h2><Link href="/settings" className="font-black text-primary-deep">Settings</Link></div>{records === null ? <div className="mt-5 h-20 animate-pulse rounded-2xl bg-disabled" /> : recent.length === 0 ? <p className="mt-5 font-bold text-muted">No activities yet — let&apos;s play!</p> : <div className="mt-5 space-y-3">{recent.map((record) => { const game = mockGames.find((item) => item.id === record.gameId); return <div key={`${record.gameId}-${record.completedAt}`} className="flex items-center gap-4 rounded-2xl bg-canvas p-3"><span className="text-3xl">{game?.emoji ?? "⭐"}</span><span className="flex-1 font-black">{game?.title ?? "Adventure"}</span><span className="font-bold text-success">Complete</span></div>; })}</div>}</section></div>;
}

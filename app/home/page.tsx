"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Icon from "@/components/Icon";
import { getProfile } from "@/lib/stores/profile-store";
import type { ChildProfile } from "@/types";

const categories = [
  { label: "Colors", emoji: "🎨", tone: "bg-coral", href: "/activities?category=colors" },
  { label: "Animals", emoji: "🦁", tone: "bg-secondary", href: "/activities?category=animals" },
  { label: "Shapes", emoji: "⭐", tone: "bg-primary", href: "/activities?category=shapes" },
  { label: "Numbers", emoji: "🔢", tone: "bg-grass", href: "/activities?category=numbers" },
  { label: "Letters", emoji: "🔤", tone: "bg-primary-deep", href: "/activities?category=letters" },
  { label: "Matching", emoji: "🧩", tone: "bg-muted", href: "/activities?category=matching" },
];

export default function HomePage() {
  const [profile, setProfile] = useState<ChildProfile | null>(null);

  useEffect(() => {
    getProfile().then(setProfile);
  }, []);

  return (
    <main className="cloud-background min-h-screen overflow-hidden px-5 pb-10 pt-6">
      <div className="mx-auto max-w-5xl">
        <header className="flex items-center justify-between">
          <Link href="/profile" className="flex items-center gap-3 rounded-full bg-surface/95 py-2 pl-2 pr-5 shadow-sm">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary text-3xl">{profile?.avatar ?? "🧒"}</span>
            <span className="text-lg font-black">Hi, {profile?.name ?? "..."}!</span>
          </Link>
          <Link href="/parent-gate" className="flex h-14 w-14 items-center justify-center rounded-full bg-surface text-ink shadow-[0_5px_0_#c7dce9]" aria-label="Parent area">
            <Icon name="parent" className="h-7 w-7" />
          </Link>
        </header>

        <section className="mx-auto mt-11 max-w-2xl text-center">
          <div className="text-7xl drop-shadow-sm">🐻</div>
          <h1 className="mt-3 text-4xl font-black tracking-tight text-ink sm:text-5xl">Ready to play?</h1>
          <p className="mt-3 text-lg font-bold text-muted">Let&apos;s learn something fun today!</p>
          <Link href="/activities" className="mt-7 inline-flex min-h-16 items-center gap-3 rounded-full bg-coral px-9 text-xl font-black text-white shadow-[0_7px_0_#df5048] transition-transform hover:-translate-y-0.5 active:translate-y-1 active:shadow-[0_2px_0_#df5048]">
            <Icon name="play" className="h-6 w-6" />
            Start playing
          </Link>
        </section>

        <section className="mt-12">
          <h2 className="mb-5 text-center text-2xl font-black">Pick a fun trail</h2>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            {categories.map((category) => (
              <Link key={category.label} href={category.href} className={`${category.tone} flex min-h-40 flex-col items-center justify-center rounded-[28px] p-4 text-center text-white shadow-[0_6px_0_rgba(36,50,74,0.17)] transition-transform hover:-translate-y-1`}>
                <span className="text-5xl">{category.emoji}</span>
                <span className="mt-3 text-xl font-black">{category.label}</span>
              </Link>
            ))}
          </div>
        </section>

        <Link href="/rewards" className="mx-auto mt-9 flex max-w-xl items-center justify-between rounded-[24px] bg-surface p-4 shadow-md transition-transform hover:-translate-y-0.5">
          <span className="flex items-center gap-3"><span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-secondary text-3xl">⭐</span><span><strong className="block text-lg">Your star jar</strong><span className="text-sm font-bold text-muted">{profile?.stars ?? 12} shiny stars collected!</span></span></span>
          <Icon name="arrow" className="h-6 w-6 text-primary-deep" />
        </Link>
      </div>
    </main>
  );
}

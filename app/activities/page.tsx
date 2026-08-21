"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import BackButton from "@/components/BackButton";
import Icon from "@/components/Icon";
import { getAll } from "@/lib/stores/game-store";
import type { ActivityCategory, Game } from "@/types";

export default function ActivitiesPage() {
  const [games, setGames] = useState<Game[] | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ActivityCategory | null>(null);

  useEffect(() => {
    getAll().then(setGames);
    const category = new URLSearchParams(window.location.search).get("category");
    if (category === "colors" || category === "animals" || category === "shapes" || category === "numbers" || category === "letters" || category === "matching") {
      setSelectedCategory(category);
    }
  }, []);

  const visibleGames = games?.filter((game) => !selectedCategory || game.category === selectedCategory) ?? [];

  return (
    <main className="min-h-screen bg-canvas p-5">
      <div className="mx-auto max-w-4xl">
        <div className="flex items-center justify-between">
          <BackButton />
          <Link href="/home" className="rounded-full bg-primary px-5 py-3 font-black text-white">Home</Link>
        </div>
        <header className="mt-8 text-center">
          <p className="text-5xl">🗺️</p>
          <h1 className="mt-2 text-4xl font-black">Choose a game!</h1>
          <p className="mt-2 font-bold text-muted">Tap a picture to begin</p>
        </header>
        {games === null ? (
          <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((item) => <div key={item} className="h-48 animate-pulse rounded-[28px] bg-disabled" />)}
          </div>
        ) : (
          <section className="mt-9 grid grid-cols-2 gap-5 sm:grid-cols-3">
            {visibleGames.map((game) => game.locked ? (
              <div key={game.id} className="relative flex min-h-48 flex-col items-center justify-center rounded-[28px] bg-disabled p-4 text-center text-muted">
                <Icon name="lock" className="absolute right-4 top-4 h-6 w-6" />
                <span className="text-6xl grayscale">{game.emoji}</span>
                <span className="mt-3 text-lg font-black">Coming soon</span>
              </div>
            ) : (
              <Link key={game.id} href={`/activities/${game.id}`} className="flex min-h-48 flex-col items-center justify-center rounded-[28px] p-4 text-center shadow-[0_6px_0_rgba(36,50,74,0.14)] transition-transform hover:-translate-y-1" style={{ backgroundColor: game.color }}>
                <span className="text-6xl">{game.emoji}</span>
                <strong className="mt-3 text-xl">{game.title}</strong>
                <span className="mt-1 font-bold text-ink/70">{game.subtitle}</span>
              </Link>
            ))}
          </section>
        )}
        {games !== null && visibleGames.length === 0 && <p className="mt-10 text-center font-bold text-muted">No games in this trail yet.</p>}
      </div>
    </main>
  );
}

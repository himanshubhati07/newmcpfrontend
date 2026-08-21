"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";

export default function TopBar() {
  const pathname = usePathname();
  const title = pathname === "/settings" ? "Settings" : "Your little explorer";

  return (
    <header className="flex min-h-20 items-center justify-between border-b border-primary/20 bg-surface px-5 md:px-8">
      <div>
        <p className="text-xs font-bold tracking-[0.18em] text-muted uppercase">Happy Trails</p>
        <h1 className="text-xl font-black text-ink">{title}</h1>
      </div>
      <div className="flex items-center gap-3">
        <Link href="/settings" className="flex h-12 w-12 items-center justify-center rounded-2xl bg-canvas text-primary-deep" aria-label="Settings">
          <Icon name="settings" className="h-6 w-6" />
        </Link>
        <Link href="/home" className="rounded-full bg-primary px-4 py-2.5 text-sm font-black text-white">Done</Link>
      </div>
    </header>
  );
}

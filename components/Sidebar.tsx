"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "@/components/Icon";

const parentNavigation = [
  { href: "/parent", label: "Overview", icon: "parent" as const },
  { href: "/settings", label: "Settings", icon: "settings" as const },
  { href: "/home", label: "Back to play", icon: "home" as const },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden w-60 shrink-0 bg-primary-deep p-5 text-white md:block">
      <Link href="/parent" className="mb-10 flex items-center gap-3 text-xl font-black">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-2xl">☀️</span>
        Parent Place
      </Link>
      <nav className="space-y-3" aria-label="Parent navigation">
        {parentNavigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`flex min-h-14 items-center gap-3 rounded-2xl px-4 text-base font-bold transition-colors ${pathname === item.href ? "bg-white text-primary-deep" : "hover:bg-white/15"}`}
          >
            <Icon name={item.icon} className="h-5 w-5" />
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}

"use client";

import { useRouter } from "next/navigation";
import Icon from "@/components/Icon";

export default function BackButton({ fallback = "/home" }: { fallback?: string }) {
  const router = useRouter();

  return (
    <button
      type="button"
      onClick={() => router.push(fallback)}
      className="flex h-14 w-14 items-center justify-center rounded-full bg-primary text-ink shadow-[0_6px_0_#c7dce9] transition-transform active:translate-y-1 active:shadow-[0_2px_0_#c7dce9]"
      aria-label="Go back"
      title={`Back to ${fallback}`}
    >
      <Icon name="back" className="h-7 w-7" />
    </button>
  );
}

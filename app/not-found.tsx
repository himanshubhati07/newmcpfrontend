import Link from "next/link";

export default function NotFound() {
  return (
    <main className="cloud-background flex min-h-screen items-center justify-center p-6 text-center">
      <section className="max-w-sm rounded-[32px] bg-surface p-9 shadow-xl">
        <div className="mb-4 text-6xl">🧭</div>
        <h1 className="text-3xl font-black text-ink">Oops!</h1>
        <p className="mt-3 text-muted">This trail does not go anywhere yet.</p>
        <Link href="/home" className="mt-7 inline-flex min-h-14 items-center rounded-full bg-primary px-7 font-black text-white shadow-[0_5px_0_#258bd1]">Go Home</Link>
      </section>
    </main>
  );
}

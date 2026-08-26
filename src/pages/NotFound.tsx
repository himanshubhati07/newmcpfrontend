import { Link } from 'react-router-dom'

export function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-surface px-5 text-center">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">
          404 error
        </p>
        <h1 className="mt-3 text-3xl font-bold tracking-tight text-ink">
          This page does not exist.
        </h1>
        <p className="mt-3 text-muted">The page you requested could not be found.</p>
        <Link
          className="mt-7 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700"
          to="/"
        >
          Go Home
        </Link>
      </section>
    </main>
  )
}

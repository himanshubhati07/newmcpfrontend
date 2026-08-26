import { Sparkles } from 'lucide-react'

export function TopBar() {
  return (
    <header className="border-b border-border bg-canvas">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5 sm:px-8">
        <div className="flex items-center gap-2.5">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-white shadow-sm">
            <Sparkles size={17} />
          </span>
          <span className="text-sm font-bold tracking-tight text-ink">
            MCP Test Sweep
          </span>
        </div>
        <span className="hidden text-sm text-muted sm:block">Simple counter</span>
      </div>
    </header>
  )
}

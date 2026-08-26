# MCP Test Sweep — Routes & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend-test/frontend_runs/run_3f222b58_20260826_050930/project
npm install --legacy-peer-deps && npm run dev
Then open http://localhost:43077

## Routes

| Route | Page file | Description |
|-------|-----------|-------------|
| / | redirects | Redirects to the main counter screen. |
| /dashboard | src/pages/CounterPage.tsx | Displays the current count and increment, decrement, and reset controls. |
| * | src/pages/NotFound.tsx | Public fallback page for unknown URLs with a Go Home link. |

## Navigation map
- / -> Dashboard (automatic redirect)
- Dashboard -> Dashboard (Counter sidebar NavLink)
- Dashboard -> Reset confirmation dialog (Reset to zero button)
- Reset confirmation dialog -> Dashboard (Cancel, close, or confirmed reset)
- NotFound -> Dashboard (Go Home link, followed by root redirect)
- Any page -> NotFound (unknown URL)

## Shared components
- src/components/Sidebar.tsx — Primary Counter NavLink with active-state styling.
- src/components/TopBar.tsx — Product identity and app context header.
- src/components/ConfirmDialog.tsx — Accessible confirmation modal for resetting the count.

## Design tokens
- canvas: #FFFFFF
- ink: #111827
- muted: #6B7280
- primary: #2563EB
- danger: #DC2626
- border: #D1D5DB
- surface: #F9FAFB
- success: #15803D

# Gym Membership — Routes & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend-test/frontend_runs/run_09fe3810_20260818_104220/project
npm install && npx ng serve --port 45863
Then open http://localhost:45863

## Routes

| Route | Component file | Description |
|-------|----------------|-------------|
| / | redirects | Redirects to the main dashboard screen |
| /login | src/app/pages/login/login.component.ts | Public username/password login screen |
| /forgot-password | src/app/pages/forgot-password/forgot-password.component.ts | Password-recovery guidance screen |
| /dashboard | src/app/pages/dashboard/dashboard.component.ts | Authenticated gym overview with live member totals and activity |
| /members | src/app/pages/members/members.component.ts | Authenticated member attendance list with check-in/check-out controls |
| /exercises | src/app/pages/exercises/exercises.component.ts | Authenticated searchable exercise library |
| /exercises/:id | src/app/pages/exercise-detail/exercise-detail.component.ts | Authenticated exercise instructions detail screen |
| ** | src/app/pages/not-found/not-found.component.ts | Unknown-route fallback screen |

## Navigation map
- Login -> Dashboard (valid username/password form submission)
- Login -> Forgot Password (Forgot password link)
- Forgot Password -> Login (Back to login link)
- Dashboard -> Member Activity (View member activity CTA, sidebar, or recent-activity row)
- Dashboard -> Exercise Library (Explore exercises CTA or sidebar)
- Member Activity -> Dashboard (sidebar link)
- Member Activity -> Member Activity (Check in/check out action updates the local persisted attendance record)
- Exercise Library -> Exercise Detail (exercise card)
- Exercise Detail -> Exercise Library (Back button or sidebar link)
- Any authenticated screen -> Login (confirmed logout modal)
- Any page -> NotFound (unknown URL)

## Shared components
- src/app/components/sidebar/sidebar.component.ts — Persistent workspace navigation, training callout, and confirmed logout control.
- src/app/components/topbar/topbar.component.ts — Persistent account context, notification icon, and confirmed logout control.
- src/app/layout/shell/shell.component.ts — Authenticated sidebar/topbar layout and router outlet.

## Design tokens
- primary: #2563EB
- primary-dark: #1D4ED8
- canvas: #F8FAFC
- surface: #FFFFFF
- ink: #0F172A
- muted: #64748B
- line: #E2E8F0
- success: #16A34A
- warning: #D97706
- danger: #DC2626

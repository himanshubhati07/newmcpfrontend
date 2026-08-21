# next.js — Routes & Navigation

## How to run
cd /home/ryzen/frontend_generator_backend-test/frontend_runs/run_26478ac0_20260821_055517/project
npm install --legacy-peer-deps && npx next dev -p 55009
Then open http://localhost:55009

## Routes

| Route | Page file | Description |
|-------|-----------|-------------|
| / | app/page.tsx | Redirects to the main Home screen. |
| /home | app/home/page.tsx | Child-friendly launch screen with categories, profile, rewards, and parent access. |
| /activities | app/activities/page.tsx | Game selection grid, optionally filtered by a category query string. |
| /activities/[id] | app/activities/[id]/page.tsx | Dynamic activity introduction screen using the selected game id. |
| /play/[id] | app/play/[id]/page.tsx | Dynamic tap-to-answer gameplay screen using the selected game id. |
| /complete/[id] | app/complete/[id]/page.tsx | Dynamic success celebration after an activity is completed. |
| /rewards | app/rewards/page.tsx | Sticker book assembled from persisted completed activities. |
| /profile | app/profile/page.tsx | Editable child name and avatar with persisted save feedback. |
| /parent-gate | app/parent-gate/page.tsx | Press-and-hold adult confirmation gate. |
| /parent | app/(parent)/parent/page.tsx | Parent dashboard with child progress and recent activity data. |
| /settings | app/(parent)/settings/page.tsx | Persisted audio, guidance, and language preferences plus confirmed progress reset. |
| unknown | app/not-found.tsx | Friendly missing-route page with a Go Home link. |

## Navigation map
- Home -> Activities (Start playing button)
- Home -> Activities filtered by colors, animals, shapes, or numbers (category cards)
- Home -> Profile (child avatar and greeting)
- Home -> Rewards (star jar card)
- Home -> ParentGate (parent icon)
- Activities -> Home (Home link or Back button)
- Activities -> ActivityIntro (unlocked game cards)
- ActivityIntro -> Activities (Back button)
- ActivityIntro -> Gameplay (Let’s go button)
- Gameplay -> ActivityComplete (correct answer)
- Gameplay -> Activities (Leave game control in pause dialog)
- ActivityComplete -> Gameplay (Play again)
- ActivityComplete -> Activities (Next game)
- ActivityComplete -> Home (Home link)
- Rewards -> Home (Back button)
- Profile -> Home (successful profile save)
- ParentGate -> ParentDashboard (hold confirmation)
- ParentGate -> Home (Cancel)
- ParentDashboard -> Settings (settings link and sidebar)
- ParentDashboard -> Home (sidebar Back to play link)
- Settings -> ParentDashboard (sidebar Overview link)
- Any page -> NotFound (unknown URL)

## Shared components
- `components/Icon.tsx` — inline Heroicons-style SVG icon library.
- `components/BackButton.tsx` — programmatic history-back button for child-facing pages.
- `components/Sidebar.tsx` — parent-area navigation links with active state.
- `components/TopBar.tsx` — parent-area header with settings and Done navigation.

## Design tokens
Custom Tailwind colors are defined in `app/globals.css` (Tailwind v4 CSS-first theme): primary `#4db8ff`, primary-deep `#258bd1`, secondary `#ffd447`, coral `#ff756b`, grass `#63d471`, canvas `#fff8e8`, surface `#ffffff`, ink `#24324a`, muted `#68758a`, success `#35b96b`, and disabled `#d9e1ea`.

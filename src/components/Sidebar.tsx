import { Calculator } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export function Sidebar() {
  return (
    <nav
      aria-label="Primary navigation"
      className="flex items-center"
    >
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          [
            'inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-colors',
            isActive
              ? 'bg-blue-50 text-primary'
              : 'text-muted hover:bg-surface hover:text-ink',
          ].join(' ')
        }
      >
        <Calculator size={17} />
        Counter
      </NavLink>
    </nav>
  )
}

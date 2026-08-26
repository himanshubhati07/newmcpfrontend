import { Outlet } from 'react-router-dom'
import { Sidebar } from './components/Sidebar'
import { TopBar } from './components/TopBar'

export default function App() {
  return (
    <div className="min-h-screen bg-surface">
      <TopBar />
      <div className="mx-auto flex max-w-5xl px-5 sm:px-8">
        <aside className="hidden w-44 shrink-0 border-r border-border py-8 sm:block">
          <Sidebar />
        </aside>
        <main className="min-w-0 flex-1 py-8 sm:py-12 sm:pl-12">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

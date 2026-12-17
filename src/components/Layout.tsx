import { BarChart3, CalendarDays, CheckSquare, Compass, Dumbbell, Goals, LayoutDashboard, Menu, Moon, Settings, Sun, X } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import type { AppData } from '../types'

export type Page = 'dashboard' | 'today' | 'calendar' | 'goals' | 'modules' | 'analytics' | 'settings'
const links: Array<{ id: Page; label: string; icon: typeof Compass }> = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard }, { id: 'today', label: 'Today', icon: CheckSquare },
  { id: 'calendar', label: 'Calendar', icon: CalendarDays }, { id: 'goals', label: 'Goals & strategy', icon: Goals },
  { id: 'modules', label: 'Development areas', icon: Dumbbell }, { id: 'analytics', label: 'Reports', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
]

export function Layout({ page, setPage, data, updateTheme, children }: { page: Page; setPage: (p: Page) => void; data: AppData; updateTheme: () => void; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const navigate = (id: Page) => { setPage(id); setOpen(false) }
  return <div className="app-shell">
    <aside className={open ? 'sidebar open' : 'sidebar'}>
      <div className="brand"><div className="brand-mark"><Compass size={23} /></div><div><strong>Northstar</strong><small>PERSONAL OS · 2027</small></div><button className="mobile-close icon-button" onClick={() => setOpen(false)}><X /></button></div>
      <nav>{links.map(({ id, label, icon: Icon }) => <button key={id} className={page === id ? 'active' : ''} onClick={() => navigate(id)}><Icon size={19} /><span>{label}</span></button>)}</nav>
      <div className="sidebar-foot"><div className="mini-progress"><span>Year progress</span><strong>{Math.round(data.goals.reduce((s, g) => s + g.progress, 0) / data.goals.length)}%</strong></div><button onClick={updateTheme}>{data.settings.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />} {data.settings.theme === 'dark' ? 'Light mode' : 'Dark mode'}</button></div>
    </aside>
    {open && <div className="sidebar-overlay" onClick={() => setOpen(false)} />}
    <main><button className="menu-button icon-button" onClick={() => setOpen(true)}><Menu /></button>{children}</main>
  </div>
}

import { NavLink } from 'react-router-dom'
import { Home, PlusCircle, List, BarChart3, Settings } from 'lucide-react'
import { useI18n } from '../i18n/context'

const NAV_ITEMS = [
  { to: '/', icon: Home, key: 'home' as const },
  { to: '/add', icon: PlusCircle, key: 'add' as const },
  { to: '/records', icon: List, key: 'records' as const },
  { to: '/stats', icon: BarChart3, key: 'stats' as const },
  { to: '/settings', icon: Settings, key: 'settings' as const },
]

export function BottomNav() {
  const { tr } = useI18n()

  return (
    <nav className="bottom-nav">
      {NAV_ITEMS.map(({ to, icon: Icon, key }) => (
        <NavLink
          key={to}
          to={to}
          className={({ isActive }) => `bottom-nav-item${isActive ? ' active' : ''}`}
        >
          <Icon size={22} strokeWidth={2} />
          {tr.nav[key]}
        </NavLink>
      ))}
    </nav>
  )
}
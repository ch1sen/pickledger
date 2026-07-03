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
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '100%',
        maxWidth: 480,
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        padding: '0.5rem max(0.25rem, env(safe-area-inset-right, 0px)) calc(0.5rem + env(safe-area-inset-bottom, 0px)) max(0.25rem, env(safe-area-inset-left, 0px))',
        background: 'var(--surface)',
        borderTop: '1px solid var(--border)',
        zIndex: 50,
      }}
    >
      {NAV_ITEMS.map(({ to, icon: Icon, key }) => (
        <NavLink
          key={to}
          to={to}
          style={({ isActive }) => ({
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.125rem',
            padding: '0.375rem 0.5rem',
            borderRadius: '0.75rem',
            fontSize: '0.625rem',
            fontWeight: 500,
            color: isActive ? 'var(--accent)' : 'var(--muted)',
            textDecoration: 'none',
            minWidth: '3.5rem',
          })}
        >
          <Icon size={22} strokeWidth={2} />
          {tr.nav[key]}
        </NavLink>
      ))}
    </nav>
  )
}
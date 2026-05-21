import { NavLink, useNavigate } from 'react-router-dom'
import { Search, CircleUser, LogOut } from 'lucide-react'
import { useAuth } from '../../features/auth/hooks/useAuth'

const navLinks = [
  { to: '/catalog',   label: 'Exploración' },
  { to: '/diary',     label: 'Mi Diario'   },
  { to: '/watchlist', label: 'Watchlist' },
  { to: '/game',      label: 'Sugerencias' },
]

export const Navbar = () => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <header className="
      fixed top-0 left-0 w-full z-50
      flex justify-between items-center
      px-margin py-4
      bg-surface/80 backdrop-blur-xl
      border-b border-white/5
      shadow-xl shadow-black/20
    ">
      <NavLink
        to="/"
        className="font-headline-md text-headline-md font-bold tracking-tight text-primary-container"
      >
        CineLog
      </NavLink>

      <nav className="hidden md:flex items-center gap-gutter">
        {navLinks.map(({ to, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive
                ? 'text-primary-container border-b-2 border-primary-container pb-1 text-label-caps font-label-caps transition-all duration-300'
                : 'text-on-surface-variant hover:text-on-surface text-label-caps font-label-caps transition-colors duration-200'
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="flex items-center gap-sm">
        <button
          aria-label="Buscar"
          className="text-on-surface-variant hover:text-on-surface transition-colors"
          onClick={() => navigate('/catalog?focus=1')}
          type="button"
        >
          <Search size={24} />
        </button>
        <NavLink 
          to="/profile" 
          aria-label="Perfil" 
          className={({ isActive }) => 
            `transition-colors ${isActive ? 'text-primary-container' : 'text-on-surface-variant hover:text-on-surface'}`
          }
        >
          <CircleUser size={24} />
        </NavLink>

        <button 
          aria-label="Cerrar sesión" 
          className="text-error hover:text-error-container transition-colors ml-2"
          onClick={logout}
          title="Cerrar sesión"
        >
          <LogOut size={24} />
        </button>
      </div>
    </header>
  )
}

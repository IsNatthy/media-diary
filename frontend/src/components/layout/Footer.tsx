import { NavLink } from 'react-router-dom'

export const Footer = () => {
  return (
    <footer className="
      w-full px-margin py-md mt-auto
      flex flex-col md:flex-row justify-between items-center gap-md
      bg-surface/80 backdrop-blur-xl
      border-t border-white/5
    ">
      <NavLink
        to="/"
        className="font-headline-md text-headline-md font-bold tracking-tight text-primary-container"
      >
        CineLog
      </NavLink>

      <p className="text-label-caps font-label-caps text-on-surface-variant">
        © 2026 CineLog. Your cinematic journey, archived.
      </p>
    </footer>
  )
}
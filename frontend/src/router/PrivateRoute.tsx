import { Navigate, Outlet } from 'react-router-dom'
import { isAuthenticated } from '../lib/auth'

// ─── DEV BYPASS ───────────────────────────────────────────────────────────────
// Permite navegar sin JWT mientras el backend no está disponible.
// Eliminar esta línea cuando el backend esté listo.
const DEV_BYPASS = import.meta.env.DEV
// ──────────────────────────────────────────────────────────────────────────────

export const PrivateRoute = () => {
    if (!DEV_BYPASS && !isAuthenticated()) {
        return <Navigate to="/login" replace />
    }

    return <Outlet />
}

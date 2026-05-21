const USER_ID_KEY = 'userId'

export const getUserId = () => {
  const raw = localStorage.getItem(USER_ID_KEY)
  if (!raw) return null
  const parsed = Number(raw)
  return Number.isNaN(parsed) ? raw : parsed
}

export const setUserId = (userId: number | string) =>
  localStorage.setItem(USER_ID_KEY, String(userId))

export const removeUserId = () => localStorage.removeItem(USER_ID_KEY)

export const isAuthenticated = () => !!getUserId()

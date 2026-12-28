import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { api, getStoredToken, IS_API_CONFIGURED, setStoredToken } from '../lib/api'
import {
  IS_LOCAL_PREVIEW_ALLOWED,
  isLocalPreviewSession,
  setLocalPreviewSession,
} from '../lib/localStore'
import type { AuthUser } from '../types/portfolio'

export type AuthMode = 'api' | 'local-preview'

interface AuthContextValue {
  user: AuthUser | null
  mode: AuthMode
  loading: boolean
  isAuthenticated: boolean
  apiConfigured: boolean
  canUseLocalPreview: boolean
  login: (email: string, password: string) => Promise<void>
  enterLocalPreview: () => void
  logout: () => void
}

const AuthContext = createContext<AuthContextValue | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)
  const [mode, setMode] = useState<AuthMode>('api')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    async function bootstrap() {
      if (IS_API_CONFIGURED) {
        const token = getStoredToken()
        if (!token) {
          if (active) setLoading(false)
          return
        }
        try {
          const me = await api.me()
          if (active) {
            setUser(me)
            setMode('api')
          }
        } catch {
          setStoredToken(null)
          if (active) setUser(null)
        } finally {
          if (active) setLoading(false)
        }
        return
      }

      if (isLocalPreviewSession()) {
        if (active) {
          setMode('local-preview')
          setUser({
            email: 'sumeshshinde9@gmail.com',
            name: 'Sumesh Shinde (Local Preview)',
            role: 'ADMIN',
          })
        }
      }
      if (active) setLoading(false)
    }

    bootstrap()
    return () => {
      active = false
    }
  }, [])

  const login = useCallback(async (email: string, password: string) => {
    const res = await api.login(email, password)
    setStoredToken(res.token)
    setLocalPreviewSession(false)
    setMode('api')
    setUser(res.user)
  }, [])

  const enterLocalPreview = useCallback(() => {
    if (!IS_LOCAL_PREVIEW_ALLOWED) return
    setStoredToken(null)
    setLocalPreviewSession(true)
    setMode('local-preview')
    setUser({
      email: 'sumeshshinde9@gmail.com',
      name: 'Sumesh Shinde (Local Preview)',
      role: 'ADMIN',
    })
  }, [])

  const logout = useCallback(() => {
    setStoredToken(null)
    setLocalPreviewSession(false)
    setUser(null)
  }, [])

  return (
    <AuthContext.Provider
      value={{
        user,
        mode,
        loading,
        isAuthenticated: user !== null,
        apiConfigured: IS_API_CONFIGURED,
        canUseLocalPreview: IS_LOCAL_PREVIEW_ALLOWED,
        login,
        enterLocalPreview,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}

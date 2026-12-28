import { useEffect, useState } from 'react'
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import { PortfolioProvider } from './context/PortfolioContext'
import { AuthProvider } from './context/AuthContext'
import { PublicPortfolioPage } from './pages/PublicPortfolioPage'
import { AdminLoginPage } from './pages/AdminLoginPage'
import { AdminDashboardPage } from './pages/AdminDashboardPage'

export default function App() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const root = document.documentElement
    if (isDark) root.classList.add('dark')
    else root.classList.remove('dark')
  }, [isDark])

  const toggleTheme = () => setIsDark((prev) => !prev)

  return (
    <PortfolioProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route
              path="/"
              element={
                <PublicPortfolioPage
                  isDark={isDark}
                  onToggleTheme={toggleTheme}
                />
              }
            />
            <Route
              path="/admin/login"
              element={
                <AdminLoginPage isDark={isDark} onToggleTheme={toggleTheme} />
              }
            />
            <Route
              path="/admin"
              element={
                <AdminDashboardPage
                  isDark={isDark}
                  onToggleTheme={toggleTheme}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </PortfolioProvider>
  )
}

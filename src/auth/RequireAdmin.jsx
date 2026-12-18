import { useEffect, useState } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import SafeHerLogo from '../components/SafeHerLogo.jsx'
import { useApp } from '../context/AppContext.jsx'

export default function RequireAdmin() {
  const { user, setUser, t } = useApp()
  const [status, setStatus] = useState('checking')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let active = true
    setStatus('checking')
    fetch('/api/admin/session', { credentials: 'same-origin' })
      .then(async (response) => {
        if (!response.ok) {
          if (active) {
            if (user?.role === 'administrator') setUser(null)
            setStatus('denied')
          }
          return
        }
        const result = await response.json()
        if (active && result.user?.role === 'administrator') {
          setUser(result.user)
          setStatus('authorized')
        } else if (active) {
          if (user?.role === 'administrator') setUser(null)
          setStatus('denied')
        }
      })
      .catch(() => {
        if (active) setStatus('unavailable')
      })
    return () => { active = false }
  }, [attempt, setUser, user?.role])

  if (status === 'checking') {
    return <div className="page-loading" role="status"><SafeHerLogo compact/><p>{t('loading')}</p></div>
  }
  if (status === 'unavailable') {
    return <section className="auth-page section-wrap" role="alert">
      <p className="form-error">{t('adminSessionCheckError')}</p>
      <button className="button button-soft" type="button" onClick={() => setAttempt((value) => value + 1)}>{t('retry')}</button>
    </section>
  }
  if (status === 'denied') {
    const destination = user?.role === 'mentor'
      ? '/mentor/dashboard/overview'
      : ['user', 'student'].includes(user?.role)
        ? '/user/dashboard/overview'
        : '/admin/login'
    return <Navigate to={destination} replace/>
  }
  return <Outlet/>
}

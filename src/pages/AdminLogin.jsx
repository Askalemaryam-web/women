import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole } from 'lucide-react'
import SafeHerLogo from '../components/SafeHerLogo.jsx'
import { useApp } from '../context/AppContext.jsx'
import LanguageSelect from '../components/LanguageSelect.jsx'

export default function AdminLogin() {
  const { t, setUser, setNotice } = useApp()
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  async function submit(event) {
    event.preventDefault()
    if (submitting) return
    setError('')
    setSubmitting(true)
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || '').trim().toLowerCase()
    const password = String(formData.get('password') || '')

    try {
      const response = await fetch('/api/auth/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ email, password }),
      })
      if (!response.ok) {
        setError(response.status === 503 ? 'adminAuthUnavailable' : response.status === 401 ? 'adminInvalidCredentials' : 'adminLoginFailed')
        return
      }
      const result = await response.json()
      if (result.user?.role !== 'administrator') {
        setError('adminLoginFailed')
        return
      }
      setUser(result.user)
      setNotice('signedInNotice')
      navigate('/admin/dashboard/overview', { replace: true })
    } catch {
      setError('adminAuthUnavailable')
    } finally {
      setSubmitting(false)
    }
  }

  return <main className="auth-page section-wrap admin-login-page">
    <div className="admin-login-language"><LanguageSelect/></div>
    <Link to="/" className="back-link"><ArrowLeft size={16}/> {t('backToSafeHer')}</Link>
    <div className="auth-layout">
      <div className="auth-aside">
        <span className="section-kicker">{t('administratorSpace')}</span>
        <h1>{t('adminLoginHeading')}</h1>
        <p>{t('adminLoginDescription')}</p>
        <div className="auth-watermark">SAFHER</div>
      </div>
      <form className="auth-form" onSubmit={submit} onInvalidCapture={(event) => {
        const input = event.target
        input.setCustomValidity(input.validity.typeMismatch ? t('invalidEmailFieldError') : t('requiredFieldError'))
      }} onChangeCapture={(event) => event.target.setCustomValidity?.('')}>
        <div className="auth-form-heading">
          <SafeHerLogo compact/>
          <h2>{t('adminSignIn')}</h2>
          <p>{t('adminLoginPrivateNotice')}</p>
        </div>
        <label>{t('email')}<input name="email" type="email" autoComplete="username" required/></label>
        <label>{t('password')}
          <span className="password-field">
            <input name="password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" required/>
            <button type="button" onClick={() => setShowPassword((value) => !value)} aria-label={t('togglePassword')}>
              {showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}
            </button>
          </span>
        </label>
        {error && <p className="form-error" role="alert">{t(error)}</p>}
        <button className="button button-solid auth-submit" type="submit" disabled={submitting}>
          <LockKeyhole size={16}/>{submitting ? t('loading') : t('adminSignIn')}<ArrowRight size={17}/>
        </button>
        <p className="auth-disclaimer">{t('adminLoginPrivateNotice')}</p>
      </form>
    </div>
  </main>
}

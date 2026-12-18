import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff, GraduationCap, ShieldCheck } from 'lucide-react'
import { useApp } from '../context/AppContext.jsx'
import SafeHerLogo from '../components/SafeHerLogo.jsx'

export default function Auth() {
  const { t, setUser, setNotice } = useApp()
  const [mode, setMode] = useState('login')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')
  const [verificationSent, setVerificationSent] = useState(false)
  const [recoveryEmail, setRecoveryEmail] = useState('')
  const navigate = useNavigate()
  useEffect(() => { setError('') }, [mode])
  async function hashDemoPassword(value) {
    const bytes = new TextEncoder().encode(`safeher-demo:${value}`)
    const digest = await crypto.subtle.digest('SHA-256', bytes)
    return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, '0')).join('')
  }

  function changeMode(nextMode) {
    setError('')
    setMessage('')
    setMode(nextMode)
  }

  async function submit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const email = String(formData.get('email') || recoveryEmail).trim().toLowerCase()
    const password = String(formData.get('password') || '')
    const remember = formData.get('remember')
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (mode !== 'reset' && !emailPattern.test(email)) { setError('validEmailError'); return }
    if (mode !== 'forgot' && password.length < 6) { setError('passwordLengthError'); return }

    if (mode === 'forgot') {
      let demoAccounts = []
      try { demoAccounts = JSON.parse(localStorage.getItem('safeher-demo-accounts') || '[]') } catch { demoAccounts = [] }
      if (!demoAccounts.some((account) => account.email === email)) {
        setError('noRecoveryAccountError')
        return
      }
      setRecoveryEmail(email)
      setMessage({ key: 'recoveryStarted', values: { email } })
      setMode('reset')
      return
    }

    if (mode === 'reset') {
      const confirm = String(formData.get('confirmPassword') || '')
      if (password !== confirm) { setError('passwordMismatchError'); return }
      let passwords = {}
      try { passwords = JSON.parse(localStorage.getItem('safeher-demo-password-hashes') || '{}') } catch { passwords = {} }
      const passwordHash = await hashDemoPassword(password)
      if (!passwords[email]) {
        let legacyPasswords = {}
        try { legacyPasswords = JSON.parse(localStorage.getItem('safeher-demo-passwords') || '{}') } catch { legacyPasswords = {} }
        if (legacyPasswords[email]) {
          const legacyHash = await hashDemoPassword(legacyPasswords[email])
          if (legacyHash === passwordHash) {
            passwords[email] = passwordHash
            localStorage.setItem('safeher-demo-password-hashes', JSON.stringify(passwords))
          }
          localStorage.removeItem('safeher-demo-passwords')
        }
      }
      localStorage.setItem('safeher-demo-password-hashes', JSON.stringify({ ...passwords, [recoveryEmail]: passwordHash }))
      localStorage.removeItem('safeher-demo-passwords')
      setMessage('passwordResetSuccess')
      setRecoveryEmail('')
      setMode('login')
      return
    }

    if (mode === 'register') {
      const name = String(formData.get('name') || '').trim()
      const phone = String(formData.get('phone') || '').trim()
      const role = formData.get('role') || 'student'
      const normalizedRole = role === 'student' ? 'user' : role
      const confirm = String(formData.get('confirmPassword') || '')
      if (name.length < 2 || name.length > 80) { setError('fullNameError'); return }
      if (!/^[0-9+\s().-]{7,25}$/.test(phone) || phone.replace(/\D/g, '').length < 7) { setError('phoneError'); return }
      if (!['user', 'mentor'].includes(String(normalizedRole))) { setError('roleError'); return }
      if (password !== confirm) { setError('passwordMismatchError'); return }
      let demoAccounts = []
      try { demoAccounts = JSON.parse(localStorage.getItem('safeher-demo-accounts') || '[]') } catch { demoAccounts = [] }
      if (demoAccounts.some((account) => account.email === email)) { setError('existingAccountError'); return }
      const account = { name, email, phone, role: normalizedRole, verified: false }
      localStorage.setItem('safeher-demo-accounts', JSON.stringify([...demoAccounts, account]))
      let passwords = {}
      try { passwords = JSON.parse(localStorage.getItem('safeher-demo-password-hashes') || '{}') } catch { passwords = {} }
      const passwordHash = await hashDemoPassword(password)
      localStorage.setItem('safeher-demo-password-hashes', JSON.stringify({ ...passwords, [email]: passwordHash }))
      localStorage.removeItem('safeher-demo-passwords')
      setUser(account)
      sessionStorage.setItem('safeher-session', 'demo')
      setVerificationSent(true)
      setNotice('accountCreatedNotice')
      navigate(normalizedRole === 'mentor' ? '/mentor/dashboard/overview' : '/user/dashboard/overview')
      return
    }

    let demoAccounts = []
    try { demoAccounts = JSON.parse(localStorage.getItem('safeher-demo-accounts') || '[]') } catch { demoAccounts = [] }
    const account = demoAccounts.find((item) => item.email === email)
    if (!account) { setError('accountMissingError'); return }
    if (!['user', 'mentor'].includes(account.role)) { setError('incorrectPasswordError'); return }
    let passwords = {}
    try { passwords = JSON.parse(localStorage.getItem('safeher-demo-password-hashes') || '{}') } catch { passwords = {} }
    const passwordHash = await hashDemoPassword(password)
    if (passwords[email] !== passwordHash) { setError('incorrectPasswordError'); return }
    if (remember) localStorage.setItem('safeher-remembered-email', email)
    else localStorage.removeItem('safeher-remembered-email')
    setError('')
    setUser(account)
    sessionStorage.setItem('safeher-session', 'demo')
    setNotice('signedInNotice')
    navigate(account.role === 'mentor' ? '/mentor/dashboard/overview' : '/user/dashboard/overview')
  }
  const rememberedEmail = localStorage.getItem('safeher-remembered-email') || ''
  const title = mode === 'register' ? t('createYourAccount') : mode === 'forgot' ? t('recoverAccount') : mode === 'reset' ? t('resetPassword') : t('welcomeBack')
  return <section className="auth-page section-wrap"><Link to="/" className="back-link"><ArrowLeft size={16}/> {t('backToSafeHer')}</Link><div className="auth-layout"><div className="auth-aside"><span className="section-kicker">{t('together')}</span><h1>{t('signInPageHeading')}<br/><em>{t('signInPageHeadingEmphasis')}</em></h1><p>{t('authIntro')}</p><div className="auth-aside-stats"><span><GraduationCap size={19}/> {t('learnCommunity')}</span><span><ShieldCheck size={19}/> {t('exploreSupport')}</span></div><div className="auth-watermark">SAFHER</div></div><form className="auth-form" onSubmit={submit} onInvalidCapture={(event) => { const input = event.target; const validity = input.validity; input.setCustomValidity(validity.typeMismatch ? t('invalidEmailFieldError') : validity.tooShort ? t('minLengthFieldError') : t('requiredFieldError')) }} onChangeCapture={(event) => event.target.setCustomValidity?.('')}>
    <div className="auth-form-heading"><SafeHerLogo compact/><h2>{title}</h2><p>{mode === 'login' ? t('loginSubtitle') : t('demoOnly')}</p></div>
    {mode !== 'forgot' && mode !== 'reset' && <div className="auth-tabs"><button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => changeMode('register')}>{t('createAccount')}</button><button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => changeMode('login')}>{t('signIn')}</button></div>}
    {mode === 'register' && <label>{t('fullName')}<input name="name" placeholder={t('namePlaceholder')} required/></label>}
    {mode !== 'reset' && <label>{t('email')}<input name="email" type="email" defaultValue={rememberedEmail} placeholder={t('emailPlaceholder')} required/></label>}
    {(mode === 'login' || mode === 'register' || mode === 'reset') && <label>{mode === 'reset' ? t('newDemoPassword') : t('password')}<span className="password-field"><input name="password" type={showPassword ? 'text' : 'password'} placeholder={t('passwordHint')} minLength="6" required/><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label={t('togglePassword')}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>}
    {(mode === 'register' || mode === 'reset') && <label>{mode === 'reset' ? t('confirmNewPassword') : t('confirmPassword')}<input name="confirmPassword" type={showPassword ? 'text' : 'password'} minLength="6" required/></label>}
    {mode === 'register' && <><label>{t('phone')}<input name="phone" type="tel" placeholder="+251 9..." required/></label><label>{t('role')}<select name="role" defaultValue="user"><option value="user">{t('user')}</option><option value="mentor">{t('mentor')}</option></select></label></>}
    {mode === 'login' && <label className="auth-check"><input name="remember" type="checkbox"/> {t('rememberEmail')}</label>}
    {error && <p className="form-error" role="alert">{t(error)}</p>}
    {message && <p className="form-success" role="status">{t(message)}</p>}
    {mode === 'login' && <button type="button" className="auth-link" onClick={() => changeMode('forgot')}>{t('forgotPassword')}</button>}
    {(mode === 'forgot' || mode === 'reset') && <button type="button" className="auth-link" onClick={() => changeMode('login')}>{t('backToSignIn')}</button>}
    {verificationSent && <p className="form-success">{t('verificationPending')}</p>}
    <button className="button button-solid auth-submit" type="submit">{mode === 'register' ? t('createAccount') : mode === 'forgot' ? t('recoveryDemo') : mode === 'reset' ? t('resetDemoPassword') : t('signIn')}<ArrowRight size={17}/></button>
    <p className="auth-disclaimer">{t('authDisclaimer')}</p>
  </form></div></section>
}
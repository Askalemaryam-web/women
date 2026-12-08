import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Eye, EyeOff, GraduationCap, ShieldCheck } from 'lucide-react'
import { roles } from '../data.js'
import { useApp } from '../context/AppContext.jsx'

export default function Auth() {
  const { t, setUser } = useApp()
  const [mode, setMode] = useState('register')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  function submit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name') || 'SafeHer Student'
    const email = formData.get('email')
    const role = formData.get('role') || 'student'
    if (!email || !String(email).includes('@')) { setError('Enter a valid email address to continue.'); return }
    if (String(formData.get('password') || '').length < 6) { setError('Use at least 6 characters for your demo password.'); return }
    setError('')
    setUser({ name, email, role })
    sessionStorage.setItem('safeher-session', 'demo')
    navigate(`/dashboard/${role}`)
  }
  return <section className="auth-page section-wrap"><Link to="/" className="back-link"><ArrowLeft size={16}/> Back to SafeHer</Link><div className="auth-layout"><div className="auth-aside"><span className="section-kicker">TOGETHER, WE RISE</span><h1>Your next chapter<br/>starts <em>with a step.</em></h1><p>A local frontend demo account lets you explore the SafeHer experience. No account data leaves this browser.</p><div className="auth-aside-stats"><span><GraduationCap size={19}/> Learn with a community</span><span><ShieldCheck size={19}/> Explore support safely</span></div><div className="auth-watermark">safeher</div></div><form className="auth-form" onSubmit={submit}><div className="auth-form-heading"><span className="brand-mark"><span>sh</span><i/></span><h2>{mode === 'register' ? t('signInTitle') : 'Welcome back'}</h2><p>{t('signInText')}</p></div><div className="auth-tabs"><button type="button" className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>{t('createAccount')}</button><button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>{t('signIn')}</button></div>{mode === 'register' && <label>{t('fullName')}<input name="name" placeholder="e.g. Hana Mekonnen" required/></label>}<label>{t('email')}<input name="email" type="email" placeholder="you@example.com" required/></label><label>{t('password')}<span className="password-field"><input name="password" type={showPassword ? 'text' : 'password'} placeholder="At least 6 characters" minLength="6" required/><button type="button" onClick={() => setShowPassword(!showPassword)} aria-label="Toggle password visibility">{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label><label>{t('role')}<select name="role" defaultValue="student">{roles.map((role) => <option key={role.id} value={role.id}>{role.label}</option>)}</select></label>{error && <p className="form-error">{error}</p>}<button className="button button-solid auth-submit" type="submit">{mode === 'register' ? t('continue') : t('signIn')}<ArrowRight size={17}/></button><p className="auth-disclaimer">Demo only. Authentication is simulated and is not production security.</p></form></div></section>
}
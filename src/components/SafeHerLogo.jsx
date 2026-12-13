import { Heart, ShieldCheck } from 'lucide-react'

export default function SafeHerLogo({ compact = false, className = '' }) {
  return (
    <span className={`safeher-logo ${compact ? 'safeher-logo-compact' : ''} ${className}`} aria-label="SafeHer Ethiopia">
      <span className="safeher-logo-mark" aria-hidden="true">
        <ShieldCheck size={compact ? 20 : 24} strokeWidth={1.8}/>
        <Heart size={compact ? 8 : 10} fill="currentColor" strokeWidth={0}/>
      </span>
      {!compact && <span className="safeher-logo-name">safeher<span>ETHIOPIA</span></span>}
    </span>
  )
}

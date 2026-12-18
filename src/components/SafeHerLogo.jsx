import { useId } from 'react'

export default function SafeHerLogo({ compact = false, className = '' }) {
  const gradientId = `safher-mark-${useId().replace(/:/g, '')}`
  return (
    <span className={`safher-logo ${compact ? 'safher-logo-compact' : ''} ${className}`} role="img" aria-label="SAFHER — Together We Rise">
      <svg className="safher-logo-symbol" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id={gradientId} x1="8" y1="8" x2="55" y2="58" gradientUnits="userSpaceOnUse">
            <stop stopColor="#32135C"/>
            <stop offset="1" stopColor="#552177"/>
          </linearGradient>
        </defs>
        <path d="M32 4 55 13v17c0 14.5-9.4 24.7-23 30C18.4 54.7 9 44.5 9 30V13L32 4Z" fill={`url(#${gradientId})`}/>
        <path d="M32 10 49 16.7V30c0 10.8-6.5 18.7-17 23.3C21.5 48.7 15 40.8 15 30V16.7L32 10Z" fill="none" stroke="#FFFFFF" strokeOpacity=".32" strokeWidth="1.3"/>
        <circle cx="32" cy="23" r="4.2" fill="#F2B84B"/>
        <circle cx="22.5" cy="28" r="3.1" fill="#FFFFFF"/>
        <circle cx="41.5" cy="28" r="3.1" fill="#FFFFFF"/>
        <path d="M25.5 41c.7-5.8 2.8-8.8 6.5-8.8s5.8 3 6.5 8.8M16.8 40.1c.4-4.1 2.1-6.2 5.2-6.2 1.1 0 2.1.3 2.9 1M47.2 40.1c-.4-4.1-2.1-6.2-5.2-6.2-1.1 0-2.1.3-2.9 1" fill="none" stroke="#FFFFFF" strokeLinecap="round" strokeWidth="2.7"/>
        <path d="M32 14.5v4.2M29.9 16.6h4.2" stroke="#FFF4D6" strokeLinecap="round" strokeWidth="1.4"/>
      </svg>
      {!compact && <span className="safher-logo-copy"><strong>SAFHER</strong><span>TOGETHER WE RISE</span></span>}
    </span>
  )
}

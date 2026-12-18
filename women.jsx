import { useState } from 'react'
import { UsersRound } from 'lucide-react'

export default function SafeHerPhoto({ image, alt, className = '', priority = false, fallbackIcon: Icon = UsersRound }) {
  const [failed, setFailed] = useState(false)
  const src = image?.startsWith('http') ? image : ''
  return (
    <div className={`safeher-photo ${failed ? 'photo-failed' : ''} ${className}`}>
      {failed || !src ? <div className="photo-fallback" aria-hidden="true"><Icon size={34} strokeWidth={1.4} /><span>HER FUTURE, IN FOCUS</span></div> : <img src={src} alt={alt} loading={priority ? 'eager' : 'lazy'} decoding="async" onError={() => setFailed(true)} />}
    </div>
  )
} git
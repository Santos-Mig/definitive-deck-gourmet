import { useState } from 'react'
export default function Img({ src, alt, className = '' }) {
  const [ok, setOk] = useState(true)
  if (!ok) return (
    <div className={`img-fallback ${className}`} role="img" aria-label={alt}>
      <svg viewBox="0 0 64 64" width="44" height="44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <circle cx="32" cy="32" r="20"/><circle cx="32" cy="32" r="12"/>
        <path d="M6 12v14M10 12v14M14 12v14M10 26v26M54 12c-5 5-5 15 0 20v20"/>
      </svg>
      <small>{alt}</small>
    </div>)
  return <img className={className} src={`/images/${src}`} alt={alt} loading="lazy" decoding="async" onError={() => setOk(false)} />
}

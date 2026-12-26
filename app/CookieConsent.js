'use client'
import { useEffect, useState } from 'react'
import { PIXEL_ID, getConsent, setConsent, loadPixel } from './tracking'

export default function CookieConsent() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    if (!PIXEL_ID) return
    const c = getConsent()
    if (c === 'granted') loadPixel()
    else if (!c) setShow(true)
    const reopen = () => setShow(true)
    window.addEventListener('rf-open-cookies', reopen)
    return () => window.removeEventListener('rf-open-cookies', reopen)
  }, [])

  if (!show) return null

  const choose = (v) => { setConsent(v); setShow(false) }

  return (
    <div className="cookies" role="dialog" aria-label="Preferencias de cookies">
      <p>
        Usamos cookies de medición de Meta solo si las aceptas, para saber cómo funcionan nuestros anuncios.{' '}
        <a href="/privacidad#cookies">Más información</a>
      </p>
      <div>
        <button onClick={() => choose('denied')} className="btn btn-small btn-outline">Rechazar</button>
        <button onClick={() => choose('granted')} className="btn btn-small btn-outline">Aceptar</button>
      </div>
    </div>
  )
}

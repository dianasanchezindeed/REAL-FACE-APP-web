'use client'
import { useEffect, useRef, useState } from 'react'

const LINKS = [
  { href: '#para-quien', label: 'Para quién es' },
  { href: '#diferente', label: 'Por qué es diferente' },
  { href: '#compatibilidad', label: 'Compatibilidad' },
  { href: '#como-funciona', label: 'Cómo funciona' },
  { href: '#precio', label: 'Precio' },
  { href: '#seguridad', label: 'Seguridad' },
  { href: '#preguntas', label: 'Preguntas frecuentes' },
]

export default function Menu() {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const btn = useRef(null)

  useEffect(() => {
    if (!open) return
    const outside = (e) => { if (!ref.current.contains(e.target)) setOpen(false) }
    const esc = (e) => { if (e.key === 'Escape') { setOpen(false); btn.current.focus() } }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('keydown', esc)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('keydown', esc)
    }
  }, [open])

  return (
    <div className="menu" ref={ref}>
      <button ref={btn} type="button" aria-label="Menú" aria-expanded={open} aria-controls="menu-panel" onClick={() => setOpen(o => !o)}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="4.5" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="12" cy="19.5" r="2.2"/></svg>
      </button>
      <nav id="menu-panel" aria-label="Secciones" hidden={!open}>
        {LINKS.map(l => <a key={l.href} href={l.href} onClick={() => setOpen(false)}>{l.label}</a>)}
      </nav>
    </div>
  )
}

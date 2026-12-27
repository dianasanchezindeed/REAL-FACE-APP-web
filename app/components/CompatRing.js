'use client'
import { useEffect, useRef, useState } from 'react'

const TARGET = 87
const DURATION = 2200
const R = 104
const LENGTH = 2 * Math.PI * R

// El porcentaje se carga de 0 a 87 cuando el círculo entra en pantalla.
export default function CompatRing() {
  const ref = useRef(null)
  const [value, setValue] = useState(0)

  useEffect(() => {
    let frame
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setValue(TARGET); return }
      let start
      const tick = (now) => {
        start ??= now
        const t = Math.min((now - start) / DURATION, 1)
        setValue(TARGET * (1 - Math.pow(1 - t, 3)))
        if (t < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
    }, { threshold: 0.5 })
    io.observe(ref.current)
    return () => { io.disconnect(); cancelAnimationFrame(frame) }
  }, [])

  return (
    <div ref={ref} className="compat" role="img" aria-label={`${TARGET} % de compatibilidad`}>
      <svg viewBox="0 0 220 220" aria-hidden="true">
        <circle cx="110" cy="110" r={R} className="ring-track"/>
        <circle cx="110" cy="110" r={R} className="ring-fill" strokeDasharray={LENGTH} strokeDashoffset={LENGTH * (1 - value / 100)}/>
      </svg>
      <div aria-hidden="true"><strong>{Math.round(value)}%</strong><span>compatibilidad</span></div>
    </div>
  )
}

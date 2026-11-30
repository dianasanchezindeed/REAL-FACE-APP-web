'use client'
import { useEffect, useRef, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { track, detectSource } from './tracking'

const LOGO_MARK = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAFQAAABACAMAAACz8qB+AAAASFBMVEX/1bX/6az/0rP/y6r/38T/f3//u7T//3//483/4cf/5Mv/rnn/AAD//wD/fz8AAAD/1bf/y6n/4sn/3cL//v7/0rP/yqf/qqqd8RwwAAAAGHRSTlOkEFnkmAILAhpa2BABAQgA69T49ALYkQMNT2smAAADwElEQVR42q2Yi5ajIAyGCYqobTcIQd//TTcBvM121LOanjrH2n4TQi6/Kq3UyJaPX0xDi4jAb4P83e9W705q1QaXrRp+M6UnJMK3AeWGYfu9is1VbrHgA797hbWLMcr7V2hVKY1I/EL171X59UrNUGrz6XBAHQZXt8juGhp/LsjtTKChV4AqncZD6OAicGDNB374GndIJgaBWmr7Qj1gSoCA1z8hrJ/t3AyrcUwJuxDPPOWr1cCeoixs/mgbT1m3gL3PUKJ+u4Zqa5tVSgQmIgMxX9ov22+MoWixU7+lqRoqF0vkotO8fIu6XCpJKTb/zdYxVFLlNwPQg1t3A3JinZlAOQKwtWkxK9yxWqCyA0jyhfRF+m6gjv/n27wQ9Ro9QIsXPT00M5VMFhtTF7gPRWObJXFiczmmJ/bKAQiSjfAU9E0QS8l4/RSUOXUpa6+weQzalbL26jFPJ2x9gdaPQv3TUMAuQf2T0IY66T7PQiesfchY/dTu83CQ7itcTv7pGWgzO+p9fD20fJ54sk0J+lRDAXxFX6ihkdWnpmmtNcUoHT6XoTRN+FJ+hqpL7fRfqG2IX8nYH/F0SGMtpekLpzfCNzU1qk2rOfEUtEqjN7s6phHV+bAfvVlUjWte/IDyrOTZWMYjOxBDrs+y9Vagis8LcysVfodO2PXbEe78XPTMbJKY0C6snsYrUGmdnmPowgqT8gwpRSc01O7U00bXHEClIYnM9JtlJ25isqP1jjnEK56KWJrLJyujHIbxj/ym3e3SXn4dQS2BW9wrh6AaUeeJuYFuc2CojqDSkvo1knLgHcLpk+pVQuJGXawTm0/gKE95L/rUkIIrMQhATZlUaajq/6r9LKn0EgKVKh46n8WtzkKqmeuODwAvewydl1GXHhqc6BKCusRTn7Wqr56SNdY2FkrFBze86EMS0RvQTR34HFyZIlyg/jbU2DbmJOBbIzBGpsptKDunZ2hSJlNRqregH/vqizIJoszlJkJuKG5Bk2sh5aYo8ym1qNvQtDcF6jpG0UdVt6HsnC9M14Pl8QL3oZj0ft7zIKx0rs8EhToTJ7B2OuCiYFFd3YXK3izTQ5ob7919KFnoC3SoePkf08bbUGl4boYqsuL6A1Bq1Dw30xa9qcX3XS3FabQOYzAXRN8V1SdpVEZc3iN6AErUrs9CLt3xXhG90/KIQ2bmQ1CRJctTH31Bn1+8kdDz0xSn6CEoGVLLExp9rtAvQSXjq/LMqIrt2zwC5bCqVFPSo9VpVC9COaoix2Lfxz6ePkj4C/n8NGn/yFCkAAAAAElFTkSuQmCC'

const supabase = createClient(
  'https://jgfacgvwhipnafbzcjem.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpnZmFjZ3Z3aGlwbmFmYnpjamVtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwMjYwNDQsImV4cCI6MjA4NzYwMjA0NH0.qQB8nZ_YXf0pCnHDglFxfeUe5riDHqRVZxLJxOBznc4'
)

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale')
    const io = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach(el => io.observe(el))
    return () => io.disconnect()
  }, [])
}

const CITIES = ['Madrid', 'Barcelona', 'Sevilla', 'Otra ciudad']
const PHONES = [
  { value: 'ios', label: 'iPhone' },
  { value: 'android', label: 'Android' },
]
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const NAME_MAX = 20
const EMAIL_MAX = 60
const CITY_MAX = 40

const labelStyle = { display: 'block', fontSize: 15, color: 'rgba(240,236,234,0.8)', marginBottom: 8, textAlign: 'left' }

function WaitlistForm() {
  const [form, setForm] = useState({ name: '', age: '', city: '', cityOther: '', email: '', phone_os: '', privacy: false, marketing: false })
  const [errors, setErrors] = useState({})
  const [done, setDone] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const viewed = useRef(false)
  const ref = useRef()

  // Medición: visualización del formulario (una vez, sin datos personales)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !viewed.current) {
        viewed.current = true
        track('ViewContent', { content_name: 'formulario_registro' })
      }
    }, { threshold: 0.4 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: undefined })) }

  const validate = () => {
    const e = {}
    const name = form.name.trim()
    const age = Number(form.age)
    if (name.length < 2 || name.length > NAME_MAX) e.name = 'Escribe tu nombre.'
    if (!form.age || !Number.isInteger(age)) e.age = 'Escribe tu edad.'
    else if (age < 18) e.age = 'REALFACE es solo para mayores de 18 años.'
    else if (age > 99) e.age = 'Revisa tu edad.'
    if (!CITIES.includes(form.city)) e.city = 'Elige tu ciudad.'
    else if (form.city === 'Otra ciudad' && form.cityOther.trim().length < 2) e.cityOther = 'Escribe tu ciudad.'
    const email = form.email.trim()
    if (email.length > EMAIL_MAX || !EMAIL_RE.test(email)) e.email = 'Escribe un correo válido.'
    if (!PHONES.some(p => p.value === form.phone_os)) e.phone_os = 'Elige una opción.'
    if (!form.privacy) e.privacy = 'Debes aceptar la política de privacidad.'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (loading) return
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length) return
    setLoading(true)
    setError('')
    const origin = detectSource()
    const { error } = await supabase.rpc('register_web_lead', {
      p_name: form.name.trim(),
      p_age: Number(form.age),
      p_city: form.city,
      p_city_other: form.city === 'Otra ciudad' ? form.cityOther.trim() : null,
      p_email: form.email.trim().toLowerCase(),
      p_phone_os: form.phone_os,
      p_privacy_accepted: form.privacy,
      p_marketing_consent: form.marketing,
      p_source: origin.source,
      p_utm_source: origin.utm_source,
      p_utm_medium: origin.utm_medium,
      p_utm_campaign: origin.utm_campaign,
    })
    setLoading(false)
    if (error) {
      setError('Algo falló. Inténtalo de nuevo.')
      return
    }
    track('Lead')
    setDone(true)
  }

  if (done) return (
    <div className="glass rounded-2xl" style={{ padding: '32px 28px', width: '100%', maxWidth: 520,
      border: '1px solid rgba(232,84,122,0.3)', textAlign: 'center' }}>
      <div className="gradient-text" style={{ fontSize: 28, marginBottom: 12 }}>✦</div>
      <p className="gradient-text font-display" style={{ fontSize: '1.9rem', fontStyle: 'italic', marginBottom: 10 }}>
        ¡Gracias por tu interés en REALFACE!
      </p>
      <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
        Ya tenemos tus datos. Te avisaremos cuando puedas empezar a utilizar REALFACE.
      </p>
    </div>
  )

  const errStyle = { fontSize: 13, color: '#e8547a', marginTop: 6, textAlign: 'left' }
  const inputCls = 'input-field rounded-2xl w-full px-5 py-4 text-lg'

  return (
    <form ref={ref} onSubmit={submit} noValidate className="glass rounded-2xl"
      style={{ width: '100%', maxWidth: 520, padding: 'clamp(20px, 4vw, 32px)', display: 'flex', flexDirection: 'column', gap: 18 }}>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: 12 }}>
        <div>
          <label htmlFor="rf-name" style={labelStyle}>Nombre</label>
          <input id="rf-name" type="text" autoComplete="given-name" maxLength={NAME_MAX} value={form.name}
            onChange={e => set('name', e.target.value)} placeholder="Tu nombre" className={inputCls}/>
          {errors.name && <p style={errStyle}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor="rf-age" style={labelStyle}>Edad</label>
          <input id="rf-age" type="text" inputMode="numeric" pattern="[0-9]*" maxLength={2} value={form.age}
            onChange={e => set('age', e.target.value.replace(/\D/g, '').slice(0, 2))} placeholder="18+" className={inputCls}/>
          {errors.age && <p style={errStyle}>{errors.age}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="rf-city" style={labelStyle}>Ciudad</label>
        <select id="rf-city" value={form.city} onChange={e => set('city', e.target.value)} className={inputCls}
          style={{ appearance: 'none', color: form.city ? 'var(--text-primary)' : 'rgba(240,236,234,0.3)', cursor: 'pointer' }}>
          <option value="" disabled style={{ color: '#1a0a10' }}>Elige tu ciudad</option>
          {CITIES.map(c => <option key={c} value={c} style={{ color: '#1a0a10' }}>{c}</option>)}
        </select>
        {errors.city && <p style={errStyle}>{errors.city}</p>}
        {form.city === 'Otra ciudad' && (
          <div style={{ marginTop: 12 }}>
            <label htmlFor="rf-city-other" style={labelStyle}>¿En qué ciudad vives?</label>
            <input id="rf-city-other" type="text" autoComplete="address-level2" maxLength={CITY_MAX} value={form.cityOther}
              onChange={e => set('cityOther', e.target.value)} placeholder="Tu ciudad" className={inputCls}/>
            {errors.cityOther && <p style={errStyle}>{errors.cityOther}</p>}
          </div>
        )}
      </div>

      <div>
        <label htmlFor="rf-email" style={labelStyle}>Correo electrónico</label>
        <input id="rf-email" type="email" autoComplete="email" maxLength={EMAIL_MAX} value={form.email}
          onChange={e => set('email', e.target.value)} placeholder="tu@email.com" className={inputCls}/>
        {errors.email && <p style={errStyle}>{errors.email}</p>}
      </div>

      <fieldset style={{ border: 'none', padding: 0, margin: 0 }}>
        <legend style={labelStyle}>¿Qué móvil utilizas?</legend>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
          {PHONES.map(p => {
            const active = form.phone_os === p.value
            return (
              <button type="button" key={p.value} onClick={() => set('phone_os', p.value)} aria-pressed={active}
                className="rounded-2xl" style={{
                  padding: '14px 8px', fontSize: 16, cursor: 'pointer', fontFamily: 'var(--font-body)',
                  color: 'var(--text-primary)',
                  background: active ? 'rgba(232,84,122,0.15)' : 'rgba(255,255,255,0.04)',
                  border: active ? '1px solid rgba(232,84,122,0.6)' : '1px solid rgba(255,255,255,0.1)',
                  transition: 'all 0.3s ease',
                }}>{p.label}</button>
            )
          })}
        </div>
        {errors.phone_os && <p style={errStyle}>{errors.phone_os}</p>}
      </fieldset>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, textAlign: 'left' }}>
        <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 15, color: 'rgba(240,236,234,0.8)', lineHeight: 1.5, cursor: 'pointer' }}>
          <input type="checkbox" checked={form.privacy} onChange={e => set('privacy', e.target.checked)}
            style={{ marginTop: 3, accentColor: '#e8547a', width: 16, height: 16, flexShrink: 0 }}/>
          <span>He leído y acepto la <a href="/privacidad" target="_blank" rel="noopener" style={{ color: '#f8c8d4', textDecoration: 'underline' }}>política de privacidad</a>.</span>
        </label>
        {errors.privacy && <p style={{ ...errStyle, marginTop: -4 }}>{errors.privacy}</p>}
        <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', fontSize: 14, color: 'var(--text-muted)', lineHeight: 1.5, cursor: 'pointer' }}>
          <input type="checkbox" checked={form.marketing} onChange={e => set('marketing', e.target.checked)}
            style={{ marginTop: 3, accentColor: '#e8547a', width: 16, height: 16, flexShrink: 0 }}/>
          <span>Opcional: quiero recibir también novedades y promociones de REALFACE.</span>
        </label>
      </div>

      <button type="submit" disabled={loading} className="rounded-2xl" style={{
        padding: '16px 32px', fontSize: '1.1rem', fontFamily: 'var(--font-body)', fontWeight: 600,
        background: 'linear-gradient(135deg, #ffffff, #f0d4db)', color: '#1a0a10',
        border: 'none', cursor: loading ? 'wait' : 'pointer', opacity: loading ? 0.7 : 1,
        transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        {loading ? 'Enviando…' : 'Unirme'}
      </button>
      {error && <p style={{ ...errStyle, textAlign: 'center' }}>{error}</p>}
    </form>
  )
}

function CompatCircle() {
  const [visible, setVisible] = useState(false)
  const ref = useRef()

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true) }, { threshold: 0.3 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="relative flex items-center justify-center" style={{ width: 200, height: 200 }}>
      <svg width="200" height="200" style={{ position: 'absolute', transform: 'rotate(-90deg)' }}>
        <circle cx="100" cy="100" r="70" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="6"/>
        {visible && (
          <circle cx="100" cy="100" r="70" fill="none"
            stroke="url(#compatGrad)" strokeWidth="6"
            strokeLinecap="round"
            className="compat-ring"
          />
        )}
        <defs>
          <linearGradient id="compatGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#e8547a"/>
            <stop offset="100%" stopColor="#9b5de5"/>
          </linearGradient>
        </defs>
      </svg>
      <div style={{ textAlign: 'center', zIndex: 2 }}>
        <div className="gradient-text font-display" style={{ fontSize: '3rem', lineHeight: 1, fontWeight: 300 }}>
          {visible ? '87%' : '0%'}
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4 }}>compatibilidad</div>
      </div>
    </div>
  )
}

function JoinButton({ onClick, large = false }) {
  return (
    <button onClick={onClick} style={{
      padding: large ? '18px 56px' : '16px 48px', borderRadius: 50,
      fontSize: large ? '1.05rem' : '1rem', fontFamily: 'var(--font-body)', fontWeight: 600,
      cursor: 'pointer', border: 'none',
      background: 'linear-gradient(135deg, #ffffff, #f0d4db)',
      color: '#1a0a10', letterSpacing: 0.5,
      transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
    }}
    onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 50px rgba(255,255,255,0.2)' }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
    >
      Únete a la lista de espera
    </button>
  )
}

export default function Home() {
  useReveal()

  const scrollToWaitlist = () => {
    document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <main style={{ background: 'var(--bg)' }}>

      {/* NAV */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        padding: '0 24px', height: 64,
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'rgba(4,3,10,0.6)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <img src={LOGO_MARK} alt="RealFace" width={37} height={28} style={{ height: 28, width: 'auto', display: 'block' }}/>
          <span style={{ fontSize: 13, fontWeight: 400, letterSpacing: '0.32em', color: '#e5c0a6', lineHeight: 1 }}>REALFACE</span>
        </div>
        <button onClick={scrollToWaitlist} className="btn-primary" style={{
          padding: '8px 20px', borderRadius: 50,
          fontSize: 13, fontFamily: 'var(--font-body)', fontWeight: 400,
          cursor: 'pointer', border: 'none', color: 'white'
        }}>
          <span>Únete ahora</span>
        </button>
      </nav>

      {/* HERO */}
      <section className="animated-gradient" style={{
        minHeight: '100vh', paddingTop: 64,
        display: 'flex', alignItems: 'center',
        position: 'relative', overflow: 'hidden',
      }}>
        <div className="orb" style={{ width: 600, height: 600, top: -100, left: -200, background: 'radial-gradient(circle, rgba(155,93,229,0.15) 0%, transparent 70%)' }}/>
        <div className="orb" style={{ width: 500, height: 500, bottom: -150, right: -100, background: 'radial-gradient(circle, rgba(232,84,122,0.12) 0%, transparent 70%)' }}/>

        <div style={{ maxWidth: 900, margin: '0 auto', padding: '80px 24px 100px', width: '100%',
          textAlign: 'center', position: 'relative', zIndex: 2 }}>

          <div className="reveal" style={{ display: 'inline-flex', alignItems: 'center', gap: 8,
            padding: '6px 16px', borderRadius: 50, marginBottom: 32,
            background: 'rgba(232,84,122,0.1)', border: '1px solid rgba(232,84,122,0.25)' }}>
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#e8547a', boxShadow: '0 0 8px #e8547a' }}/>
            <span style={{ fontSize: 14, color: '#f8c8d4', letterSpacing: 1.5, textTransform: 'uppercase' }}>
              Ciudades de lanzamiento · Madrid, Barcelona, Sevilla
            </span>
          </div>

          <div className="reveal delay-100 font-display text-glow" style={{
            fontSize: 'clamp(6rem, 22vw, 16rem)',
            fontWeight: 300, lineHeight: 0.9, letterSpacing: '-2px',
            background: 'linear-gradient(135deg, #f0ecea 20%, #f8c8d4 50%, #e8547a 80%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            marginBottom: 24,
          }}>
            RealFace
          </div>

        <h1 className="reveal delay-200 font-display" style={{
  fontSize: 'clamp(1.9rem, 4.2vw, 3rem)',
  fontWeight: 300, lineHeight: 1.3,
  color: '#ffffff',
  marginBottom: 24, fontStyle: 'italic',
}}>
  <span className="hero-line" style={{ display: 'block' }}>La app para personas que</span>
  <span className="hero-line" style={{ display: 'block' }}>buscan una{' '}
  <span style={{
    background: 'linear-gradient(135deg, #f8c8d4, #e8547a 40%, #9b5de5)',
    WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text'
  }}>relación seria.</span></span>
</h1>

          <div className="reveal delay-300" style={{ maxWidth: 720, margin: '0 auto 52px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
            <p style={{ fontSize: 'clamp(1.2rem, 2.4vw, 1.45rem)', color: 'rgba(240,236,234,0.85)', lineHeight: 1.6 }}>
              Conoce personas compatibles contigo según tu personalidad, tus valores, tus intereses y lo que buscas en una pareja.
            </p>
            <p className="font-display gradient-text" style={{ fontSize: 'clamp(1.6rem, 3.4vw, 2.2rem)', fontStyle: 'italic', fontWeight: 400, lineHeight: 1.3 }}>
              Te explicamos por qué podéis encajar.
            </p>
            <p style={{ fontSize: 'clamp(0.85rem, 1.6vw, 0.95rem)', letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(180,130,255,0.85)', lineHeight: 1.6 }}>
              Sin chats ni conversaciones interminables
            </p>
          </div>

          <div className="reveal delay-400" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            <button onClick={scrollToWaitlist} style={{
              padding: '16px 48px', borderRadius: 50,
              fontSize: '1rem', fontFamily: 'var(--font-body)', fontWeight: 600,
              cursor: 'pointer', border: 'none',
              background: 'linear-gradient(135deg, #ffffff, #f0d4db)',
              color: '#1a0a10', letterSpacing: 0.5,
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 50px rgba(255,255,255,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              Únete a la lista de espera
            </button>
            <span style={{ fontSize: 18, color: 'var(--text-muted)' }}>
              Más de 1200 personas esperando
            </span>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <div style={{ overflow: 'hidden', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '16px 0', background: 'rgba(232,84,122,0.04)' }}>
        <div className="marquee-inner" style={{ display: 'flex', gap: 64, whiteSpace: 'nowrap', width: 'max-content' }}>
          {[...Array(2)].map((_, idx) => (
            <div key={idx} style={{ display: 'flex', gap: 64 }}>
              {['Menos swipe, más conexión', 'Personas que encajan contigo', 'Planes reales, no chats eternos',
                'IA que te conoce de verdad', 'No más conexiones vacías', 'Tu próxima pareja te espera'].map((t, i) => (
                <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 15,
                  color: 'var(--text-muted)', letterSpacing: 1 }}>
                  <span className="gradient-text" style={{ fontSize: 10 }}>✦</span>
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 87% */}
      <section style={{ padding: 'clamp(80px,12vw,140px) 24px',
        background: 'linear-gradient(160deg, rgba(155,93,229,0.05) 0%, rgba(232,84,122,0.05) 100%)',
        borderTop: '1px solid rgba(255,255,255,0.04)', position: 'relative', overflow: 'hidden' }}>
        <div className="orb" style={{ width: 700, height: 700, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(155,93,229,0.1) 0%, transparent 60%)' }}/>
        <div style={{ maxWidth: 1100, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 80 }}>
            <div className="reveal" style={{ fontSize: 16, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(180,130,255,0.85)', marginBottom: 20 }}>Compatibilidad real</div>
            <h2 className="reveal delay-100 font-display" style={{ fontSize: 'clamp(2.6rem, 7vw, 5rem)', fontWeight: 300, lineHeight: 1.15, fontStyle: 'italic' }}>
              Solo personas que<br/><span className="gradient-text">realmente encajan contigo.</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 48, alignItems: 'center' }}>
            <div className="reveal-left" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 32 }}>
              <CompatCircle />
              <div className="glass" style={{ padding: '24px 28px', borderRadius: 20, width: '100%', maxWidth: 340, border: '1px solid rgba(232,84,122,0.15)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg, rgba(232,84,122,0.4), rgba(155,93,229,0.4))', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>◈</div>
                    <div><div style={{ fontSize: 15, fontWeight: 500 }}>Sofía & Tú</div><div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Análisis IA</div></div>
                  </div>
                  <div className="gradient-text" style={{ fontSize: '1.5rem', fontWeight: 300, fontFamily: 'var(--font-display)' }}>87%</div>
                </div>
                {[
                  { label: 'Ambos buscáis una relación seria', color: '#e8547a' },
                  { label: 'Ambos sois sociables', color: '#9b5de5' },
                  { label: 'Compartís un estilo de vida activo', color: '#4cc9f0' },
                  { label: 'Ambos queréis tener hijos', color: '#e8547a' },
                  { label: 'Os gusta hacer senderismo', color: '#9b5de5' },
                  { label: 'Os gusta viajar y hacer deporte', color: '#4cc9f0' },
                  { label: 'Os encanta la lectura', color: '#e8547a' },
                  { label: 'Queréis quedaros a vivir en la misma ciudad', color: '#9b5de5' },
                  { label: 'Os interesa hablar de psicología, historia, filosofía y arte', color: '#4cc9f0' },
                  { label: 'Ninguno de los dos fumáis ni bebéis', color: '#e8547a' },
                ].map((item, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
                    <span style={{ color: item.color, fontSize: 14, lineHeight: 1.45, textShadow: `0 0 8px ${item.color}60` }}>✓</span>
                    <span style={{ fontSize: 14, color: 'rgba(240,236,234,0.8)', lineHeight: 1.45 }}>{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="reveal-right" style={{ display: 'flex', flexDirection: 'column', gap: 32 }}>
              {[
                { icon: "01", title: "Primero, te conocemos.", body: "Responde preguntas sobre tu personalidad, valores, intereses y lo que buscas en una relación." },
                { icon: "02", title: "Te mostramos personas compatibles.", body: "De 3 en 3, con sus fotos, vuestro porcentaje de compatibilidad y lo que tenéis en común." },
                { icon: "03", title: "Si os interesáis los dos, es un match.", body: "Propón una cita: elige plan, día y hora." },
                { icon: "04", title: "Reservad vuestra plaza.", body: "Cuando los dos reserváis vuestra plaza, la cita queda confirmada y os conocéis en persona." },
              ].map((item, i) => (
                <div key={i} style={{ display: 'flex', gap: 20 }}>
                  <div style={{ width: 44, height: 44, borderRadius: 12, flexShrink: 0, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="gradient-text" style={{ fontSize: 18 }}>{item.icon}</span>
                  </div>
                  <div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 500, marginBottom: 6 }}>{item.title}</h4>
                    <p style={{ fontSize: '1.08rem', color: 'var(--text-muted)', lineHeight: 1.65 }}>{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>


      {/* DENTRO DE LA APP */}
      <section style={{ padding: 'clamp(70px,10vw,120px) 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="orb" style={{ width: 700, height: 700, top: '40%', left: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(232,84,122,0.09) 0%, transparent 60%)' }}/>
        <div style={{ maxWidth: 1200, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="reveal" style={{ fontSize: 16, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(232,84,122,0.8)', marginBottom: 20 }}>Dentro de la app</div>
            <h2 className="reveal delay-100 font-display" style={{ fontSize: 'clamp(2.6rem, 7vw, 5rem)', fontWeight: 300, lineHeight: 1.15, fontStyle: 'italic' }}>
              Del perfil<br/><span className="gradient-text">a la cita real.</span>
            </h2>
          </div>
          <div className="app-showcase">
            {[
              { img: '/app/1-perfiles.webp', n: '01', title: '3 perfiles para ti', text: 'Con sus fotos y vuestro porcentaje de compatibilidad.' },
              { img: '/app/2-perfil.webp', n: '02', title: 'Lo que tenéis en común', text: 'Descubre por qué encajáis antes de decidir.' },
              { img: '/app/3-match.webp', n: '03', title: 'Es un match', text: 'Sin chat: el siguiente paso es veros en persona.' },
              { img: '/app/4-plan.webp', n: '04', title: 'Elige el plan', text: 'Cafetería, bar de tapas, restaurante o bar de copas.' },
              { img: '/app/5-hora.webp', n: '05', title: 'Día y hora', text: 'Reserváis vuestra plaza y la cita queda confirmada.' },
            ].map((s, i) => (
              <div key={i} className={`app-shot reveal delay-${i * 100}`}>
                <img src={s.img} alt={s.title} loading="lazy" width={440} height={880}/>
                <div style={{ marginTop: 24, textAlign: 'center' }}>
                  <span className="gradient-text" style={{ fontSize: 15 }}>{s.n}</span>
                  <h4 style={{ fontSize: '1.15rem', fontWeight: 500, margin: '6px 0' }}>{s.title}</h4>
                  <p style={{ fontSize: '0.98rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>{s.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROPS */}
      <section style={{ padding: 'clamp(60px,10vw,100px) 24px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ maxWidth: 900, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 16 }}>
            {['Menos swipe, más conexión', 'Personas que encajan contigo', 'Planes reales, no chats eternos'].map((prop, i) => (
              <div key={i} className={`reveal delay-${i * 150} glass`} style={{ padding: '14px 28px', borderRadius: 50, border: '1px solid rgba(255,255,255,0.08)' }}>
                <span className="font-display" style={{ fontSize: 'clamp(1.2rem, 3vw, 1.6rem)', fontWeight: 300, fontStyle: 'italic' }}>{prop}</span>
              </div>
            ))}
          </div>
          <div className="reveal delay-300" style={{ marginTop: 48 }}>
            <JoinButton onClick={scrollToWaitlist} />
          </div>
        </div>
      </section>

      {/* PROBLEMA */}
      <section style={{ padding: 'clamp(80px,12vw,140px) 24px', background: 'rgba(255,255,255,0.01)', position: 'relative' }}>
        <div className="orb" style={{ width: 500, height: 500, bottom: '-10%', left: '-10%', background: 'radial-gradient(circle, rgba(232,84,122,0.08) 0%, transparent 70%)' }}/>
        <div style={{ maxWidth: 900, margin: '0 auto', position: 'relative', zIndex: 2 }}>
          <div style={{ textAlign: 'center', marginBottom: 64 }}>
            <div className="reveal" style={{ fontSize: 18, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(232,84,122,0.7)', marginBottom: 20 }}>El problema</div>
            <h2 className="reveal delay-100 font-display" style={{ fontSize: 'clamp(3.2rem, 9vw, 7.5rem)', fontWeight: 300, lineHeight: 1.05, fontStyle: 'italic' }}>
              Las apps actuales<br/>
              <span style={{ color: 'rgba(240,236,234,0.35)', textDecoration: 'line-through' }}>no funcionan.</span>
            </h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 16 }}>
            {[
              { icon: '∞', title: 'Swipe infinito', desc: 'Horas mirando fotos de personas que nunca conocerás.', color: 'rgba(232,84,122,0.2)' },
              { icon: '◌', title: 'Conversaciones vacías', desc: '"Hola" → silencio. Una y otra vez. Sin fin.', color: 'rgba(155,93,229,0.2)' },
              { icon: '⊘', title: 'Falta de contexto social', desc: 'Conoces a alguien sin ver quién es realmente en su vida real.', color: 'rgba(76,201,240,0.15)' },
            ].map((item, i) => (
              <div key={i} className={`reveal delay-${i * 150 + 100} glass`}
                style={{ padding: '32px 28px', borderRadius: 20, border: '1px solid rgba(255,255,255,0.06)', textAlign: 'center' }}>
                <div style={{ width: 56, height: 56, borderRadius: '50%', background: item.color,
                  border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', fontSize: 24, margin: '0 auto 20px', color: 'rgba(240,236,234,0.5)' }}>{item.icon}</div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 400, marginBottom: 10, color: 'rgba(240,236,234,0.5)',
                  textDecoration: 'line-through', textDecorationColor: 'rgba(232,84,122,0.4)' }}>{item.title}</h3>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="reveal" style={{ textAlign: 'center', marginTop: 64, position: 'relative', zIndex: 2 }}>
          <JoinButton onClick={scrollToWaitlist} />
        </div>
      </section>

  {/* SOLUCIÓN */}
<section style={{ padding: 'clamp(80px,12vw,140px) 24px', position: 'relative', overflow: 'hidden' }}>
  <div
    className="orb"
    style={{
      width: 600,
      height: 600,
      top: '10%',
      right: '-15%',
      background: 'radial-gradient(circle, rgba(232,84,122,0.14) 0%, transparent 70%)'
    }}
  />

  <div style={{ maxWidth: 1000, margin: '0 auto', position: 'relative', zIndex: 2 }}>
    
    <div style={{ textAlign: 'center', marginBottom: 70 }}>
      <div
        className="reveal"
        style={{
          fontSize: 14,
          letterSpacing: 3,
          textTransform: 'uppercase',
          color: 'rgba(232,84,122,0.75)',
          marginBottom: 20
        }}
      >
        La solución
      </div>

      <h2 className="reveal delay-100 font-display gradient-text-cool" style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', fontWeight: 300, lineHeight: 1.1, fontStyle: 'italic' }}>
        RealFace es diferente.
      </h2>

      <p className="reveal delay-200" style={{ fontSize: '1.3rem', color: 'var(--text-muted)', marginTop: 16, fontStyle: 'italic', letterSpacing: 0.5 }}>
        This feels different.
      </p>

    </div>

    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 1 }}>
      {[
        {
          icon: '⏱',
          label: 'No pierdes el tiempo',
          sub: 'Ves directamente personas que encajan contigo, sin swipe infinito.'
        },
        {
          icon: '✦',
          label: 'Sabes por qué encajáis',
          sub: 'Además de ver sus fotos, te explicamos por qué podéis encajar con cada persona.'
        },
        {
          icon: '◈',
          label: 'Perfiles verificados',
          sub: 'Cada perfil se verifica con un selfie que revisa nuestro equipo.'
        },
        {
          icon: '✖',
          label: 'Sistema anti-ghosting',
          sub: 'Máximo 5 matches activos a la vez, para que te centres en quien de verdad te interesa.'
        },
        {
          icon: '◌',
          label: 'Sin chat ni conversaciones interminables',
          sub: 'Nada de mensajes que no llevan a ninguna parte. Si ambos os dais match, podéis reservar una cita.'
        },
        {
          icon: '◉',
          label: 'Os conocéis en persona',
          sub: 'Te proponemos personas compatibles y, si hay match mutuo, os conocéis en una cita presencial.'
        }
      ].map((item, i) => (
        <div
          key={i}
          className={`reveal delay-${i * 100 + 200}`}
          style={{
            padding: '36px 28px',
            borderRight: i % 3 !== 2 ? '1px solid rgba(255,255,255,0.05)' : 'none',
            borderBottom: '1px solid rgba(255,255,255,0.05)'
          }}
        >
          <div className="gradient-text" style={{ fontSize: 28, marginBottom: 16 }}>
            {item.icon}
          </div>

          <h3 style={{ fontSize: '1.55rem', fontWeight: 500, marginBottom: 10 }}>
            {item.label}
          </h3>

          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', lineHeight: 1.6 }}>
            {item.sub}
          </p>
        </div>
      ))}
    </div>

    <div className="reveal glass" style={{ maxWidth: 620, margin: '40px auto 0', padding: '14px 20px', borderRadius: 16, border: '1px solid rgba(76,201,240,0.2)', display: 'flex', gap: 14, alignItems: 'flex-start' }}>
      <div className="gradient-text-cool" style={{ fontSize: 18, lineHeight: 1.2 }}>⛨</div>
      <div>
        <div style={{ fontSize: 12, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(76,201,240,0.85)', marginBottom: 4 }}>Seguridad</div>
        <p style={{ fontSize: '0.98rem', color: 'var(--text-muted)', lineHeight: 1.55 }}>
          Verificamos manualmente todos los perfiles para asegurarnos de que son personas reales. Sin verificarte, no puedes reservar ni ir a ninguna cita. Además, puedes reportar y bloquear cualquier perfil.
        </p>
      </div>
    </div>

  </div>
</section>

      {/* WAITLIST */}
      <section id="waitlist" style={{
        padding: 'clamp(80px,12vw,140px) 24px',
        background: 'linear-gradient(160deg, rgba(155,93,229,0.06) 0%, rgba(232,84,122,0.08) 100%)',
        borderTop: '1px solid rgba(255,255,255,0.05)', position: 'relative', overflow: 'hidden'
      }}>
        <div className="orb" style={{ width: 700, height: 700, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(155,93,229,0.15) 0%, transparent 60%)' }}/>
        <div style={{ maxWidth: 640, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <div className="reveal" style={{ fontSize: 14, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(232,84,122,0.7)', marginBottom: 24 }}>Lista de espera</div>
          <h2 className="reveal delay-100 font-display" style={{ fontSize: 'clamp(2.5rem, 7vw, 5rem)', fontWeight: 300, lineHeight: 1.1, fontStyle: 'italic', marginBottom: 16 }}>
            ¡Únete a <span className="gradient-text">REALFACE!</span>
          </h2>
          <p className="reveal delay-200" style={{ fontSize: '1.3rem', color: 'var(--text-muted)', marginBottom: 48, lineHeight: 1.7 }}>
            Déjanos tus datos y te avisaremos cuando puedas empezar a conocer personas compatibles contigo.
          </p>
          <div className="reveal delay-200" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '8px 18px', borderRadius: 50, marginTop: -24, marginBottom: 40,
            background: 'rgba(155,93,229,0.1)', border: '1px solid rgba(155,93,229,0.3)' }}>
            <span className="gradient-text" style={{ fontSize: 12 }}>✦</span>
            <span style={{ fontSize: 15, color: 'rgba(240,236,234,0.85)' }}>
              Próximamente, nuevas ciudades. Apúntate y escribe la tuya.
            </span>
          </div>
          <div className="reveal delay-300" style={{ display: 'flex', justifyContent: 'center' }}>
            <WaitlistForm />
          </div>
          <p className="reveal delay-400" style={{ fontSize: 14, color: 'var(--text-muted)', marginTop: 20 }}>
            Sin spam. Solo te avisamos cuando esté listo.
          </p>
        </div>
      </section>

      {/* FINAL CTA */}
      <section style={{ padding: 'clamp(80px,12vw,140px) 24px', position: 'relative', overflow: 'hidden' }}>
        <div className="orb" style={{ width: 500, height: 500, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', background: 'radial-gradient(circle, rgba(232,84,122,0.1) 0%, transparent 65%)' }}/>
        <div style={{ maxWidth: 800, margin: '0 auto', textAlign: 'center', position: 'relative', zIndex: 2 }}>
          <div className="reveal float-slow" style={{ marginBottom: 40 }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg, #e8547a, #9b5de5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32, margin: '0 auto', boxShadow: '0 0 60px rgba(232,84,122,0.4), 0 0 120px rgba(155,93,229,0.2)' }}>✦</div>
          </div>
          <h2 className="reveal delay-100 font-display" style={{ fontSize: 'clamp(2.5rem, 8vw, 5.5rem)', fontWeight: 300, lineHeight: 1.1, fontStyle: 'italic', marginBottom: 32 }}>
            <span className="gradient-text">Las mejores conexiones</span><br/>empiezan por conocerse en persona.
          </h2>
          <div className="reveal delay-200">
            <button onClick={scrollToWaitlist} style={{
              padding: '18px 56px', borderRadius: 50,
              fontSize: '1.05rem', fontFamily: 'var(--font-body)', fontWeight: 600,
              cursor: 'pointer', border: 'none',
              background: 'linear-gradient(135deg, #ffffff, #f0d4db)',
              color: '#1a0a10', letterSpacing: 0.5,
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 16px 50px rgba(255,255,255,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
            >
              Únete a la lista de espera
            </button>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ padding: '32px 24px', borderTop: '1px solid rgba(255,255,255,0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{ width: 22, height: 22, borderRadius: '50%', background: 'linear-gradient(135deg, #e8547a, #9b5de5)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10 }}>✦</div>
          <span className="font-display" style={{ fontSize: '1rem', letterSpacing: 2, color: 'var(--text-muted)' }}>RealFace</span>
        </div>
        <div style={{ fontSize: 14, color: 'var(--text-muted)' }}>© 2025 RealFace · Todos los derechos reservados</div>
        <div style={{ display: 'flex', gap: 24, fontSize: 14, color: 'var(--text-muted)' }}>
          <a href="/privacidad" style={{ color: 'inherit', textDecoration: 'none' }}>Privacidad</a>
          <a href="#" style={{ color: 'inherit', textDecoration: 'none' }}>Términos</a>
        </div>
      </footer>

    </main>
  )
}

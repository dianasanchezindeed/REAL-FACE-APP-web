'use client'
import { useEffect, useRef, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
import { track, detectSource } from '../tracking'

const supabase = createClient(
  'https://jgfacgvwhipnafbzcjem.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpnZmFjZ3Z3aGlwbmFmYnpjamVtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIwMjYwNDQsImV4cCI6MjA4NzYwMjA0NH0.qQB8nZ_YXf0pCnHDglFxfeUe5riDHqRVZxLJxOBznc4'
)

// Los valores deben coincidir con los que acepta register_web_signup en Supabase.
const STATUSES = [
  { value: 'separado', label: 'Separado/a' },
  { value: 'divorciado', label: 'Divorciado/a' },
  { value: 'soltero', label: 'Soltero/a' },
  { value: 'viudo', label: 'Viudo/a' },
]
const CITIES = ['Madrid', 'Barcelona', 'Sevilla', 'Otra ciudad']
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const EMAIL_MAX = 254
const FIELD_ORDER = ['email', 'age', 'city', 'cityOther', 'status', 'privacy']

export default function SignupForm() {
  const [form, setForm] = useState({ email: '', age: '', city: '', cityOther: '', status: '', privacy: false, marketing: false })
  const [errors, setErrors] = useState({})
  const [state, setState] = useState('idle') // idle | sending | done | failed
  const formRef = useRef(null)
  const doneRef = useRef(null)

  // Medición: visualización del formulario (una vez, sin datos personales)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        track('ViewContent', { content_name: 'formulario_registro' })
        io.disconnect()
      }
    }, { threshold: 0.4 })
    if (formRef.current) io.observe(formRef.current)
    return () => io.disconnect()
  }, [])

  useEffect(() => { if (state === 'done') doneRef.current?.focus() }, [state])

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: undefined })) }

  const validate = () => {
    const e = {}
    const email = form.email.trim()
    const age = Number(form.age)
    if (email.length > EMAIL_MAX || !EMAIL_RE.test(email)) e.email = 'Escribe un correo completo, por ejemplo ana@correo.com.'
    if (!form.age) e.age = 'Escribe tu edad.'
    else if (age < 18) e.age = 'RealFace es solo para mayores de 18 años.'
    if (!form.city) e.city = 'Elige tu ciudad.'
    else if (form.city === 'Otra ciudad' && form.cityOther.trim().length < 2) e.cityOther = 'Escribe tu ciudad.'
    if (!form.status) e.status = 'Elige una opción.'
    if (!form.privacy) e.privacy = 'Para registrarte, marca esta casilla.'
    return e
  }

  const submit = async (ev) => {
    ev.preventDefault()
    if (state === 'sending') return
    const e = validate()
    setErrors(e)
    const first = FIELD_ORDER.find(k => e[k])
    if (first) {
      formRef.current.querySelector(`[name="${first}"]`)?.focus()
      return
    }
    setState('sending')
    const origin = detectSource()
    let failed = false
    try {
      const { error } = await supabase.rpc('register_web_signup', {
        p_email: form.email.trim().toLowerCase(),
        p_age: Number(form.age),
        p_marital_status: form.status,
        p_city: form.city,
        p_city_other: form.city === 'Otra ciudad' ? form.cityOther.trim() : null,
        p_privacy_accepted: form.privacy,
        p_marketing_consent: form.marketing,
        p_source: origin.source,
        p_utm_source: origin.utm_source,
        p_utm_medium: origin.utm_medium,
        p_utm_campaign: origin.utm_campaign,
      })
      failed = !!error
    } catch { failed = true }
    if (failed) { setState('failed'); return }
    track('Lead')
    setState('done')
  }

  if (state === 'done') return (
    <div className="form-card form-done" ref={doneRef} tabIndex={-1} role="status">
      <h3>Ya estás en la lista de RealFace</h3>
      <p>Hemos guardado tu registro. Te escribiremos a <strong>{form.email.trim()}</strong> cuando lancemos en tu ciudad.</p>
    </div>
  )

  const err = (k) => errors[k] && <p className="field-error" id={`err-${k}`}>{errors[k]}</p>
  const aria = (k) => ({ 'aria-invalid': !!errors[k], 'aria-describedby': errors[k] ? `err-${k}` : undefined })

  return (
    <form ref={formRef} onSubmit={submit} noValidate className="form-card">
      <div className="field-row">
        <div>
          <label htmlFor="rf-email" className="field-label">Correo electrónico</label>
          <input id="rf-email" name="email" type="email" autoComplete="email" maxLength={EMAIL_MAX} className="field-input"
            value={form.email} onChange={e => set('email', e.target.value)} {...aria('email')}/>
          {err('email')}
        </div>
        <div>
          <label htmlFor="rf-age" className="field-label">Edad</label>
          <input id="rf-age" name="age" type="text" inputMode="numeric" maxLength={2} className="field-input"
            value={form.age} onChange={e => set('age', e.target.value.replace(/\D/g, '').slice(0, 2))} {...aria('age')}/>
          {err('age')}
        </div>
      </div>

      <div>
        <label htmlFor="rf-city" className="field-label">¿De qué ciudad eres?</label>
        <select id="rf-city" name="city" className="field-input" value={form.city} onChange={e => set('city', e.target.value)} {...aria('city')}>
          <option value="" disabled>Elige tu ciudad</option>
          {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        {err('city')}
      </div>
      {form.city === 'Otra ciudad' && (
        <div>
          <label htmlFor="rf-city-other" className="field-label">Escribe tu ciudad</label>
          <input id="rf-city-other" name="cityOther" type="text" autoComplete="address-level2" maxLength={40} className="field-input"
            value={form.cityOther} onChange={e => set('cityOther', e.target.value)} {...aria('cityOther')}/>
          {err('cityOther')}
        </div>
      )}

      <fieldset aria-describedby={errors.status ? 'err-status' : undefined}>
        <legend className="field-label">Tu situación actual</legend>
        <div className="choices">
          {STATUSES.map(s => (
            <label key={s.value} className="choice">
              <input type="radio" name="status" value={s.value} checked={form.status === s.value}
                onChange={() => set('status', s.value)}/>
              <span>{s.label}</span>
            </label>
          ))}
        </div>
        {err('status')}
      </fieldset>

      <div className="consents">
        <label className="check">
          <input type="checkbox" name="privacy" checked={form.privacy} onChange={e => set('privacy', e.target.checked)} {...aria('privacy')}/>
          <span>He leído y acepto la <a href="/privacidad" target="_blank" rel="noopener">política de privacidad</a>.</span>
        </label>
        {err('privacy')}
        <label className="check">
          <input type="checkbox" checked={form.marketing} onChange={e => set('marketing', e.target.checked)}/>
          <span>Quiero recibir también novedades de RealFace (opcional).</span>
        </label>
      </div>

      <button type="submit" className="btn btn-burgundy btn-wide" disabled={state === 'sending'}>
        {state === 'sending' ? 'Guardando tu registro…' : 'Únete a la lista de espera'}
      </button>
      {state === 'failed' && (
        <p className="field-error" role="alert">
          No hemos podido guardar tu registro. Comprueba tu conexión y vuelve a intentarlo, o escríbenos a realfacecommunity@gmail.com.
        </p>
      )}
    </form>
  )
}

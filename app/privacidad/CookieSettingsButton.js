'use client'
import { PIXEL_ID } from '../tracking'

export default function CookieSettingsButton() {
  if (!PIXEL_ID) return null
  return (
    <button
      onClick={() => window.dispatchEvent(new Event('rf-open-cookies'))}
      className="btn btn-small btn-outline"
    >
      Cambiar mis preferencias de cookies
    </button>
  )
}

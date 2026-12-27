import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/hanken-grotesk'
import './globals.css'
import CookieConsent from './CookieConsent'

export const metadata = {
  title: 'REALFACE | Una relación seria, después de los 40',
  description: 'REALFACE es para personas de más de 40 años que buscan una relación seria. Personas que encajan contigo, perfiles verificados por nuestro equipo y citas en persona, sin chats eternos.',
}

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        {children}
        <CookieConsent />
      </body>
    </html>
  )
}

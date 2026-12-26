import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/hanken-grotesk'
import './globals.css'
import CookieConsent from './CookieConsent'

export const metadata = {
  title: 'REALFACE | Conocer gente de 40 a 70 años, en persona',
  description: 'REALFACE presenta a personas de 40 a 70 años que quieren una relación, una amistad o buenos planes. Perfiles verificados a mano y sin chats eternos: os conocéis en persona.',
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

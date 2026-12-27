import '@fontsource-variable/newsreader/opsz.css'
import '@fontsource-variable/hanken-grotesk'
import './globals.css'
import CookieConsent from './CookieConsent'

export const metadata = {
  title: 'RealFace | Para mayores de 40 que buscan una relación seria',
  description: 'RealFace te presenta a personas con las que tienes motivos reales para conectar. Descubres por qué podéis encajar y, si ambos queréis, os conocéis en persona.',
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

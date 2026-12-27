import Logo from '../components/Logo'
import CookieSettingsButton from './CookieSettingsButton'

export const metadata = {
  title: 'Política de privacidad | RealFace',
  description: 'Cómo trata RealFace los datos del formulario de registro de realfacecommunity.com.',
}

const CONTACT = 'realfacecommunity@gmail.com'


export default function Privacidad() {
  return (
    <>
      <header className="nav">
        <Logo />
        <a href="/" className="text-link">Volver al inicio</a>
      </header>
      <main className="legal">
        <h1>Política de privacidad</h1>
        <p>Última actualización: diciembre de 2026.</p>
        <p>
          Esta política explica cómo tratamos los datos que nos facilitas a través del formulario
          de registro de realfacecommunity.com, y las cookies de medición de esta web.
          No se aplica al uso de la aplicación RealFace, que tiene su propia política de privacidad.
        </p>

        <h2>1. Quién es el responsable</h2>
        <p>
          El responsable del tratamiento es el titular del proyecto RealFace. Puedes contactar con nosotros
          para cualquier cuestión sobre tus datos en <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
        </p>

        <h2>2. Qué datos recogemos</h2>
        <ul>
          <li>Los que escribes en el formulario: correo electrónico, edad, ciudad y situación actual (separado/a, divorciado/a, soltero/a o viudo/a). Si te registraste antes de diciembre de 2026, también tu nombre y tu tipo de móvil.</li>
          <li>Si aceptas o no la política de privacidad y, si lo marcas, tu consentimiento para recibir novedades y promociones.</li>
          <li>Datos técnicos del registro: la fecha y cómo llegaste a la web (por ejemplo, desde un anuncio de Facebook o Instagram, o directamente).</li>
          <li>Solo si aceptas las cookies de medición: datos de navegación recogidos por el Pixel de Meta (ver apartado 8).</li>
        </ul>
        <p>No te pedimos fotografías ni datos sobre tu orientación o tus preferencias sentimentales en este formulario.</p>

        <h2>3. Para qué los usamos</h2>
        <ul>
          <li>Para avisarte por correo electrónico cuando lancemos RealFace en tu ciudad.</li>
          <li>Para organizar el lanzamiento: saber en qué ciudades hay más interés y qué edades y situaciones personales tienen las personas interesadas y adaptar el servicio a ellas. Este análisis lo hacemos de forma agregada.</li>
          <li>Para saber de forma agregada qué campañas publicitarias funcionan mejor.</li>
          <li>Solo si marcas la casilla opcional: para enviarte novedades y promociones de RealFace.</li>
        </ul>
        <p>No tomamos decisiones automatizadas sobre ti con estos datos.</p>

        <h2>4. Base legal</h2>
        <p>
          Tratamos tus datos porque nos das tu consentimiento al enviar el formulario (artículo 6.1.a del
          Reglamento General de Protección de Datos). El consentimiento para recibir novedades y promociones
          es independiente y opcional: puedes registrarte sin darlo. Puedes retirar cualquiera de tus
          consentimientos en cualquier momento, sin que eso afecte a lo tratado antes.
        </p>

        <h2>5. Edad mínima</h2>
        <p>RealFace es solo para mayores de 18 años. Si tienes menos de 18 años, no envíes el formulario.</p>

        <h2>6. Cuánto tiempo los conservamos</h2>
        <p>
          Conservamos tus datos hasta que nos pidas que los borremos o retires tu consentimiento y, como
          máximo, hasta 12 meses después de que RealFace esté disponible en tu ciudad. Después los eliminamos.
        </p>

        <h2>7. Con quién los compartimos</h2>
        <p>No vendemos tus datos. Solo acceden a ellos los proveedores que necesitamos para funcionar, que los tratan por cuenta nuestra:</p>
        <ul>
          <li>Supabase: base de datos donde se guardan los registros, alojada en servidores de la Unión Europea (Fráncfort, Alemania).</li>
          <li>Vercel: alojamiento de esta web.</li>
          <li>Brevo: envío de los correos de aviso.</li>
          <li>Meta Platforms Ireland: solo si aceptas las cookies de medición.</li>
        </ul>
        <p>
          Algunos de estos proveedores pueden tratar datos fuera del Espacio Económico Europeo. En ese caso,
          lo hacen con las garantías que exige el RGPD, como las cláusulas contractuales tipo aprobadas por
          la Comisión Europea o el Marco de Privacidad de Datos UE–EE. UU.
        </p>

        <h2 id="cookies">8. Cookies</h2>
        <p>
          Esta web no usa cookies de publicidad ni de medición salvo que las aceptes en el aviso de cookies.
          Si las aceptas, cargamos el Pixel de Meta para medir de forma agregada las visitas, cuántas
          personas ven el formulario y cuántas se registran. No enviamos a Meta tu correo electrónico, tu edad ni
          tu situación personal. Si las rechazas, la web funciona igual.
        </p>
        <CookieSettingsButton />

        <h2>9. Tus derechos</h2>
        <p>
          Puedes pedirnos acceder a tus datos, rectificarlos, suprimirlos, oponerte a su tratamiento,
          limitarlo, solicitar su portabilidad o retirar tu consentimiento. Escríbenos a{' '}
          <a href={`mailto:${CONTACT}`}>{CONTACT}</a> desde el correo con el que te registraste.
        </p>
        <p>
          Si crees que no hemos tratado bien tus datos, puedes presentar una reclamación ante la Agencia
          Española de Protección de Datos (<a href="https://www.aepd.es" target="_blank" rel="noopener">www.aepd.es</a>).
        </p>

        <h2>10. Cambios</h2>
        <p>Si cambiamos esta política, publicaremos aquí la nueva versión con su fecha de actualización.</p>
      </main>
    </>
  )
}

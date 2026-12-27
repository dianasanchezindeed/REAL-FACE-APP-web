import Image from 'next/image'
import cena from '../public/fotos/cena.jpg'
import paseo from '../public/fotos/paseo.jpg'
import amalfi from '../public/fotos/amalfi.jpg'
import mar from '../public/fotos/mar.jpg'
import montana from '../public/fotos/montana.jpg'
import mirada from '../public/fotos/mirada.jpg'
import Logo from './components/Logo'
import CompatRing from './components/CompatRing'
import SignupForm from './components/SignupForm'

const CONTACT = 'realfacecommunity@gmail.com'
const IN_COMMON = [
  'Los dos buscáis una relación seria',
  'Los dos tenéis hijos',
  'Compartís un estilo de vida activo',
  'Os gusta viajar y hacer senderismo',
  'Queréis seguir viviendo en la misma ciudad',
  'Os interesa hablar de psicología, historia y arte',
]

const AUDIENCE = [
  { title: 'Te has divorciado', text: 'Y te apetece volver a conocer a alguien, esta vez a tu manera.' },
  { title: 'Te has separado', text: 'Y estás reconstruyendo tu día a día, con espacio para una persona nueva.' },
  { title: 'Has perdido a tu pareja', text: 'Y quieres volver a tener a alguien a tu lado, a tu ritmo.' },
  { title: 'Llevas tiempo sin pareja', text: 'Y las aplicaciones de siempre no parecen hechas para ti.' },
]

const STEPS = [
  { title: 'Cuéntanos quién eres', text: 'Respondes unas preguntas sobre tu carácter, tus valores y lo que buscas.' },
  { title: 'Conoce a tres personas', text: 'Te las presentamos de tres en tres, con sus fotos y lo que tenéis en común.' },
  { title: 'Decidid los dos', text: 'Si hay interés mutuo, elegís juntos el plan, el día y la hora.' },
  { title: 'Encontraos en persona', text: 'Reserváis vuestra plaza, la cita queda confirmada y os conocéis.' },
]

const DIFFERENT = [
  { title: 'No pierdes el tiempo', text: 'Ves directamente a personas que encajan contigo, sin pasar fotos sin fin.' },
  { title: 'Sabes por qué encajáis', text: 'Además de ver sus fotos, te explicamos por qué podéis encajar con cada persona.' },
  { title: 'Perfiles verificados', text: 'Cada perfil se verifica con un selfie que revisa nuestro equipo.' },
  { title: 'Sin chat ni conversaciones interminables', text: 'Nada de mensajes que no llevan a ninguna parte. Si os interesáis los dos, podéis reservar una cita.' },
  { title: 'Os conocéis en persona', text: 'Te proponemos personas compatibles y, si hay interés mutuo, os veis en una cita presencial.' },
]

const PRICES = [
  { what: 'Registrarte y crear tu perfil', price: 'Gratis' },
  { what: 'Ver a las personas compatibles contigo', price: 'Gratis' },
  { what: 'Reservar tu plaza en una cita', price: '15 € por persona' },
]

const FAQ = [
  { q: '¿Es solo para buscar pareja?', a: 'Sí. REALFACE es para personas que buscan una relación seria.' },
  { q: '¿Cuándo puedo empezar?', a: 'Regístrate, déjanos tu correo y te avisamos cuando lancemos en tu ciudad. Empezaremos por Madrid, Barcelona y Sevilla.' },
  { q: '¿Qué edad hay que tener?', a: 'Más de 40 años, aproximadamente.' },
  { q: '¿Por qué no hay chat?', a: 'Porque muchas conversaciones se alargan durante semanas y no llegan a nada. En REALFACE, si os interesáis los dos, el siguiente paso es quedar en persona.' },
  { q: '¿Tengo que entender mucho de tecnología?', a: 'No. Solo necesitas un móvil y una dirección de correo. Si te atascas, escríbenos y te ayudamos.' },
  { q: '¿Cómo borro mi registro?', a: `Escríbenos a ${CONTACT} desde el correo con el que te registraste y eliminaremos tus datos.` },
]

export default function Home() {
  return (
    <>
      <a href="#registro" className="skip">Ir al registro</a>

      <header className="nav">
        <Logo />
        <nav aria-label="Principal">
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#seguridad">Seguridad</a>
          <a href="#precio">Precio</a>
          <a href="#preguntas">Preguntas</a>
        </nav>
        <a href="#registro" className="btn btn-ivory btn-small">Únete</a>
      </header>

      <main>
        {/* HERO */}
        <section className="hero">
          <div className="hero-photo">
            <Image src={cena} alt="Un hombre y una mujer ríen durante una cena en un restaurante" fill priority placeholder="blur" sizes="(max-width: 900px) 100vw, 62vw"/>
          </div>
          <div className="hero-text">
            <h1>Una relación seria, después de los 40</h1>
            <p className="lead">
              REALFACE es para personas de más de 40 años. Te presentamos a quien de verdad encaja contigo
              y os conocéis en persona, sin chats eternos.
            </p>
            <div className="actions">
              <a href="#registro" className="btn btn-ivory">Únete a REALFACE</a>
              <a href="#como-funciona" className="text-link">Mira cómo funciona</a>
            </div>
            <p className="hero-trust">Registro gratuito. Nuestro equipo verifica a mano cada perfil.</p>
          </div>
        </section>

        {/* COMPATIBILIDAD: PORCENTAJE */}
        <section id="encajan" className="band ivory">
          <div className="wrap split split-ring">
            <div className="ring-side">
              <CompatRing />
            </div>
            <div>
              <h2>Solo personas que realmente encajan contigo</h2>
              <p className="lead">Por ejemplo, esto es lo que Sofía y tú podríais tener en común:</p>
              <ul className="common">
                {IN_COMMON.map(x => <li key={x}>{x}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* PARA QUIÉN */}
        <section id="para-quien" className="band white">
          <div className="wrap">
            <h2>Para quien ya ha vivido y quiere seguir viviendo</h2>
            <ul className="boxes">
              {AUDIENCE.map(x => <li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>)}
            </ul>
            <div className="gallery">
              <div className="photo"><Image src={paseo} alt="Una pareja pasea mirándose por un callejón" fill placeholder="blur" sizes="(max-width: 700px) 100vw, 45vw"/></div>
              <div className="photo"><Image src={amalfi} alt="Una pareja abrazada sonríe frente a un pueblo junto al mar" fill placeholder="blur" sizes="(max-width: 700px) 50vw, 50vw"/></div>
              <div className="photo"><Image src={mar} alt="Una pareja contempla el mar al atardecer" fill placeholder="blur" sizes="(max-width: 700px) 50vw, 50vw"/></div>
            </div>
          </div>
        </section>

        {/* CÓMO FUNCIONA */}
        <section id="como-funciona" className="band ivory">
          <div className="wrap">
            <h2>De la primera pregunta a la primera cita</h2>
            <ol className="steps">
              {STEPS.map((x, i) => (
                <li key={x.title}>
                  <span className="step-n" aria-hidden="true">{i + 1}</span>
                  <h3>{x.title}</h3>
                  <p>{x.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* COMPATIBILIDAD */}
        <section id="compatibilidad" className="band navy">
          <div className="wrap split split-photo-right">
            <div>
              <h2>Sabrás por qué podéis encajar</h2>
              <p className="lead">
                Comparamos vuestras respuestas y te enseñamos el resultado con palabras claras:
                lo que tenéis en común, antes de que decidas.
              </p>
              <ul className="plain">
                <li>Qué tipo de relación buscáis</li>
                <li>Hijos y vida familiar</li>
                <li>Carácter y valores</li>
                <li>Aficiones y ritmo de vida</li>
              </ul>
              <p className="note">El porcentaje es una orientación. La decisión siempre es tuya.</p>
            </div>
            <div className="phones">
              <img src="/app/2-perfil.webp" alt="Pantalla de la app: perfil de María, 50 años, con un 82 % de compatibilidad y lo que tenéis en común" width={440} height={880} loading="lazy"/>
              <img src="/app/4-plan.webp" alt="Pantalla de la app: elección del plan para la cita" width={440} height={880} loading="lazy"/>
            </div>
          </div>
        </section>

        {/* REALFACE ES DIFERENTE */}
        <section id="diferente" className="band ivory">
          <div className="wrap split split-diff">
            <div>
              <h2>REALFACE es diferente</h2>
              <div className="photo diff-photo"><Image src={montana} alt="Una pareja sonríe durante una excursión por la montaña" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 40vw"/></div>
            </div>
            <dl className="stack">
              {DIFFERENT.map(x => <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}
            </dl>
          </div>
        </section>

        {/* SEGURIDAD */}
        <section id="seguridad" className="band white">
          <div className="wrap split split-photo-left">
            <div className="photo landscape">
              <Image src={mirada} alt="Una mujer mira a los ojos a un hombre de pelo canoso" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 40vw"/>
            </div>
            <div>
              <h2>Con la tranquilidad de saber quién hay al otro lado</h2>
              <p className="lead">Perfiles verificados por nuestro equipo humano.</p>
            </div>
          </div>
        </section>

        {/* PRECIO */}
        <section id="precio" className="band ivory">
          <div className="wrap narrow">
            <h2>Un precio claro, sin suscripción</h2>
            <dl className="prices">
              {PRICES.map(x => <div key={x.what}><dt>{x.what}</dt><dd>{x.price}</dd></div>)}
            </dl>
            <p className="note">Solo pagas cuando los dos habéis decidido conoceros. Lo que consumáis en la cita va aparte.</p>
          </div>
        </section>

        {/* PREGUNTAS */}
        <section id="preguntas" className="band white">
          <div className="wrap narrow">
            <h2>Preguntas frecuentes</h2>
            <div className="faq">
              {FAQ.map(x => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
            </div>
          </div>
        </section>

        {/* REGISTRO */}
        <section id="registro" className="band navy">
          <div className="wrap split split-form">
            <div>
              <h2>Apúntate y te avisamos</h2>
              <p className="lead">Déjanos tus datos y te escribiremos cuando lancemos en tu ciudad. Empezamos por Madrid, Barcelona y Sevilla.</p>
              <p className="note">Sin coste y sin compromiso. Puedes darte de baja cuando quieras.</p>
            </div>
            <SignupForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <Logo />
        <p>¿Necesitas ayuda? <a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
        <p><a href="/privacidad">Política de privacidad</a></p>
        <p>© 2026 REALFACE</p>
      </footer>
    </>
  )
}

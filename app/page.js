import Image from 'next/image'
import cena from '../public/fotos/cena.jpg'
import paseo from '../public/fotos/paseo.jpg'
import mar from '../public/fotos/mar.jpg'
import sofia from '../public/fotos/sofia.jpg'
import hombre from '../public/fotos/verificado-hombre.jpg'
import verificado from '../public/fotos/verificado.png'
import Icon from './components/Icon'
import Logo from './components/Logo'
import CompatRing from './components/CompatRing'
import Menu from './components/Menu'
import SignupForm from './components/SignupForm'

const CONTACT = 'realfacecommunity@gmail.com'

const AUDIENCE = [
  { title: 'Te has divorciado', text: 'Y te apetece volver a conocer a alguien, esta vez a tu manera.' },
  { title: 'Te has separado', text: 'Y estás reconstruyendo tu día a día, con espacio para una persona nueva.' },
  { title: 'Has perdido a tu pareja', text: 'Y quieres volver a tener a alguien a tu lado, a tu ritmo.' },
  { title: 'Llevas tiempo sin pareja', text: 'Y las aplicaciones de siempre no parecen hechas para ti.' },
]

const FEATURES = [
  { icon: 'chat', title: 'Sin chat ni conversaciones interminables', text: 'Muchos mensajes acaban en nada. Aquí, si os gustáis los dos, quedáis.' },
  { icon: 'persona', title: 'Solo ves a quien encaja contigo', text: 'No te enseñamos a nadie más.' },
  { icon: 'numero', title: 'Sabes por qué encajáis', text: 'Con un porcentaje de compatibilidad y lo que tenéis en común.' },
  { icon: 'verificado', title: 'Perfiles verificados', text: 'Nuestro equipo revisa cada perfil con un selfie.' },
  { icon: 'cita', title: 'Os conocéis en persona', text: 'El siguiente paso es una cita de verdad.' },
]

const REASONS = [
  'Ambos buscáis una relación estable y seria.',
  'Ambos tenéis hijos.',
  'Ninguno de los dos fumáis.',
  'Os gusta leer, especialmente libros de ciencia y literatura.',
  'Disfrutáis de planes como salir de tapas y descubrir restaurantes.',
  'Tenéis un estilo de vida activo y os gusta aprovechar los fines de semana.',
  'Compartís intereses culturales y curiosidad por aprender cosas nuevas.',
]

const STEPS = [
  { title: 'Cuéntanos quién eres', text: 'Respondes unas preguntas sobre tu carácter, tus valores y lo que buscas.' },
  { title: 'Te presentamos a 3 personas que pueden encajar contigo', text: 'De 3 en 3, con sus fotos y lo que tenéis en común. Solo elegimos a personas compatibles contigo.' },
  { title: 'Decidid los dos', text: 'Si hay interés mutuo, elegís juntos el plan, el día y la hora.' },
  { title: 'Encontraos en persona', text: 'Reserváis vuestra plaza, la cita queda confirmada y os conocéis.' },
]

const SCREENS = [
  { src: '/app/2-perfil.webp', alt: 'perfil de María, 50 años, con un 82 % de compatibilidad y lo que tenéis en común' },
  { src: '/app/3-match.webp', alt: 'es un match, el siguiente paso es veros en persona' },
  { src: '/app/4-plan.webp', alt: 'elección del plan para la cita' },
  { src: '/app/5-hora.webp', alt: 'elección del día y la hora de la cita' },
]

const FAQ = [
  { q: '¿Es solo para buscar pareja?', a: 'Sí. RealFace es para personas que buscan una relación seria.' },
  { q: '¿Cuándo puedo empezar?', a: 'Regístrate, déjanos tu correo y te avisamos cuando lancemos en tu ciudad. Empezaremos por Madrid, Barcelona y Sevilla.' },
  { q: '¿Qué edad hay que tener?', a: 'Más de 40 años, aproximadamente.' },
  { q: '¿Por qué no hay chat?', a: 'Porque muchas conversaciones se alargan durante semanas y no llegan a nada. En RealFace, si os interesáis los dos, el siguiente paso es quedar en persona.' },
  { q: '¿Tengo que entender mucho de tecnología?', a: 'No. Solo necesitas un móvil y una dirección de correo. Si te atascas, escríbenos y te ayudamos.' },
  { q: '¿Cómo borro mi registro?', a: `Escríbenos a ${CONTACT} desde el correo con el que te registraste y eliminaremos tus datos.` },
]

export default function Home() {
  return (
    <>
      <a href="#registro" className="skip">Ir al registro</a>

      <header className="nav">
        <Logo />
        <div className="nav-right">
          <a href="#registro" className="btn btn-gold btn-small">Únete</a>
          <Menu />
        </div>
      </header>

      <main>
        {/* 1. PORTADA */}
        <section className="hero">
          <div className="hero-photo">
            <Image src={cena} alt="Un hombre y una mujer ríen durante una cena en un restaurante" fill priority placeholder="blur" sizes="(max-width: 900px) 100vw, 62vw"/>
          </div>
          <div className="hero-text">
            <h1>RealFace</h1>
            <p className="hero-claim">Para los solteros de +40 que buscan una relación seria.</p>
            <div className="actions">
              <div className="join">
                <a href="#registro" className="btn btn-gold">Únete a la lista de espera</a>
                <p>Más de 800 personas apuntadas</p>
              </div>
              <a href="#diferente" className="text-link">Descubre RealFace</a>
            </div>
          </div>
        </section>

        {/* 2. IDENTIFICACIÓN */}
        <section id="para-quien" className="band ivory">
          <div className="wrap split split-photo-left">
            <div className="photo portrait">
              <Image src={paseo} alt="Una pareja pasea mirándose por un callejón" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 42vw"/>
            </div>
            <div>
              <h2>Para quien ya ha vivido y quiere seguir viviendo</h2>
              <ul className="boxes">
                {AUDIENCE.map(x => <li key={x.title}><h3>{x.title}</h3><p>{x.text}</p></li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* 3. DIFERENCIA */}
        <section id="diferente" className="band white">
          <div className="wrap">
            <h2>No es otra app de citas más</h2>
            <ul className="features">
              {FEATURES.map(x => <li key={x.title}><Icon name={x.icon}/><h3>{x.title}</h3><p>{x.text}</p></li>)}
            </ul>
          </div>
        </section>

        {/* 4. COMPATIBILIDAD EXPLICADA */}
        <section id="compatibilidad" className="band navy">
          <div className="wrap">
            <div className="intro">
              <h2>Te explicamos por qué podéis encajar</h2>
              <p className="lead">
                Cuando te presentamos a alguien, no ves solo una fotografía y una pequeña biografía.
                Comparamos vuestras respuestas y te contamos, con palabras claras, lo que tenéis en común.
              </p>
            </div>
            <div className="demo">
              <div className="photo">
                <Image src={sofia} alt="Retrato de una mujer morena que sonríe" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 38vw"/>
              </div>
              <div className="demo-panel">
                <div className="demo-head">
                  <CompatRing />
                  <h3>¿Por qué Sofía y tú podéis encajar?</h3>
                </div>
                <ul>
                  {REASONS.map(x => <li key={x}>{x}</li>)}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. CÓMO FUNCIONA */}
        <section id="como-funciona" className="band ivory">
          <div className="wrap">
            <h2>Cómo funciona</h2>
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

        {/* DE LA COMPATIBILIDAD A LA CITA */}
        <section id="cita" className="band white">
          <div className="wrap">
            <h2>Menos conversaciones. Más encuentros reales.</h2>
            <p className="lead phones-lead">Si los dos queréis, elegís el plan, el día y la hora.</p>
            <div className="phones">
              {SCREENS.map(x => <img key={x.src} src={x.src} alt={`Pantalla de la app: ${x.alt}`} width={440} height={880} loading="lazy"/>)}
            </div>
          </div>
        </section>

        {/* 6. FILOSOFÍA DE PAGO */}
        <section id="precio" className="band ivory">
          <div className="wrap">
            <div className="split split-photo-right">
              <div>
                <h2>Tu tiempo tiene valor. El de la otra persona también.</h2>
                <p className="lead">RealFace apuesta por personas que tienen una intención real de conocer a alguien.</p>
                <div>
                  <p className="price">Reserva tu cita por 15 € por persona.</p>
                  <p className="fine">(La consumición no está incluida)</p>
                </div>
                <ul className="terms">
                  <li>Solo se paga cuando los dos decidís conoceros.</li>
                  <li>Si la otra persona cancela, te devolvemos el dinero.</li>
                </ul>
              </div>
              <div className="photo landscape">
                <Image src={mar} alt="Una pareja contempla el mar al atardecer" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 42vw"/>
              </div>
            </div>
          </div>
        </section>

        {/* 7. SEGURIDAD */}
        <section id="seguridad" className="band white">
          <div className="wrap split split-verified">
            <div className="verified">
              <div className="photo"><Image src={hombre} alt="Un hombre de pelo canoso sonríe a la cámara" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 26vw"/></div>
              <div className="verified-shot"><Image src={verificado} alt="Pantalla de la app: perfil verificado. Tu selfie ha sido verificado. Los demás verán la insignia junto a tu nombre." sizes="(max-width: 900px) 100vw, 26vw"/></div>
            </div>
            <div>
              <h2>Con la tranquilidad de saber quién hay al otro lado</h2>
              <p className="lead">Perfiles verificados por nuestro equipo.</p>
            </div>
          </div>
        </section>

        {/* PREGUNTAS */}
        <section id="preguntas" className="band ivory">
          <div className="wrap narrow">
            <h2>Preguntas frecuentes</h2>
            <div className="faq">
              {FAQ.map(x => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
            </div>
          </div>
        </section>

        {/* 8. REGISTRO */}
        <section id="registro" className="band navy">
          <div className="wrap split split-form">
            <div>
              <h2>Únete a RealFace</h2>
              <p className="lead">Déjanos tus datos y te escribiremos cuando lancemos en tu ciudad. Empezamos por Madrid, Barcelona y Sevilla.</p>
              <p className="note">Puedes darte de baja cuando quieras.</p>
            </div>
            <SignupForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <Logo />
        <p>¿Necesitas ayuda? <a href={`mailto:${CONTACT}`}>{CONTACT}</a></p>
        <p><a href="/privacidad">Política de privacidad</a></p>
        <p>© 2026 RealFace</p>
      </footer>
    </>
  )
}

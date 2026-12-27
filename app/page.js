import Image from 'next/image'
import cena from '../public/fotos/cena.jpg'
import paseo from '../public/fotos/paseo.jpg'
import amalfi from '../public/fotos/amalfi.jpg'
import mar from '../public/fotos/mar.jpg'
import sofia from '../public/fotos/sofia.jpg'
import Logo from './components/Logo'
import CompatRing from './components/CompatRing'
import SignupForm from './components/SignupForm'

const CONTACT = 'realfacecommunity@gmail.com'

const AUDIENCE = [
  { title: 'Te has divorciado', text: 'Y te apetece volver a conocer a alguien, esta vez a tu manera.' },
  { title: 'Te has separado', text: 'Y estás reconstruyendo tu día a día, con espacio para una persona nueva.' },
  { title: 'Has perdido a tu pareja', text: 'Y quieres volver a tener a alguien a tu lado, a tu ritmo.' },
  { title: 'Llevas tiempo sin pareja', text: 'Y las aplicaciones de siempre no parecen hechas para ti.' },
]

const DIFFERENT = [
  { title: 'No pierdes el tiempo', text: 'Ves directamente a personas que encajan contigo, sin pasar fotos sin fin.' },
  { title: 'Sabes por qué encajáis', text: 'Además de ver sus fotos, te explicamos por qué podéis encajar con cada persona.' },
  { title: 'Perfiles verificados', text: 'Cada perfil se verifica con un selfie que revisa nuestro equipo.' },
  { title: 'Sin chat ni conversaciones interminables', text: 'Nada de mensajes que no llevan a ninguna parte. Si os interesáis los dos, podéis reservar una cita.' },
  { title: 'Os conocéis en persona', text: 'Te proponemos personas compatibles y, si hay interés mutuo, os veis en una cita presencial.' },
]

const REASONS = [
  'Ambos buscáis una relación estable y seria.',
  'Os gusta leer, especialmente libros de ciencia y literatura.',
  'Disfrutáis de planes como salir de tapas y descubrir restaurantes.',
  'Tenéis un estilo de vida activo y os gusta aprovechar los fines de semana.',
  'Compartís intereses culturales y curiosidad por aprender cosas nuevas.',
]

const STEPS = [
  { title: 'Cuéntanos quién eres', text: 'Respondes unas preguntas sobre tu carácter, tus valores y lo que buscas.' },
  { title: 'Conoce a tres personas', text: 'Te las presentamos de tres en tres, con sus fotos y lo que tenéis en común.' },
  { title: 'Decidid los dos', text: 'Si hay interés mutuo, elegís juntos el plan, el día y la hora.' },
  { title: 'Encontraos en persona', text: 'Reserváis vuestra plaza, la cita queda confirmada y os conocéis.' },
]

const PRICES = [
  { what: 'Apuntarte a la lista de espera', price: 'Gratis' },
  { what: 'Acceso a RealFace', price: 'De pago', note: 'Te diremos el precio antes del lanzamiento, para que decidas con calma.' },
  { what: 'Reservar tu plaza en una cita', price: '15 € por persona' },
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
        <nav aria-label="Principal">
          <a href="#compatibilidad">Compatibilidad</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#precio">Precio</a>
          <a href="#seguridad">Seguridad</a>
        </nav>
        <a href="#registro" className="btn btn-ivory btn-small">Únete</a>
      </header>

      <main>
        {/* 1. PORTADA */}
        <section className="hero">
          <div className="hero-photo">
            <Image src={cena} alt="Un hombre y una mujer ríen durante una cena en un restaurante" fill priority placeholder="blur" sizes="(max-width: 900px) 100vw, 62vw"/>
          </div>
          <div className="hero-text">
            <h1>RealFace</h1>
            <p className="hero-claim">Para personas mayores de 40 años que buscan una relación seria.</p>
            <p>
              ¿Estás separado, divorciado, has perdido a tu pareja o simplemente llevas tiempo sin conocer a alguien especial?
              Quizá ha llegado el momento de empezar una nueva etapa.
            </p>
            <div className="actions">
              <a href="#registro" className="btn btn-ivory">Únete a la lista de espera</a>
              <a href="#diferente" className="text-link">Descubre RealFace</a>
            </div>
          </div>
        </section>

        {/* 2. IDENTIFICACIÓN */}
        <section id="para-quien" className="band white">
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
        <section id="diferente" className="band ivory">
          <div className="wrap split split-diff">
            <div>
              <h2>No es otra app de citas más</h2>
              <p>
                Olvídate de deslizar perfiles sin parar, acumular conversaciones que no llegan a ninguna parte
                o perder el tiempo con personas que no buscan lo mismo que tú.
              </p>
              <p>
                RealFace utiliza tus preferencias, personalidad, intereses y objetivos sentimentales para presentarte
                personas con las que realmente podrías encajar.
              </p>
              <p className="statement">
                No tienes que buscar entre cientos de perfiles. Te presentamos personas seleccionadas por su compatibilidad contigo.
              </p>
            </div>
            <dl className="stack">
              {DIFFERENT.map(x => <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}
            </dl>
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
            <figure className="demo">
              <div className="photo">
                <Image src={sofia} alt="Retrato de una mujer de pelo canoso que ríe" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 38vw"/>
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
              <figcaption>Ejemplo ilustrativo: Sofía no es una usuaria real. El porcentaje es una orientación; la decisión siempre es tuya.</figcaption>
            </figure>
          </div>
        </section>

        {/* 5. CÓMO FUNCIONA */}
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

        {/* DE LA COMPATIBILIDAD A LA CITA */}
        <section id="cita" className="band white">
          <div className="wrap split split-photo-right">
            <div>
              <h2>Menos conversaciones. Más encuentros reales.</h2>
              <p className="lead">
                Si te interesa la persona que te presentamos, puedes mostrar tu interés.
                Si el interés es mutuo, podéis pasar directamente a organizar una cita.
              </p>
              <p>
                Sin semanas de conversaciones interminables. Sin tener que adivinar si la otra persona realmente quiere conocerte.
              </p>
              <p>La aplicación permite organizar el encuentro y reservar la cita.</p>
            </div>
            <div className="phones">
              <img src="/app/4-plan.webp" alt="Pantalla de la app: elección del plan para la cita" width={440} height={880} loading="lazy"/>
              <img src="/app/5-hora.webp" alt="Pantalla de la app: elección del día y la hora de la cita" width={440} height={880} loading="lazy"/>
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
                <p>
                  El acceso de pago y la reserva de las citas ayudan a crear una experiencia más comprometida
                  y a reducir la participación de personas que no tienen un interés genuino en conocer a alguien.
                </p>
                <p className="statement">No buscamos acumular matches. Buscamos facilitar encuentros con intención.</p>
              </div>
              <div className="photo landscape">
                <Image src={mar} alt="Una pareja contempla el mar al atardecer" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 42vw"/>
              </div>
            </div>
            <dl className="prices">
              {PRICES.map(x => (
                <div key={x.what}><dt>{x.what}{x.note && <span>{x.note}</span>}</dt><dd>{x.price}</dd></div>
              ))}
            </dl>
            <p className="note">La cita solo se paga cuando los dos habéis decidido conoceros. Lo que consumáis va aparte.</p>
          </div>
        </section>

        {/* 7. SEGURIDAD */}
        <section id="seguridad" className="band white">
          <div className="wrap split split-photo-left">
            <div className="photo landscape">
              <Image src={amalfi} alt="Una pareja abrazada sonríe frente a un pueblo junto al mar" fill placeholder="blur" sizes="(max-width: 900px) 100vw, 42vw"/>
            </div>
            <div>
              <h2>Con la tranquilidad de saber quién hay al otro lado</h2>
              <p className="lead">Perfiles verificados por nuestro equipo humano.</p>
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
              <p className="note">Apuntarte a la lista de espera es gratis y sin compromiso. Puedes darte de baja cuando quieras.</p>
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

import Image from 'next/image'
import Logo from './components/Logo'
import SignupForm from './components/SignupForm'

const CONTACT = 'realfacecommunity@gmail.com'
const photo = (id) => `https://images.unsplash.com/${id}?w=2000&q=80&fm=jpg`

// Fotografías de Unsplash (licencia gratuita, uso comercial permitido).
const PHOTOS = {
  paseo: photo('photo-1668943602547-ae6b95124d61'),
  pareja: photo('photo-1625690988910-fedcd2be5e2e'),
  risa: photo('photo-1797800920314-cd1cc31ec773'),
  hombre: photo('photo-1738566061883-1b568c74b550'),
  cena: photo('photo-1581954548122-4dff8989c0f7'),
}

const EXPERIENCE = [
  { title: 'Conexiones', text: 'Te presentamos a pocas personas y bien elegidas, con los motivos por los que podéis entenderos.' },
  { title: 'Comunidad', text: 'Gente en un momento de la vida parecido al tuyo, que sabe lo que quiere y no tiene prisa por fingir.' },
  { title: 'Experiencias', text: 'Un café, una cena, un buen plan. Lo importante pasa en persona, no en una pantalla.' },
]

const AUDIENCE = [
  { title: 'Te has divorciado', text: 'y te apetece volver a conocer a alguien, esta vez a tu manera.' },
  { title: 'Te has separado', text: 'y estás reconstruyendo tu día a día, con espacio para gente nueva.' },
  { title: 'Has perdido a tu pareja', text: 'y quieres compañía, a tu ritmo y sin dar explicaciones.' },
  { title: 'Llevas tiempo sin pareja', text: 'y las aplicaciones de siempre no parecen hechas para ti.' },
  { title: 'Buscas ampliar tu círculo', text: 'porque también se empieza de nuevo con amigos y con planes.' },
]

const STEPS = [
  { title: 'Cuéntanos quién eres', text: 'Respondes unas preguntas sobre tu carácter, tus valores y lo que buscas.' },
  { title: 'Conoce a tres personas', text: 'Te las presentamos de tres en tres, con sus fotos y lo que tenéis en común.' },
  { title: 'Decidid los dos', text: 'Si hay interés mutuo, elegís juntos el plan, el día y la hora.' },
  { title: 'Encontraos en persona', text: 'Reserváis vuestra plaza, la cita queda confirmada y os conocéis.' },
]

const SAFETY = [
  { title: 'Personas comprobadas', text: 'Nuestro equipo revisa a mano cada perfil con un selfie. Sin esa verificación no se puede reservar ninguna cita.' },
  { title: 'Tú pones los límites', text: 'Puedes bloquear o denunciar cualquier perfil en todo momento.' },
  { title: 'Tus datos son tuyos', text: 'No los vendemos. Puedes pedirnos verlos, corregirlos o borrarlos cuando quieras.' },
]

const PRICES = [
  { what: 'Registrarte y crear tu perfil', price: 'Gratis' },
  { what: 'Ver a las personas compatibles contigo', price: 'Gratis' },
  { what: 'Reservar tu plaza en una cita', price: '10 € por persona' },
]

const FAQ = [
  { q: '¿Cuándo puedo empezar?', a: 'La aplicación todavía no está abierta. Si te registras ahora, te escribiremos por correo en cuanto puedas entrar. Empezaremos en Madrid, Barcelona y Sevilla, y después iremos llegando a más ciudades.' },
  { q: '¿Es solo para buscar pareja?', a: 'No. Hay quien busca una relación estable y quien prefiere empezar por la amistad o por compartir planes. Tú dices qué quieres.' },
  { q: '¿Por qué no hay chat?', a: 'Porque muchas conversaciones se alargan durante semanas y no llegan a nada. En REALFACE, si os interesáis los dos, el siguiente paso es quedar en persona.' },
  { q: '¿Tengo que entender mucho de tecnología?', a: 'No. Solo necesitas un móvil y una dirección de correo. Si te atascas, escríbenos y te ayudamos.' },
  { q: '¿Qué edad hay que tener?', a: 'REALFACE está pensado para personas de 40 a 70 años. El registro está abierto a cualquier persona mayor de edad.' },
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
        {/* 1. HERO */}
        <section className="hero">
          <div className="hero-photo">
            <Image src={PHOTOS.paseo} alt="Una pareja de pelo canoso pasea abrazada por una calle empedrada" fill priority sizes="(max-width: 900px) 100vw, 56vw"/>
          </div>
          <div className="hero-text">
            <h1>Tu próximo capítulo empieza aquí</h1>
            <p className="lead">
              REALFACE presenta a personas de 40 a 70 años que quieren una relación, una amistad o buenos planes.
              Sin chats eternos: os conocéis en persona.
            </p>
            <div className="actions">
              <a href="#registro" className="btn btn-ivory">Únete a REALFACE</a>
              <a href="#experiencia" className="text-link">Descubre la experiencia</a>
            </div>
            <p className="hero-trust">Registro gratuito. Nuestro equipo verifica a mano cada perfil.</p>
          </div>
        </section>

        {/* 2. LA EXPERIENCIA */}
        <section id="experiencia" className="band ivory">
          <div className="wrap split split-photo-left">
            <div className="photo tall">
              <Image src={PHOTOS.pareja} alt="Un hombre besa en la frente a una mujer de pelo canoso, junto a un árbol" fill sizes="(max-width: 900px) 100vw, 40vw"/>
            </div>
            <div>
              <h2>Conexiones reales. Personas reales. Vida real.</h2>
              <dl className="stack">
                {EXPERIENCE.map(x => <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}
              </dl>
            </div>
          </div>
        </section>

        {/* 3. PARA QUIÉN */}
        <section id="para-quien" className="band white">
          <div className="wrap split split-photo-right">
            <div>
              <h2>Para quien ya ha vivido y quiere seguir viviendo</h2>
              <ul className="audience">
                {AUDIENCE.map(x => <li key={x.title}><strong>{x.title}</strong> {x.text}</li>)}
              </ul>
            </div>
            <div className="photo square">
              <Image src={PHOTOS.risa} alt="Una mujer de melena rizada se ríe a carcajadas en una cena" fill sizes="(max-width: 900px) 100vw, 40vw"/>
            </div>
          </div>
        </section>

        {/* 4. CÓMO FUNCIONA */}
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

        {/* 5. COMPATIBILIDAD */}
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

        {/* 6. SEGURIDAD */}
        <section id="seguridad" className="band white">
          <div className="wrap split split-photo-left">
            <div className="photo square man">
              <Image src={PHOTOS.hombre} alt="Un hombre de barba canosa sonríe a la cámara" fill sizes="(max-width: 900px) 100vw, 40vw"/>
            </div>
            <div>
              <h2>Con la tranquilidad de saber quién hay al otro lado</h2>
              <dl className="stack">
                {SAFETY.map(x => <div key={x.title}><dt>{x.title}</dt><dd>{x.text}</dd></div>)}
              </dl>
              <p>¿Tienes dudas? Escríbenos a <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.</p>
            </div>
          </div>
        </section>

        {/* 7. EVENTOS */}
        <section id="eventos" className="events">
          <Image src={PHOTOS.cena} alt="Un grupo brinda en una cena a la luz de las velas" fill sizes="100vw"/>
          <div className="wrap">
            <div className="events-text">
              <h2>Encuentros REALFACE</h2>
              <p>
                Estamos preparando encuentros en grupos pequeños: cenas, catas, paseos y visitas culturales.
                Quien se registre ahora será el primero en saber las fechas.
              </p>
              <a href="#registro" className="btn btn-burgundy">Únete a REALFACE</a>
            </div>
          </div>
        </section>

        {/* 8. PRECIO */}
        <section id="precio" className="band ivory">
          <div className="wrap narrow">
            <h2>Un precio claro, sin suscripción</h2>
            <dl className="prices">
              {PRICES.map(x => <div key={x.what}><dt>{x.what}</dt><dd>{x.price}</dd></div>)}
            </dl>
            <p className="note">Solo pagas cuando los dos habéis decidido conoceros. Lo que consumáis en la cita va aparte.</p>
          </div>
        </section>

        {/* 9. PREGUNTAS */}
        <section id="preguntas" className="band white">
          <div className="wrap narrow">
            <h2>Preguntas frecuentes</h2>
            <div className="faq">
              {FAQ.map(x => <details key={x.q}><summary>{x.q}</summary><p>{x.a}</p></details>)}
            </div>
          </div>
        </section>

        {/* 10. REGISTRO */}
        <section id="registro" className="band navy">
          <div className="wrap split split-form">
            <div>
              <h2>Empieza por tres datos</h2>
              <p className="lead">Tu correo, tu edad y tu situación. Nada más por ahora. Te avisaremos cuando puedas empezar.</p>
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

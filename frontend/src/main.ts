import './style.css'
import { setupPages } from './pages'

const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('No se encontró el contenedor principal de la página.')
}

app.innerHTML = `
  <header class="site-header">
    <div class="container header-content">
      <a class="brand" href="#inicio" aria-label="Deluxe Importadora TechnologyImport, ir al inicio">
        <img src="/LOGO%20TECNO%20IMPORT.png" alt="" />
        <span><strong>TECHNOLOGY IMPORT</strong><small>SOLUCIONES TECNOLÓGICAS</small></span>
      </a>
      <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Abrir menú">
        <span></span><span></span><span></span>
      </button>
      <nav class="site-nav" id="site-nav" aria-label="Navegación principal">
        <a href="#inicio"><span>01</span> Inicio</a>
        <a href="#nosotros"><span>02</span> Nosotros</a>
        <a href="#productos"><span>03</span> Productos</a>
        <a href="#servicios"><span>04</span> Servicios</a>
        <a class="nav-contact" href="#contacto">Solicitar cotización <span aria-hidden="true">↗</span></a>
      </nav>
    </div>
  </header>

  <main>
    <section class="hero section-dark" id="inicio">
      <div class="hero-grid"></div>
      <div class="container hero-content">
        <div class="hero-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> TECNOLOGÍA EDUCATIVA · SEGURIDAD · SUMINISTRO</p>
          <h1>Tecnología para educar, proteger y <span>crecer.</span></h1>
          <p class="hero-description">Comercializamos, importamos y distribuimos soluciones tecnológicas para organizaciones educativas, institucionales y empresariales.</p>
          <div class="hero-actions">
            <a class="button button-primary" href="#contacto">Solicitar cotización <span aria-hidden="true">↗</span></a>
            <a class="text-link" href="#productos">Conoce nuestras soluciones <span aria-hidden="true">↓</span></a>
          </div>
          <div class="hero-note"><span class="status-dot"></span> Un aliado para organizaciones públicas y privadas</div>
        </div>
        <div class="hero-visual" aria-label="Ilustración abstracta de tecnología y seguridad" role="img">
          <div class="visual-orbit orbit-one"></div>
          <div class="visual-orbit orbit-two"></div>
          <div class="visual-card">
            <div class="visual-card-top"><span class="visual-indicator"></span><span>SISTEMA PROTEGIDO</span><span class="visual-dots">•••</span></div>
            <div class="shield-mark">
              <svg viewBox="0 0 120 140" aria-hidden="true"><path d="M60 7 105 24v36c0 31-18 54-45 72C33 114 15 91 15 60V24L60 7Z"/><path class="shield-check" d="m41 68 13 13 27-29"/></svg>
            </div>
            <div class="visual-card-bottom"><span>TECNOLOGÍA CONFIABLE</span><span>01 / 05</span></div>
          </div>
          <div class="floating-chip chip-one"><span class="chip-icon">⌁</span> Conectividad</div>
          <div class="floating-chip chip-two"><span class="chip-icon">⌖</span> Seguridad</div>
          <div class="visual-caption">Soluciones que conectan<br />con lo que más importa.</div>
        </div>
      </div>
      <a class="scroll-cue" href="#nosotros"><span></span> Conoce nuestra empresa</a>
    </section>

    <section class="intro-strip" aria-label="Resumen de soluciones">
      <div class="container intro-strip-content">
        <p>Un aliado estratégico<br /><strong>para cada organización.</strong></p>
        <div class="strip-item"><span>01</span><div><strong>Tecnología educativa</strong><small>Integridad académica e investigación</small></div></div>
        <div class="strip-item"><span>02</span><div><strong>Seguridad institucional</strong><small>Protección, identificación y control</small></div></div>
        <div class="strip-item"><span>03</span><div><strong>Importación y suministro</strong><small>Equipos y componentes tecnológicos</small></div></div>
      </div>
    </section>

    <section class="about section-light section-pad" id="nosotros">
      <div class="container about-layout">
        <div class="section-heading">
          <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> 02 / NOSOTROS</p>
          <h2>Tecnología que abre <span>posibilidades.</span></h2>
        </div>
        <div class="about-copy">
          <p class="lead">DELUXE IMPORTADORA TECHNOLOGYIMPORT S.A.S. comercializa, importa y distribuye soluciones tecnológicas para el sector educativo, institucional y empresarial.</p>
          <p>Conectamos las necesidades de cada organización con herramientas educativas, sistemas de seguridad y abastecimiento tecnológico especializado.</p>
          <a class="text-link text-link-dark" href="#contacto">Conversemos sobre tu organización <span aria-hidden="true">↗</span></a>
        </div>
        <div class="values-grid">
          <article class="value-card">
            <span class="value-number">A</span>
            <h3>Nuestra misión</h3>
            <p>Proveer soluciones tecnológicas confiables que fortalezcan la educación, la seguridad y la gestión de las organizaciones.</p>
          </article>
          <article class="value-card value-card-accent">
            <span class="value-number">B</span>
            <h3>Nuestra visión</h3>
            <p>Consolidarnos como aliado estratégico en soluciones tecnológicas, educativas, de seguridad y abastecimiento.</p>
          </article>
        </div>
      </div>
    </section>

    <section class="products section-dark section-pad" id="productos">
      <div class="container">
        <div class="section-topline">
          <div class="section-heading">
            <p class="eyebrow"><span class="eyebrow-line"></span> 03 / PRODUCTOS</p>
            <h2>Tres líneas de negocio.<br /><span>Un aliado estratégico.</span></h2>
          </div>
          <p class="section-intro">Soluciones y suministros tecnológicos para universidades, centros educativos, instituciones y empresas.</p>
        </div>
        <div class="product-grid">
          <a class="product-card" href="#contacto">
            <span class="card-index">01 — TECNOLOGÍA EDUCATIVA</span>
            <div class="product-art art-computer"><div class="screen"><div></div><i></i></div><div class="screen-stand"></div></div>
            <h3>Integridad académica</h3><p>Sistemas antiplagio y herramientas para fortalecer la investigación y los procesos educativos.</p><span class="card-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="product-card" href="#contacto">
            <span class="card-index">02 — SEGURIDAD INSTITUCIONAL</span>
            <div class="product-art art-camera"><div class="camera-body"><i></i><b></b></div><div class="camera-mount"></div></div>
            <h3>Seguridad y gestión</h3><p>Equipos para protección, identificación y control en bibliotecas, centros educativos y empresas.</p><span class="card-arrow" aria-hidden="true">↗</span>
          </a>
          <a class="product-card" href="#contacto">
            <span class="card-index">03 — IMPORTACIÓN Y SUMINISTRO</span>
            <div class="product-art art-supply"><div class="supply-box supply-box-back"></div><div class="supply-box supply-box-front"><span>TECH</span></div><div class="supply-orbit"></div></div>
            <h3>Abastecimiento tecnológico</h3><p>Equipos, dispositivos, componentes eléctricos, repuestos y accesorios especializados.</p><span class="card-arrow" aria-hidden="true">↗</span>
          </a>
        </div>
        <div class="products-footer"><span>¿Tu organización necesita una solución o suministro específico?</span><a class="text-link" href="#contacto">Solicita una cotización <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>

    <section class="services section-light section-pad" id="servicios">
      <div class="container">
        <div class="section-topline services-heading">
          <div class="section-heading">
            <p class="eyebrow eyebrow-dark"><span class="eyebrow-line"></span> 04 / SERVICIOS</p>
            <h2>Soluciones para necesidades<br /><span>reales de cada sector.</span></h2>
          </div>
          <p class="section-intro">Acompañamos a organizaciones públicas y privadas en la selección de herramientas, sistemas y suministros tecnológicos.</p>
        </div>
        <div class="service-list">
          <article class="service-row"><span class="service-number">01</span><div class="service-symbol">⌘</div><div><h3>Tecnología para educación e investigación</h3><p>Sistemas antiplagio y herramientas tecnológicas para universidades, institutos y centros de formación.</p></div><a href="#contacto" aria-label="Consultar sobre tecnología educativa">↗</a></article>
          <article class="service-row"><span class="service-number">02</span><div class="service-symbol">⌖</div><div><h3>Seguridad electrónica</h3><p>Equipos y sistemas para la protección, identificación y control de espacios, recursos e instalaciones.</p></div><a href="#contacto" aria-label="Consultar sobre seguridad electrónica">↗</a></article>
          <article class="service-row"><span class="service-number">03</span><div class="service-symbol">⌁</div><div><h3>Soluciones institucionales</h3><p>Alternativas tecnológicas para bibliotecas, centros educativos, instituciones y empresas.</p></div><a href="#contacto" aria-label="Consultar sobre soluciones institucionales">↗</a></article>
          <article class="service-row"><span class="service-number">04</span><div class="service-symbol">◇</div><div><h3>Importación y suministro tecnológico</h3><p>Equipos, dispositivos, componentes, partes eléctricas, repuestos y accesorios especializados.</p></div><a href="#contacto" aria-label="Consultar sobre importación y suministro tecnológico">↗</a></article>
        </div>
      </div>
    </section>

    <section class="contact section-dark section-pad" id="contacto">
      <div class="container contact-layout">
        <div class="contact-copy">
          <p class="eyebrow"><span class="eyebrow-line"></span> 05 / CONTACTO</p>
          <h2>Abastece tu proyecto<br />con el aliado <span>adecuado.</span></h2>
          <p>Cuéntanos qué necesita tu organización y solicita una cotización para productos, soluciones educativas o seguridad institucional.</p>
          <div class="contact-options">
            <a href="https://w.app/b9p0cl" target="_blank" rel="noreferrer"><span class="contact-option-icon">↗</span><span><small>WHATSAPP</small><strong>Iniciar una conversación</strong></span><span class="option-arrow">↗</span></a>
            <a href="mailto:deluxeimport26@gmail.com"><span class="contact-option-icon">@</span><span><small>CORREO EMPRESARIAL</small><strong>deluxeimport26@gmail.com</strong></span><span class="option-arrow">↗</span></a>
          </div>
        </div>
        <form class="contact-form" id="contact-form">
          <div class="form-heading"><span>SOLICITA UNA COTIZACIÓN</span><span class="form-step">01 — 04</span></div>
          <label for="name">Nombre de contacto</label>
          <input id="name" name="name" type="text" autocomplete="name" placeholder="Tu nombre" required />
          <label for="organization">Institución u organización</label>
          <input id="organization" name="organization" type="text" autocomplete="organization" placeholder="Nombre de tu organización" />
          <label for="email">¿A qué correo te respondemos?</label>
          <input id="email" name="email" type="email" autocomplete="email" placeholder="nombre@empresa.com" required />
          <label for="business-line">Línea de interés</label>
          <select id="business-line" name="business-line" required>
            <option value="" disabled selected>Selecciona una solución</option>
            <option>Tecnología educativa y sistemas antiplagio</option>
            <option>Seguridad electrónica y soluciones institucionales</option>
            <option>Importación y suministro tecnológico</option>
            <option>Otra consulta</option>
          </select>
          <label for="message">¿Qué necesita tu organización?</label>
          <textarea id="message" name="message" rows="3" placeholder="Cuéntanos qué productos o soluciones buscas..." required></textarea>
          <button class="button button-primary form-submit" type="submit">Enviar solicitud <span aria-hidden="true">↗</span></button>
          <p class="form-note" id="form-note">Se abrirá tu correo para que puedas revisar y enviar tu mensaje.</p>
        </form>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-content">
      <a class="footer-brand" href="#inicio" aria-label="Deluxe Importadora TechnologyImport, volver al inicio"><img src="/LOGO%20TECNO%20SAS.png" alt="Logo de TechnologyImport S.A.S." /></a>
      <div class="footer-company"><strong>DELUXE IMPORTADORA TECHNOLOGYIMPORT S.A.S.</strong><span>Santo Domingo, Ecuador</span><a href="mailto:deluxeimport26@gmail.com">deluxeimport26@gmail.com</a></div>
      <div class="footer-socials" aria-label="Redes sociales">
        <span aria-label="Facebook"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 21v-8.2h2.8l.4-3.2h-3.2v-2c0-.9.3-1.6 1.6-1.6H17V3.1c-.4-.1-1.4-.1-2.6-.1-2.6 0-4.4 1.6-4.4 4.5v2.1H7v3.2h3V21h3.5Z"/></svg></span>
        <span aria-label="Instagram"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.2" y="3.2" width="17.6" height="17.6" rx="5"/><circle cx="12" cy="12" r="4.1"/><circle class="social-dot" cx="17.6" cy="6.8" r="1"/></svg></span>
        <span aria-label="TikTok"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.7 3h-3.4v11.2a2.4 2.4 0 1 1-2.1-2.4V8.4a6 6 0 1 0 5.5 6V8.7a8.3 8.3 0 0 0 4.6 1.4V6.7a4.9 4.9 0 0 1-4.6-3.7Z"/></svg></span>
      </div>
      <a href="#inicio" class="back-top">Volver arriba ↑</a>
      <small>© ${new Date().getFullYear()} Deluxe Importadora TechnologyImport S.A.S. Todos los derechos reservados.</small>
    </div>
  </footer>
  <a class="whatsapp-float" href="https://w.app/b9p0cl" target="_blank" rel="noreferrer" aria-label="Escríbenos por WhatsApp">
    <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3.2A12.6 12.6 0 0 0 5.2 22.3L3.5 28.5l6.4-1.7A12.7 12.7 0 1 0 16 3.2Zm0 22.9c-1.9 0-3.7-.5-5.3-1.5l-.4-.2-3.8 1 1-3.7-.2-.4A10.2 10.2 0 1 1 16 26.1Zm5.6-7.7c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6.1-.1.3-.3.4-.5.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>
  </a>
`

setupPages(app)

const menuToggle = document.querySelector<HTMLButtonElement>('.menu-toggle')
const navigation = document.querySelector<HTMLElement>('.site-nav')

menuToggle?.addEventListener('click', () => {
  const isExpanded = menuToggle.getAttribute('aria-expanded') === 'true'
  menuToggle.setAttribute('aria-expanded', String(!isExpanded))
  menuToggle.setAttribute('aria-label', isExpanded ? 'Abrir menú' : 'Cerrar menú')
  navigation?.classList.toggle('is-open', !isExpanded)
})

navigation?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    menuToggle?.setAttribute('aria-expanded', 'false')
    menuToggle?.setAttribute('aria-label', 'Abrir menú')
    navigation.classList.remove('is-open')
  })
})

document.querySelector<HTMLFormElement>('#contact-form')?.addEventListener('submit', (event) => {
  event.preventDefault()
  const form = event.currentTarget as HTMLFormElement
  const formData = new FormData(form)
  const subject = encodeURIComponent(`Solicitud de cotización - ${formData.get('name')}`)
  const body = encodeURIComponent(
    `Nombre: ${formData.get('name')}\nOrganización: ${formData.get('organization') || 'No especificada'}\nCorreo: ${formData.get('email')}\nLínea de interés: ${formData.get('business-line')}\n\nNecesidad:\n${formData.get('message')}`,
  )

  window.location.href = `mailto:deluxeimport26@gmail.com?subject=${subject}&body=${body}`
})

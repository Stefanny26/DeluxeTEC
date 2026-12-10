type BusinessLine = {
  path: string
  title: string
  label: string
  description: string
  points: string[]
  interest: string
}

const businessLines: BusinessLine[] = [
  {
    path: '/soluciones/tecnologia-educativa',
    title: 'Tecnología educativa',
    label: 'EDUCACIÓN E INVESTIGACIÓN',
    description: 'Herramientas tecnológicas y sistemas antiplagio orientados a fortalecer la integridad académica, la investigación y los procesos educativos.',
    points: ['Sistemas antiplagio', 'Herramientas para la integridad académica', 'Soluciones para universidades, institutos y centros de formación'],
    interest: 'Tecnología educativa y sistemas antiplagio',
  },
  {
    path: '/soluciones/seguridad-institucional',
    title: 'Seguridad electrónica y soluciones institucionales',
    label: 'PROTECCIÓN Y GESTIÓN',
    description: 'Equipos y sistemas tecnológicos para la protección, identificación, control y gestión de espacios, recursos e instalaciones.',
    points: ['Seguridad electrónica', 'Identificación y control de espacios', 'Soluciones para bibliotecas, centros educativos y empresas'],
    interest: 'Seguridad electrónica y soluciones institucionales',
  },
  {
    path: '/soluciones/importacion-suministro',
    title: 'Importación y suministro tecnológico',
    label: 'ABASTECIMIENTO ESPECIALIZADO',
    description: 'Importación y comercialización de equipos, dispositivos y componentes para las necesidades tecnológicas de cada organización.',
    points: ['Equipos y dispositivos tecnológicos', 'Partes y componentes eléctricos', 'Repuestos, accesorios y equipamiento especializado'],
    interest: 'Importación y suministro tecnológico',
  },
]

const routes: Record<string, { section: string; title: string }> = {
  '/': { section: 'inicio', title: 'Inicio' },
  '/nosotros': { section: 'nosotros', title: 'Nosotros' },
  '/productos': { section: 'productos', title: 'Productos' },
  '/servicios': { section: 'servicios', title: 'Servicios' },
  '/contacto': { section: 'contacto', title: 'Contacto y cotizaciones' },
}

function detailPage(line: BusinessLine): string {
  const contactUrl = `/contacto?linea=${encodeURIComponent(line.interest)}`
  return `
    <section class="detail-page section-dark section-pad">
      <div class="container detail-layout">
        <div>
          <a class="detail-back" href="/productos">← Volver a productos</a>
          <p class="eyebrow"><span class="eyebrow-line"></span> ${line.label}</p>
          <h1>${line.title}</h1>
          <p class="detail-description">${line.description}</p>
          <a class="button button-primary" href="${contactUrl}">Solicitar cotización <span aria-hidden="true">↗</span></a>
        </div>
        <div class="detail-panel">
          <p class="eyebrow"><span class="eyebrow-line"></span> NUESTRAS SOLUCIONES</p>
          <h2>Una respuesta para cada necesidad.</h2>
          <ul>${line.points.map((point) => `<li><span aria-hidden="true">↗</span>${point}</li>`).join('')}</ul>
          <p>Cuéntanos sobre tu proyecto y conversemos sobre la solución que tu organización necesita.</p>
        </div>
      </div>
    </section>`
}

export function setupPages(app: HTMLDivElement): void {
  const legacyPaths: Record<string, string> = {
    '#inicio': '/', '#nosotros': '/nosotros', '#productos': '/productos',
    '#servicios': '/servicios', '#contacto': '/contacto',
  }
  if (location.pathname === '/' && location.hash in legacyPaths) {
    history.replaceState(null, '', legacyPaths[location.hash])
  }

  app.querySelectorAll<HTMLAnchorElement>('a[href^="#"]').forEach((link) => {
    if (link.classList.contains('back-top')) {
      link.href = '#top'
      return
    }
    const destination = legacyPaths[link.getAttribute('href') || '']
    if (destination) link.href = destination
  })
  app.querySelector<HTMLElement>('.site-header')?.setAttribute('id', 'top')

  app.querySelectorAll<HTMLAnchorElement>('.product-card').forEach((link, index) => {
    link.href = businessLines[index].path
    link.setAttribute('aria-label', `Conocer ${businessLines[index].title}`)
  })
  const serviceDestinations = [businessLines[0], businessLines[1], businessLines[1], businessLines[2]]
  app.querySelectorAll<HTMLAnchorElement>('.service-row > a').forEach((link, index) => {
    link.href = serviceDestinations[index].path
  })

  const path = location.pathname.replace(/\/$/, '') || '/'
  const route = routes[path]
  const line = businessLines.find((item) => item.path === path)
  const main = app.querySelector<HTMLElement>('main')
  if (!main) return

  if (route) {
    main.querySelectorAll<HTMLElement>(':scope > section').forEach((section) => {
      const isHomeStrip = route.section === 'inicio' && section.classList.contains('intro-strip')
      if (section.id !== route.section && !isHomeStrip) section.remove()
    })
    if (route.section !== 'inicio') {
      const heading = main.querySelector('h2')
      if (heading) {
        const pageHeading = document.createElement('h1')
        pageHeading.innerHTML = heading.innerHTML
        heading.replaceWith(pageHeading)
      }
    }
    document.title = `${route.title} | Deluxe Importadora TechnologyImport S.A.S.`
  } else if (line) {
    main.innerHTML = detailPage(line)
    document.title = `${line.title} | Deluxe Importadora TechnologyImport S.A.S.`
  } else {
    main.innerHTML = `<section class="detail-page section-dark section-pad"><div class="container"><p class="eyebrow"><span class="eyebrow-line"></span> PÁGINA NO ENCONTRADA</p><h1>Esta página no está disponible.</h1><p class="detail-description">Explora nuestras soluciones o vuelve al inicio.</p><a class="button button-primary" href="/">Volver al inicio <span aria-hidden="true">↗</span></a></div></section>`
    document.title = 'Página no encontrada | Deluxe Importadora TechnologyImport S.A.S.'
  }

  const activePath = line ? '/productos' : path
  app.querySelectorAll<HTMLAnchorElement>('.site-nav a').forEach((link) => {
    if (new URL(link.href).pathname === activePath) link.setAttribute('aria-current', 'page')
  })

  const interest = new URLSearchParams(location.search).get('linea')
  const select = app.querySelector<HTMLSelectElement>('#business-line')
  if (interest && select && Array.from(select.options).some((option) => option.value === interest)) {
    select.value = interest
  }
}

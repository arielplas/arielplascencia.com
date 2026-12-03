export const LOCALES = ['en', 'es'] as const
export type Locale = (typeof LOCALES)[number]

/** Path of each locale's page. English is the default at the root. */
export const LOCALE_PATH: Record<Locale, string> = { en: '/', es: '/es/' }

export type BrandId = 'perro' | 'whatthecode' | 'tepache' | 'shift' | 'teamstation' | 'duckstore'

export interface Logo {
  /** Path under public/. */
  src: string
  /** Intrinsic size, so the image reserves its box before it loads. */
  width: number
  height: number
  /** Rendered height in px; the width follows the aspect ratio. */
  displayHeight: number
}

export interface Brand {
  id: BrandId
  name: string
  /** Without a logo the brand is set as a text wordmark. */
  logo?: Logo
}

/** Facts that read the same in every language. */
export interface Site {
  name: string
  /** Under the name in an article's byline and in the structured data; the same in every language. */
  role: string
  siteUrl: string
  email: string
  linkedin: string
  github: string
  centavosUrl: string
  /** The day the home page last changed (YYYY-MM-DD), for the sitemap's lastmod. */
  updated: string
  /**
   * Google Search Console's HTML-tag token (the `content` value only). Not needed when the
   * domain is verified with a DNS TXT record instead.
   */
  googleSiteVerification?: string
  brands: Brand[]
}

export interface Stat {
  value: string
  label: string
}

export interface Service {
  /** Who it is for, shown as the small tag. */
  audience: string
  /** The problem in the client's words. */
  quote: string
  answer: string
}

/** Every visible string, per language. `es` must have the same shape as `en` (see the test). */
export interface Copy {
  meta: {
    title: string
    description: string
    ogTitle: string
    ogDescription: string
    /** Share image under public/, 1200×630. */
    ogImage: string
    ogImageAlt: string
    /** Open Graph locale, e.g. en_US. */
    ogLocale: string
  }
  skipLink: string
  /** Screen-reader note on links that open in a new tab, with a leading space. */
  newTab: string
  /**
   * The backup card an email button shows while it opens the mail app: the address is copied,
   * in case no mail app is set up.
   */
  emailToast: {
    copied: string
    /** What to do if the mail app did not open. */
    hint: string
    /** Copies the address again; a mailto: retry does nothing without a mail app. */
    copyAgain: string
    close: string
    /** Subject line pre-filled in the mail app. */
    subject: string
  }
  nav: {
    label: string
    services: string
    work: string
    process: string
    blog: string
    language: string
    cta: string
  }
  hero: {
    eyebrow: string
    titleLead: string
    titleAccent: string
    body: string
    bodyStrong: string
    primaryCta: string
    secondaryCta: string
    openTo: string
    engagements: string[]
    facts: string
  }
  brands: {
    title: string
    /** Small line under a brand's logo, e.g. a former name. */
    captions: Partial<Record<BrandId, string>>
  }
  services: {
    title: string
    items: Service[]
  }
  work: {
    title: string
    centavos: {
      eyebrow: string
      body: string
      stats: Stat[]
      link: string
    }
    /** The Claude conversation, played step by step by enhance.ts. Kept in Spanish in both
     *  languages: it is what Centavos users actually type. */
    chat: {
      label: string
      user: string
      tool: string
      reply: string
      photo: string
      photoReply: string
      caption: string
    }
  }
  process: {
    title: string
    step: string
    steps: string[]
    note: string
  }
  /**
   * The strings around the articles: their section on the home page, the list at /blog/ and
   * the frame of an article page. The articles themselves live in src/articles.
   */
  blog: {
    /** Section title on the home page and the h1 of the list. */
    title: string
    intro: string
    metaTitle: string
    metaDescription: string
    /** Link from the home page to the full list. */
    all: string
    /** Heading over the other articles at the end of an article. */
    more: string
    /** Before the date of an article that was revised after publishing. */
    updated: string
    authorLabel: string
    authorBio: string
    /** Link from the author box to the home page. */
    authorLink: string
    /** Label of the card that holds the article's opening answer. */
    answerLabel: string
    /** Label of the list of an article's sections. */
    tocLabel: string
    /** After the reading time in the byline: "6 min read". */
    minRead: string
  }
  contact: {
    titleLead: string
    titleTail: string
    linkedin: string
  }
  footer: {
    location: string
  }
}

export const site: Site = {
  name: 'Ariel Plascencia',
  role: 'Senior Product Engineer',
  siteUrl: 'https://arielplascencia.com',
  email: 'imariel2d@gmail.com',
  linkedin: 'https://www.linkedin.com/in/arielplascencia/',
  github: 'https://github.com/arielplas',
  centavosUrl: 'https://centavos.mx/',
  updated: '2026-12-02',
  brands: [
    {
      id: 'perro',
      name: 'Perro Café',
      logo: { src: '/brands/perro-cafe.svg', width: 1152, height: 155, displayHeight: 22 },
    },
    // Guaostudio's new name. TODO(ariel): add the WT[C] logo file; until then it is a wordmark.
    { id: 'whatthecode', name: 'What The Code' },
    {
      id: 'tepache',
      name: 'Tepache Labs',
      logo: { src: '/brands/tepache-labs.webp', width: 78, height: 128, displayHeight: 72 },
    },
    {
      id: 'shift',
      name: 'The Shift Network',
      logo: { src: '/brands/shift-network.webp', width: 172, height: 120, displayHeight: 56 },
    },
    {
      id: 'teamstation',
      name: 'TeamStation',
      logo: { src: '/brands/teamstation.svg', width: 120, height: 120, displayHeight: 44 },
    },
    {
      id: 'duckstore',
      name: 'Duckstore',
      logo: { src: '/brands/duckstore.webp', width: 160, height: 160, displayHeight: 76 },
    },
  ],
}

const en: Copy = {
  meta: {
    title: 'Ariel Plascencia — Senior Product Engineer, web, mobile & AI',
    // Under ~155 characters, or Google cuts it off in results (a test checks).
    description:
      'Senior Product Engineer for web, mobile and AI. I turn ideas into launched products, then wire in the AI. Projects, contracts or full-time.',
    ogTitle: 'Ariel Plascencia — Your idea, shipped.',
    ogDescription:
      'Senior Product Engineer for web, mobile and AI. I build the whole product, then wire in the AI.',
    ogImage: '/og.png',
    ogImageAlt:
      'Ariel Plascencia: Your idea, shipped. Senior Product Engineer for web, mobile and AI.',
    ogLocale: 'en_US',
  },
  skipLink: 'Skip to content',
  newTab: ' (opens in a new tab)',
  emailToast: {
    copied: 'Email copied',
    hint: 'Mail app didn’t open? Paste the email wherever you write, or message me on LinkedIn.',
    copyAgain: 'Copy email',
    close: 'Close',
    subject: 'Project idea',
  },
  nav: {
    label: 'Main',
    services: 'Services',
    work: 'Work',
    process: 'How it works',
    blog: 'Blog',
    language: 'Language',
    cta: "Let's build",
  },
  hero: {
    eyebrow: 'Senior Product Engineer · Web, mobile & AI',
    titleLead: 'Your idea,',
    titleAccent: 'shipped.',
    body: 'I’m Ariel. I turn ideas into launched web and mobile products, then wire in the AI.',
    bodyStrong: 'No team needed. Just me.',
    primaryCta: 'Pitch me your idea',
    secondaryCta: 'LinkedIn',
    openTo: 'Open to',
    engagements: ['Fixed-scope projects', 'Ongoing contracts', 'Full-time roles'],
    facts:
      'Hermosillo, MX · Remote on Pacific time · English C2 · US contractor, no sponsorship needed',
  },
  brands: {
    title: 'Brands that trusted me',
    captions: { whatthecode: 'formerly Guaostudio', teamstation: 'formerly Framework Science' },
  },
  services: {
    title: 'Problems I solve',
    items: [
      {
        audience: 'Founders',
        quote: 'I have an idea, no tech team.',
        answer: 'I build the whole thing: web or mobile app, backend, payments, analytics, launch.',
      },
      {
        audience: 'Product teams',
        quote: 'We need AI in our product.',
        answer:
          'LLM features, Claude and MCP integrations, chat and photo input your users actually touch.',
      },
      {
        audience: 'Businesses',
        quote: 'My team drowns in busywork.',
        answer: 'AI tools that take repetitive writing, data entry and copy-paste off their plate.',
      },
      {
        audience: 'US teams',
        quote: 'We need another engineer.',
        answer: '7 years shipping product. Pacific-time hours, English C2, no sponsorship needed.',
      },
    ],
  },
  work: {
    title: 'Receipts',
    centavos: {
      eyebrow: 'My own product · Built solo',
      body: 'A personal-finance app I designed, built and launched on my own. People log expenses by chatting with Claude or sending a receipt photo, through an MCP server I wrote.',
      stats: [
        { value: '100+', label: 'users' },
        { value: '25→43%', label: 'activation after one fix' },
        { value: 'Live', label: 'with paying subscribers' },
      ],
      link: 'centavos.mx',
    },
    chat: {
      label: 'Example: logging an expense in Centavos by chatting with Claude',
      user: 'Anota 35 en café',
      tool: 'Saved to Centavos',
      reply: 'Listo: 35 en Café.',
      photo: 'ticket.jpg',
      photoReply: 'Listo, leí el ticket y guardé el gasto.',
      caption: 'Claude + Centavos MCP: by chat or by receipt photo',
    },
  },
  process: {
    title: 'Three steps. No fluff',
    step: 'Step',
    steps: ['You tell me the problem.', 'I send a scope and a quote.', 'I build it. It ships.'],
    note: 'No price list. Every project is different, so I quote yours.',
  },
  blog: {
    title: 'Straight answers',
    intro:
      'What founders and teams ask before they build anything, answered the way I would on a call. No fluff, no sales pitch.',
    metaTitle: 'Blog: straight answers on building products and AI',
    metaDescription:
      'Plain answers for founders and teams: what to do with an app idea, when to add AI or an MCP server, what to automate and who to hire.',
    all: 'All articles',
    more: 'Keep reading',
    updated: 'Updated',
    authorLabel: 'Written by',
    authorBio:
      'Senior Product Engineer. I build web and mobile products end to end, then wire in the AI. Centavos, my own app, is live with paying subscribers.',
    authorLink: 'See what I build',
    answerLabel: 'The short answer',
    tocLabel: 'On this page',
    minRead: 'min read',
  },
  contact: {
    titleLead: 'Stop planning.',
    titleTail: 'Start shipping.',
    linkedin: 'Message me on LinkedIn',
  },
  footer: {
    location: 'Hermosillo, Sonora, MX',
  },
}

// Spanish is written without gendered self-references ("por mi cuenta"), and the job title
// stays in English ("Senior Product Engineer"), as is usual in Mexican tech; both leave the
// gendered forms to Ariel.
const es: Copy = {
  meta: {
    title: 'Ariel Plascencia — Senior Product Engineer, web, móvil e IA',
    description:
      'Senior Product Engineer: web, móvil e IA. Convierto ideas en productos lanzados y les conecto la IA. Proyectos, contratos o tiempo completo, remoto.',
    ogTitle: 'Ariel Plascencia — Tu idea, lanzada.',
    ogDescription:
      'Senior Product Engineer: web, móvil e IA. Construyo el producto completo y luego le conecto la IA.',
    ogImage: '/og-es.png',
    ogImageAlt: 'Ariel Plascencia: Tu idea, lanzada. Senior Product Engineer: web, móvil e IA.',
    ogLocale: 'es_MX',
  },
  skipLink: 'Saltar al contenido',
  newTab: ' (se abre en una pestaña nueva)',
  emailToast: {
    copied: 'Correo copiado',
    hint: '¿No se abrió tu app de correo? Pega el correo donde escribas, o escríbeme por LinkedIn.',
    copyAgain: 'Copiar correo',
    close: 'Cerrar',
    subject: 'Idea de proyecto',
  },
  nav: {
    label: 'Principal',
    services: 'Servicios',
    work: 'Trabajo',
    process: 'Cómo trabajo',
    blog: 'Blog',
    language: 'Idioma',
    cta: 'Construyamos',
  },
  hero: {
    eyebrow: 'Senior Product Engineer · Web, móvil e IA',
    titleLead: 'Tu idea,',
    titleAccent: 'lanzada.',
    body: 'Soy Ariel. Convierto ideas en productos web y móviles ya lanzados, y luego les conecto la IA.',
    bodyStrong: 'Sin armar equipo. Solo yo.',
    primaryCta: 'Cuéntame tu idea',
    secondaryCta: 'LinkedIn',
    openTo: 'Disponible para',
    engagements: ['Proyectos de alcance fijo', 'Contratos continuos', 'Puestos de tiempo completo'],
    facts:
      'Hermosillo, MX · Remoto en horario del Pacífico · Inglés C2 · Contratista para EE. UU., sin patrocinio de visa',
  },
  brands: {
    title: 'Marcas que confiaron en mí',
    captions: { whatthecode: 'antes Guaostudio', teamstation: 'antes Framework Science' },
  },
  services: {
    title: 'Problemas que resuelvo',
    items: [
      {
        audience: 'Fundadores',
        quote: 'Tengo una idea, pero no tengo equipo técnico.',
        answer: 'Construyo todo: app web o móvil, backend, pagos, analítica y el lanzamiento.',
      },
      {
        audience: 'Equipos de producto',
        quote: 'Necesitamos IA en nuestro producto.',
        answer:
          'Funciones con LLMs, integraciones con Claude y MCP, entrada por chat y por foto que tus usuarios sí usan.',
      },
      {
        audience: 'Negocios',
        quote: 'Mi equipo se ahoga en trabajo repetitivo.',
        answer:
          'Herramientas con IA que le quitan de encima la redacción repetitiva, la captura de datos y el copiar y pegar.',
      },
      {
        audience: 'Equipos en EE. UU.',
        quote: 'Necesitamos otra persona en ingeniería.',
        answer:
          '7 años lanzando producto. Horario del Pacífico, inglés C2, sin patrocinio de visa.',
      },
    ],
  },
  work: {
    title: 'Pruebas',
    centavos: {
      eyebrow: 'Mi propio producto · Hecho por mi cuenta',
      body: 'Una app de finanzas personales que diseñé, construí y lancé por mi cuenta. La gente registra sus gastos platicando con Claude o mandando la foto de un ticket, gracias a un servidor MCP que escribí.',
      stats: [
        { value: '100+', label: 'usuarios' },
        { value: '25→43%', label: 'de activación tras un solo cambio' },
        { value: 'En vivo', label: 'con suscriptores que pagan' },
      ],
      link: 'centavos.mx',
    },
    chat: {
      label: 'Ejemplo: registrar un gasto en Centavos platicando con Claude',
      user: 'Anota 35 en café',
      tool: 'Guardado en Centavos',
      reply: 'Listo: 35 en Café.',
      photo: 'ticket.jpg',
      photoReply: 'Listo, leí el ticket y guardé el gasto.',
      caption: 'Claude + MCP de Centavos: por chat o con foto del ticket',
    },
  },
  process: {
    title: 'Tres pasos. Sin rodeos',
    step: 'Paso',
    steps: [
      'Me cuentas el problema.',
      'Te mando alcance y cotización.',
      'Lo construyo. Sale a producción.',
    ],
    note: 'Sin lista de precios. Cada proyecto es distinto, así que cotizo el tuyo.',
  },
  blog: {
    title: 'Respuestas directas',
    intro:
      'Lo que fundadores y equipos se preguntan antes de construir algo, respondido como lo haría en una llamada. Sin rodeos y sin discurso de ventas.',
    metaTitle: 'Blog: respuestas directas sobre producto e IA',
    metaDescription:
      'Respuestas claras para fundadores y equipos: qué hacer con tu idea de app, cuándo sumar IA o un servidor MCP, qué automatizar y a quién contratar.',
    all: 'Todos los artículos',
    more: 'Sigue leyendo',
    updated: 'Actualizado',
    authorLabel: 'Escrito por',
    authorBio:
      'Senior Product Engineer. Construyo productos web y móviles de principio a fin y luego les conecto la IA. Centavos, mi propia app, está en vivo y tiene suscriptores que pagan.',
    authorLink: 'Mira lo que construyo',
    answerLabel: 'La respuesta corta',
    tocLabel: 'En esta página',
    minRead: 'min de lectura',
  },
  contact: {
    titleLead: 'Deja de planear.',
    titleTail: 'Empieza a lanzar.',
    linkedin: 'Escríbeme por LinkedIn',
  },
  footer: {
    location: 'Hermosillo, Sonora, MX',
  },
}

export const copy: Record<Locale, Copy> = { en, es }

/** Absolute URL of a locale's page. */
export const pageUrl = (locale: Locale) => `${site.siteUrl}${LOCALE_PATH[locale]}`

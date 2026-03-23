// ============================================================================
// MASTER I18N FILE - Todas as traduções do portfolio
// ============================================================================

export type Locale = "pt" | "en" | "es";

// ============================================================================
// ACCESSIBILITY LABELS (ARIA, Skip Links, Screen Reader)
// ============================================================================

export const A11Y_LABELS = {
  pt: {
    skipToContent: "Pular para o conteúdo principal",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    mobileNavigation: "Navegação móvel",
    toggleTheme: "Alternar tema",
    currentTheme: "Tema atual",
    lightMode: "Modo claro",
    darkMode: "Modo escuro",
  },
  en: {
    skipToContent: "Skip to main content",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mobileNavigation: "Mobile navigation",
    toggleTheme: "Toggle theme",
    currentTheme: "Current theme",
    lightMode: "Light mode",
    darkMode: "Dark mode",
  },
  es: {
    skipToContent: "Saltar al contenido principal",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    mobileNavigation: "Navegación móvil",
    toggleTheme: "Cambiar tema",
    currentTheme: "Tema actual",
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",
  },
} as const;

// ============================================================================
// UI LABELS (Header, Buttons, Common)
// ============================================================================

export const UI_LABELS = {
  pt: {
    getInTouch: "Entre em contato",
    viewAll: (count: number) => `Ver todos (${count})`,
    showFeatured: "Mostrar destaques",
    scroll: "Scroll",
    toggleTheme: "Alternar tema",
    lightMode: "Modo claro",
    darkMode: "Modo escuro",
    switchToLight: "Mudar para modo claro",
    switchToDark: "Mudar para modo escuro",
  },
  en: {
    getInTouch: "Get in touch",
    viewAll: (count: number) => `View all (${count})`,
    showFeatured: "Show featured",
    scroll: "Scroll",
    toggleTheme: "Toggle theme",
    lightMode: "Light mode",
    darkMode: "Dark mode",
    switchToLight: "Switch to light mode",
    switchToDark: "Switch to dark mode",
  },
  es: {
    getInTouch: "Contáctame",
    viewAll: (count: number) => `Ver todos (${count})`,
    showFeatured: "Mostrar destacados",
    scroll: "Desplazar",
    toggleTheme: "Cambiar tema",
    lightMode: "Modo claro",
    darkMode: "Modo oscuro",
    switchToLight: "Cambiar a modo claro",
    switchToDark: "Cambiar a modo oscuro",
  },
} as const;

// ============================================================================
// NAVIGATION
// ============================================================================

export const NAV_LABELS = {
  pt: {
    tech: "Tecnologia",
    projects: "Projetos",
    contact: "Contato",
  },
  en: {
    tech: "Tech",
    projects: "Projects",
    contact: "Contact",
  },
  es: {
    tech: "Tecnología",
    projects: "Proyectos",
    contact: "Contacto",
  },
} as const;

// ============================================================================
// SOCIAL LINKS
// ============================================================================

export const SOCIAL_LABELS = {
  pt: {
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  en: {
    github: "GitHub",
    linkedin: "LinkedIn",
  },
  es: {
    github: "GitHub",
    linkedin: "LinkedIn",
  },
} as const;

// ============================================================================
// HERO SECTION
// ============================================================================

export const HERO_CONTENT = {
  pt: {
    greeting: "Olá, eu sou",
    name: "Renan Fochetto",
    title: "Desenvolvedor Front-End",
    description:
      "Eu projeto, construo e melhoro interfaces de usuário para aplicações web e mobile, com foco em",
    keywords: ["performance", "acessibilidade", "design"],
  },
  en: {
    greeting: "Hi, I'm",
    name: "Renan Fochetto",
    title: "Front-End Developer",
    description:
      "I design, build, and improve user interfaces for web and mobile applications, focusing on",
    keywords: ["performance", "accessibility", "design"],
  },
  es: {
    greeting: "Hola, soy",
    name: "Renan Fochetto",
    title: "Desarrollador Front-End",
    description:
      "Diseño, construyo y mejoro interfaces de usuario para aplicaciones web y móviles, enfocándome en",
    keywords: ["rendimiento", "accesibilidad", "diseño"],
  },
} as const;

// ============================================================================
// TECHNOLOGY SECTION
// ============================================================================

export const TECH_CONTENT = {
  pt: {
    tag: "// Tecnologia",
    title: "A tecnologia",
    titleHighlight: "por trás do trabalho",
    subtitle:
      "Um conjunto selecionado de linguagens, frameworks e ferramentas que uso para construir aplicações performáticas, acessíveis e bem projetadas.",
  },
  en: {
    tag: "// Technology",
    title: "The tech",
    titleHighlight: "behind the work",
    subtitle:
      "A curated set of languages, frameworks, and tools I use to build performant, accessible, and well-designed applications.",
  },
  es: {
    tag: "// Tecnología",
    title: "La tecnología",
    titleHighlight: "detrás del trabajo",
    subtitle:
      "Un conjunto seleccionado de lenguajes, frameworks y herramientas que uso para construir aplicaciones eficientes, accesibles y bien diseñadas.",
  },
} as const;

// ============================================================================
// PROJECTS SECTION
// ============================================================================

export const PROJECTS_CONTENT = {
  pt: {
    tag: "// Projetos",
    title: "Da ideia",
    titleHighlight: "à produção",
    subtitle:
      "Trabalhos que entreguei, combinando performance, acessibilidade e design.",
  },
  en: {
    tag: "// Projects",
    title: "From idea",
    titleHighlight: "to production",
    subtitle:
      "Work I've shipped, combining performance, accessibility, and design.",
  },
  es: {
    tag: "// Proyectos",
    title: "De la idea",
    titleHighlight: "a la producción",
    subtitle:
      "Trabajos que he entregado, combinando rendimiento, accesibilidad y diseño.",
  },
} as const;

// ============================================================================
// CONTACT SECTION
// ============================================================================

export const CONTACT_CONTENT = {
  pt: {
    tag: "// Contato",
    title: "Vamos construir algo",
    titleHighlight: "incrível juntos",
    subtitle:
      "Estou sempre aberto para discutir novos projetos, ideias criativas ou oportunidades de fazer parte da sua visão.",
    email: {
      label: "Email",
      address: "self@renanfochetto.dev",
      subtext: "Me mande uma mensagem quando quiser",
    },
    status: {
      label: "Status",
      text: "Aberto a novos projetos",
      subtext: "Freelance & oportunidades full-time",
    },
    social: {
      text: "Me encontre nas redes sociais",
    },
  },
  en: {
    tag: "// Contact",
    title: "Let's build something",
    titleHighlight: "great together",
    subtitle:
      "I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.",
    email: {
      label: "Email",
      address: "self@renanfochetto.dev",
      subtext: "Drop me a line anytime",
    },
    status: {
      label: "Status",
      text: "Open to new projects",
      subtext: "Freelance & full-time opportunities",
    },
    social: {
      text: "Find me on social media",
    },
  },
  es: {
    tag: "// Contacto",
    title: "Construyamos algo",
    titleHighlight: "increíble juntos",
    subtitle:
      "Siempre estoy abierto a discutir nuevos proyectos, ideas creativas u oportunidades para ser parte de tu visión.",
    email: {
      label: "Email",
      address: "self@renanfochetto.dev",
      subtext: "Escríbeme cuando quieras",
    },
    status: {
      label: "Estado",
      text: "Abierto a nuevos proyectos",
      subtext: "Freelance & oportunidades full-time",
    },
    social: {
      text: "Encuéntrame en redes sociales",
    },
  },
} as const;

// ============================================================================
// PROJECT DESCRIPTIONS (títulos mantidos originais, apenas descrições traduzidas)
// ============================================================================

export const PROJECT_DESCRIPTIONS = {
  pt: {
    caiofochetto:
      "Reimaginando como profissionais se apresentam. Quebrando o molde de currículos estáticos com um portfólio dinâmico que mostra expertise em marketing através de design, storytelling e padrões web modernos.",
    tratotech:
      "Começou como um projeto de aprendizado de Redux, evoluiu para uma plataforma de e-commerce pronta para produção. Demonstra padrões modernos de gerenciamento de estado em um contexto real de compras.",
    aluroni:
      "Desafio de performance transformado em showcase de otimização. Cada interação—de busca a filtro—demonstra as melhores práticas do React: memoização, lazy loading e otimização de renderização trabalhando em harmonia.",
    organo:
      "O que começou como uma ferramenta de visualização de equipes se tornou uma masterclass em design de componentes React. Arquitetura limpa onde cada componente é reutilizável, cada transição de estado é previsível.",
    domcasmurro:
      "Tornando a literatura clássica brasileira acessível para audiências modernas. Áudio e texto sincronizados criam uma experiência imersiva que une leitura tradicional com hábitos digitais contemporâneos.",
  },
  en: {
    caiofochetto:
      "Reimagining how professionals present themselves. Breaking the mold of static resumes with a dynamic portfolio that showcases marketing expertise through design, storytelling, and modern web standards.",
    tratotech:
      "Started as a Redux learning project, evolved into a production-ready e-commerce platform. Demonstrates modern state management patterns in a real-world shopping context.",
    aluroni:
      "Performance challenge turned into optimization showcase. Every interaction—from search to filter—demonstrates React best practices: memoization, lazy loading, and render optimization working in harmony.",
    organo:
      "What started as a team visualization tool became a masterclass in React component design. Clean architecture where every component is reusable, every state transition is predictable.",
    domcasmurro:
      "Making Brazilian classic literature accessible to modern audiences. Synchronized audio and text create an immersive experience that bridges traditional reading with contemporary digital habits.",
  },
  es: {
    caiofochetto:
      "Reimaginando cómo los profesionales se presentan. Rompiendo el molde de currículums estáticos con un portafolio dinámico que muestra experiencia en marketing a través de diseño, storytelling y estándares web modernos.",
    tratotech:
      "Comenzó como un proyecto de aprendizaje de Redux, evolucionó en una plataforma de e-commerce lista para producción. Demuestra patrones modernos de gestión de estado en un contexto real de compras.",
    aluroni:
      "Desafío de rendimiento convertido en showcase de optimización. Cada interacción—desde búsqueda hasta filtro—demuestra las mejores prácticas de React: memoización, lazy loading y optimización de renderizado trabajando en armonía.",
    organo:
      "Lo que comenzó como una herramienta de visualización de equipos se convirtió en una masterclass en diseño de componentes React. Arquitectura limpia donde cada componente es reutilizable, cada transición de estado es predecible.",
    domcasmurro:
      "Haciendo la literatura clásica brasileña accesible para audiencias modernas. Audio y texto sincronizados crean una experiencia inmersiva que une la lectura tradicional con hábitos digitales contemporáneos.",
  },
} as const;

// ============================================================================
// TECH CATEGORIES (nomes de techs mantidos originais, apenas categorias traduzidas)
// ============================================================================

export const TECH_CATEGORIES = {
  pt: {
    core: "Principais",
    framework: "Frameworks",
    styling: "Estilização",
    mobile: "Mobile",
    testing: "Testes",
    backend: "Backend",
    devtools: "Ferramentas",
    infrastructure: "Infraestrutura",
    automation: "Automação",
  },
  en: {
    core: "Core",
    framework: "Frameworks",
    styling: "Styling",
    mobile: "Mobile",
    testing: "Testing",
    backend: "Backend",
    devtools: "Dev Tools",
    infrastructure: "Infrastructure",
    automation: "Automation",
  },
  es: {
    core: "Principales",
    framework: "Frameworks",
    styling: "Estilos",
    mobile: "Móvil",
    testing: "Testing",
    backend: "Backend",
    devtools: "Herramientas",
    infrastructure: "Infraestructura",
    automation: "Automatización",
  },
} as const;

// ============================================================================
// HELPER FUNCTION
// ============================================================================

export const getLocaleContent = (locale: Locale = "en") => ({
  ui: UI_LABELS[locale],
  nav: NAV_LABELS[locale],
  social: SOCIAL_LABELS[locale],
  hero: HERO_CONTENT[locale],
  tech: TECH_CONTENT[locale],
  projects: PROJECTS_CONTENT[locale],
  contact: CONTACT_CONTENT[locale],
  projectDescriptions: PROJECT_DESCRIPTIONS[locale],
  techCategories: TECH_CATEGORIES[locale],
  a11y: A11Y_LABELS[locale],
});

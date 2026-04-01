export type Locale = "pt" | "en" | "es";

export const locales: Locale[] = ["pt", "en", "es"];

// ============================================
// METADATA - SEO & Social
// ============================================

export const METADATA = {
  pt: {
    title: "Renan Fochetto | Desenvolvedor Front-End",
    description:
      "Desenvolvedor Front-End especializado em criar experiências digitais intuitivas e envolventes com código limpo, confiável e eficiente.",
    keywords: [
      "front-end",
      "desenvolvedor",
      "react",
      "typescript",
      "next.js",
      "tailwind",
      "javascript",
      "developer",
    ] as string[],
    author: "Renan Fochetto",
  },
  en: {
    title: "Renan Fochetto | Front-End Developer",
    description:
      "Front-End Developer specializing in creating intuitive and engaging digital experiences with clean, reliable, and efficient code.",
    keywords: [
      "front-end",
      "developer",
      "react",
      "typescript",
      "next.js",
      "tailwind",
    ] as string[],
    author: "Renan Fochetto",
  },
  es: {
    title: "Renan Fochetto | Desarrollador Front-End",
    description:
      "Desarrollador Front-End especializado en crear experiencias digitales intuitivas y envolventes con código limpio, confiable y eficiente.",
    keywords: [
      "front-end",
      "desarrollador",
      "react",
      "typescript",
      "next.js",
      "tailwind",
    ] as string[],
    author: "Renan Fochetto",
  },
} as const;

// ============================================
// ERROR PAGES
// ============================================

export const ERROR_CONTENT = {
  pt: {
    notFound: {
      code: "404: ROTA_NÃO_ENCONTRADA",
      title: "Perdido no vazio",
      subtitle: "Esta página não existe em nossa constelação",
      description: "O caminho que você está tentando acessar se perdeu em território inexplorado. Vamos colocá-lo de volta no curso.",
      back: "Voltar ao Início",
      explore: "Explorar Portfólio",
    },
    error: {
      code: "ERRO: EXCEÇÃO_INESPERADA",
      title: "Algo deu errado",
      subtitle: "Encontramos um erro inesperado",
      description: "Algo não funcionou como esperado. Por favor, tente novamente ou volte para a página inicial.",
      action: "Tentar novamente",
      actionHome: "Voltar ao Início",
    },
    globalError: {
      code: "ERRO_CRÍTICO: SISTEMA_INSTÁVEL",
      title: "Ops! Algo deu muito errado",
      subtitle: "Encontramos um problema crítico",
      description: "Nosso sistema encontrou um erro crítico. Nossa equipe foi notificada automaticamente.",
      action: "Recarregar página",
    },
  },
  en: {
    notFound: {
      code: "404: ROUTE_NOT_FOUND",
      title: "Lost in the void",
      subtitle: "This page doesn't exist in our constellation",
      description: "The path you're trying to access has drifted into uncharted territory. Let's get you back on course.",
      back: "Return Home",
      explore: "Explore Portfolio",
    },
    error: {
      code: "ERROR: UNEXPECTED_EXCEPTION",
      title: "Something went wrong",
      subtitle: "We encountered an unexpected error",
      description: "Something didn't work as expected. Please try again or return to the home page.",
      action: "Try again",
      actionHome: "Return Home",
    },
    globalError: {
      code: "CRITICAL_ERROR: SYSTEM_UNSTABLE",
      title: "Oops! Something went very wrong",
      subtitle: "We encountered a critical issue",
      description: "Our system encountered a critical error. Our team has been automatically notified.",
      action: "Reload page",
    },
  },
  es: {
    notFound: {
      code: "404: RUTA_NO_ENCONTRADA",
      title: "Perdido en el vacío",
      subtitle: "Esta página no existe en nuestra constelación",
      description: "El camino que intenta acceder se ha extraviado en territorio inexplorado. Volvamos a ponerlo en camino.",
      back: "Volver al Inicio",
      explore: "Explorar Portafolio",
    },
    error: {
      code: "ERROR: EXCEPCIÓN_INESPERADA",
      title: "Algo salió mal",
      subtitle: "Encontramos un error inesperado",
      description: "Algo no funcionó como se esperaba. Por favor, intenta de nuevo o vuelve a la página principal.",
      action: "Intentar de nuevo",
      actionHome: "Volver al Inicio",
    },
    globalError: {
      code: "ERROR_CRÍTICO: SISTEMA_INESTABLE",
      title: "¡Ups! Algo salió muy mal",
      subtitle: "Encontramos un problema crítico",
      description: "Nuestro sistema encontró un error crítico. Nuestro equipo fue notificado automáticamente.",
      action: "Recargar página",
    },
  },
} as const;

// ============================================
// ACCESSIBILITY LABELS
// ============================================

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
    scrollToNextSection: "Rolar para a próxima seção",
    viewTechList: "Ver lista de tecnologias",
    hideTechList: "Ocultar lista de tecnologias",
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
    scrollToNextSection: "Scroll to next section",
    viewTechList: "View tech list",
    hideTechList: "Hide tech list",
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
    scrollToNextSection: "Desplazar a la siguiente sección",
    viewTechList: "Ver lista de tecnologías",
    hideTechList: "Ocultar lista de tecnologías",
  },
} as const;

// ============================================
// UI LABELS
// ============================================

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
    and: "e",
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
    and: "and",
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
    and: "y",
  },
} as const;

// ============================================
// NAVIGATION
// ============================================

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

// ============================================
// SOCIAL MEDIA
// ============================================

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

// ============================================
// HERO SECTION
// ============================================

export const HERO_CONTENT = {
  pt: {
    greeting: "Olá, eu sou",
    name: "Renan Fochetto",
    title: "Desenvolvedor Front-End",
    description:
      "Projeto, construo e evoluo interfaces para aplicações web e mobile, com foco em",
    keywords: ["desempenho", "acessibilidade", "qualidade"],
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
      "Diseño, construyo y mejoro interfaces para aplicaciones web y móviles, enfocándome en",
    keywords: ["rendimiento", "accesibilidad", "calidad"],
  },
} as const;

// ============================================
// TECH SECTION
// ============================================

export const TECH_CONTENT = {
  pt: {
    tag: "// Tecnologia",
    title: "As ferramentas",
    titleHighlight: "que uso no dia a dia",
    subtitle:
      "Linguagens, frameworks e ferramentas que utilizo para criar aplicações rápidas, acessíveis e escaláveis.",
    constellationInstructions:
      "Passe o cursor para revelar • Clique para destacar • Clique nas categorias para filtrar",
  },
  en: {
    tag: "// Technology",
    title: "The tech",
    titleHighlight: "behind the work",
    subtitle:
      "A curated set of languages, frameworks, and tools I use to build performant, accessible, and well-designed applications.",
    constellationInstructions:
      "Hover to reveal • Click techs to highlight • Click categories to filter",
  },
  es: {
    tag: "// Tecnología",
    title: "Las herramientas",
    titleHighlight: "que uso cada día",
    subtitle:
      "Lenguajes, frameworks y herramientas que utilizo para crear aplicaciones rápidas, accesibles y escalables.",
    constellationInstructions:
      "Pasa el cursor para revelar • Haz clic para destacar • Haz clic en categorías para filtrar",
  },
} as const;

// ============================================
// PROJECTS SECTION
// ============================================

export const PROJECTS_CONTENT = {
  pt: {
    tag: "// Projetos",
    title: "Da ideia",
    titleHighlight: "à execução",
    subtitle:
      "Projetos entregues com foco em desempenho, acessibilidade e design de qualidade.",
    featured: "Destaque",
  },
  en: {
    tag: "// Projects",
    title: "From idea",
    titleHighlight: "to production",
    subtitle:
      "Work I've shipped, combining performance, accessibility, and design.",
    featured: "Featured",
  },
  es: {
    tag: "// Proyectos",
    title: "De la idea",
    titleHighlight: "a la ejecución",
    subtitle:
      "Proyectos entregados con enfoque en rendimiento, accesibilidad y diseño de calidad.",
    featured: "Destacado",
  },
} as const;

// ============================================
// CONTACT SECTION
// ============================================

export const CONTACT_CONTENT = {
  pt: {
    tag: "// Contato",
    title: "Vamos construir algo",
    titleHighlight: "incrível juntos",
    subtitle:
      "Estou sempre disponível para conversar sobre novos projetos, ideias criativas ou oportunidades de trabalho.",
    email: {
      label: "Email",
      address: "self@renanfochetto.dev",
      subtext: "Me escreva quando quiser",
    },
    status: {
      label: "Status",
      text: "Aberto a novos projetos",
      subtext: "Freelance e vagas full-time",
    },
    social: {
      text: "Me acompanhe nas redes",
    },
  },
  en: {
    tag: "// Contact",
    title: "Let's build something",
    titleHighlight: "great together",
    subtitle:
      "I'm always open to new projects, creative ideas, or work opportunities — feel free to reach out.",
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
      "Siempre estoy disponible para hablar sobre nuevos proyectos, ideas creativas u oportunidades laborales.",
    email: {
      label: "Email",
      address: "self@renanfochetto.dev",
      subtext: "Escríbeme cuando quieras",
    },
    status: {
      label: "Estado",
      text: "Abierto a nuevos proyectos",
      subtext: "Freelance y puestos full-time",
    },
    social: {
      text: "Sígueme en redes sociales",
    },
  },
} as const;

// ============================================
// PROJECT DESCRIPTIONS
// ============================================

export const PROJECT_DESCRIPTIONS = {
  pt: {
    caiofochetto:
      "Reimaginando como profissionais se apresentam. Quebrando o molde de currículos estáticos com um portfólio dinâmico que mostra expertise em marketing através de design, storytelling e padrões web modernos.",
    tratotech:
      "Começou como um projeto de aprendizado de Redux, evoluiu para uma plataforma de e-commerce pronta para produção. Demonstra padrões modernos de gerenciamento de estado em um contexto real de compras.",
    aluroni:
      "Desafio de performance transformado em showcase de otimização. Cada interação—de busca a filtro—demonstra as melhores práticas do React: memoização, lazy loading e otimização de renderização trabalhando em harmonia.",
    organo:
      "O que começou como uma ferramenta de visualização de equipes virou uma aula de design de componentes React. Arquitetura limpa onde cada componente é reutilizável e cada mudança de estado é previsível.",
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
  },
  es: {
    caiofochetto:
      "Reimaginando cómo los profesionales se presentan. Rompiendo el molde de currículums estáticos con un portafolio dinámico que muestra experiencia en marketing a través de diseño, storytelling y estándares web modernos.",
    tratotech:
      "Comenzó como un proyecto de aprendizaje de Redux, evolucionó en una plataforma de e-commerce lista para producción. Demuestra patrones modernos de gestión de estado en un contexto real de compras.",
    aluroni:
      "Desafío de rendimiento convertido en showcase de optimización. Cada interacción—desde búsqueda hasta filtro—demuestra las mejores prácticas de React: memoización, lazy loading y optimización de renderizado trabajando en conjunto.",
    organo:
      "Lo que comenzó como una herramienta de visualización de equipos se convirtió en una clase magistral de diseño de componentes React. Arquitectura limpia donde cada componente es reutilizable y cada transición de estado es predecible.",
  },
} as const;

// ============================================
// TECH CATEGORIES
// ============================================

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

// ============================================
// TECH LEVELS
// ============================================

export const TECH_LEVELS_LABELS = {
  pt: {
    working: "Conhecimento Prático",
    solid: "Experiência Sólida",
    fluent: "Domínio Avançado",
  },
  en: {
    working: "Working Knowledge",
    solid: "Solid Experience",
    fluent: "Fluent",
  },
  es: {
    working: "Conocimiento Práctico",
    solid: "Experiencia Sólida",
    fluent: "Dominio Avanzado",
  },
} as const;

// ============================================
// MAIN GETTER FUNCTION
// ============================================

export const getLocaleContent = (locale: Locale = "en") => ({
  metadata: METADATA[locale],
  errors: ERROR_CONTENT[locale],
  ui: UI_LABELS[locale],
  nav: NAV_LABELS[locale],
  social: SOCIAL_LABELS[locale],
  hero: HERO_CONTENT[locale],
  tech: TECH_CONTENT[locale],
  projects: PROJECTS_CONTENT[locale],
  contact: CONTACT_CONTENT[locale],
  projectDescriptions: PROJECT_DESCRIPTIONS[locale],
  techCategories: TECH_CATEGORIES[locale],
  techLevels: TECH_LEVELS_LABELS[locale],
  a11y: A11Y_LABELS[locale],
});

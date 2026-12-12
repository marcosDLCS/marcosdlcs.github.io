import type { Locale } from './config';

export interface Translations {
  site: {
    defaultDescription: string;
    skipToContent: string;
  };
  nav: {
    mainLabel: string;
    mobileLabel: string;
    openMobileMenu: string;
    links: {
      home: string;
      cv: string;
      blog: string;
      books: string;
      mentoring: string;
    };
    searchAria: string;
    searchTitle: string;
    searchButton: string;
    languageSwitcherLabel: string;
    switchToEs: string;
    switchToEn: string;
  };
  theme: {
    selectTheme: string;
    menuLabel: string;
    light: string;
    dark: string;
    system: string;
    highContrast: string;
  };
  footer: {
    lighthouseTitle: (perf: number, a11y: number) => string;
    lighthouseAria: (perf: number, a11y: number) => string;
  };
  search: {
    pageTitle: string;
    pageDescription: string;
    pageIntroPrefix: string;
    pageIntroSuffix: string;
    inputLabel: string;
    inputPlaceholder: string;
    initialPrompt: string;
    minChars: string;
    noResultsTemplate: string;
    resultsCountOne: string;
    resultsCountMany: string;
    buildHint: string;
    modalDialogLabel: string;
    modalInputLabel: string;
    modalPlaceholder: string;
    modalCloseLabel: string;
    modalInitial: string;
    modalNoResultsTemplate: string;
    modalBuildHint: string;
    modalKeyboardHint: string;
    modalAdvancedLink: string;
  };
  home: {
    badge: string;
    greeting: string;
    cards: Array<{
      emoji: string;
      html: string;
    }>;
    exploreReadingClub: string;
    viewCv: string;
    latestPosts: string;
    viewAll: (count: number) => string;
  };
  posts: {
    blogTitle: string;
    blogHeading: string;
    blogDescription: string;
    publishedCount: (count: number) => string;
    tags: string;
    categories: string;
    part: (n: number) => string;
    languagePrefix: string;
    languages: Record<'es' | 'en', string>;
    publishedOn: (date: string) => string;
    updatedOn: (date: string) => string;
    writtenIn: (langName: string) => string;
    seriesLabel: string;
    seriesAria: (name: string) => string;
    partOf: (current: number, total: number) => string;
    readingNow: string;
    tocMobileTitle: string;
    tocDesktopTitle: string;
    explore: string;
    postNavLabel: string;
    prevPost: string;
    nextPost: string;
    rssPrompt: string;
    rssLink: string;
    comments: string;
    lightboxDialogLabel: string;
    lightboxCloseAria: string;
    lightboxClose: string;
  };
  taxonomies: {
    tagsTitle: string;
    tagsDescription: string;
    tagPrefix: string;
    tagPageTitle: (tag: string) => string;
    tagPageDescription: (tag: string) => string;
    categoriesTitle: string;
    categoriesDescription: string;
    categoryPrefix: string;
    categoryPageTitle: (cat: string) => string;
    categoryPageDescription: (cat: string) => string;
  };
  books: {
    title: string;
    description: string;
    introPrefix: string;
    introStrong1: string;
    introMiddle: string;
    introStrong2: string;
    introSuffix: string;
    stats: {
      total: string;
      finished: string;
      reading: string;
      pending: string;
    };
    filters: {
      statusLabel: string;
      all: string;
      finished: string;
      reading: string;
      pending: string;
      languageLabel: string;
      categoryLabel: string;
      allCategories: (count: number) => string;
      showingPrefix: string;
      showingMiddle: string;
      showingSuffix: string;
      clearFilters: string;
      resetFilters: string;
      emptyCategory: string;
      emptyFiltered: string;
    };
    card: {
      status: Record<'finished' | 'reading' | 'pending', string>;
      ratingSr: (n: number) => string;
      noRating: string;
    };
    categories: Record<string, string>;
  };
  cv: {
    pageTitle: string;
    pageDescription: string;
    sectionsNavAria: string;
    jumpTo: string;
    quickNav: Array<{ id: string; label: string }>;
    printPdf: string;
    atsSource: string;
    mentoring: string;
    experienceHeading: string;
    experienceRange: string;
    currentBadge: string;
    earlyExperienceHeading: string;
    techAria: (name: string) => string;
    skillsHeading: string;
    skillsCount: string;
    projectsHeading: string;
    viewAllGithub: string;
    repository: string;
    webFallback: string;
    educationHeading: string;
    educationRange: string;
    recognitionHeading: string;
    certificationsHeading: string;
    awardsHeading: string;
    languagesHeading: string;
    communityHeading: string;
    atsFooterHeading: string;
    atsFooterDescription: string;
  };
}

export const translations: Record<Locale, Translations> = {
  es: {
    site: {
      defaultDescription:
        'Blog personal sobre ingeniería de software, arquitectura, automatización y tecnología.',
      skipToContent: 'Saltar al contenido principal',
    },
    nav: {
      mainLabel: 'Navegación principal',
      mobileLabel: 'Menú móvil',
      openMobileMenu: 'Abrir menú de navegación',
      links: {
        home: 'Inicio',
        cv: 'CV',
        blog: 'Blog',
        books: 'Club de lectura',
        mentoring: 'Mentoría',
      },
      searchAria: 'Buscar en el blog',
      searchTitle: 'Buscar (⌘K)',
      searchButton: 'Buscar',
      languageSwitcherLabel: 'Seleccionar idioma',
      switchToEs: 'Cambiar a español',
      switchToEn: 'Cambiar a inglés',
    },
    theme: {
      selectTheme: 'Seleccionar tema',
      menuLabel: 'Opciones de tema',
      light: 'Claro',
      dark: 'Oscuro',
      system: 'Sistema',
      highContrast: 'Alto contraste',
    },
    footer: {
      lighthouseTitle: (perf, a11y) =>
        `Lighthouse verificado en CI: ${perf} rendimiento · ${a11y} accesibilidad`,
      lighthouseAria: (perf, a11y) =>
        `Puntuación Lighthouse verificada: ${perf} en rendimiento y ${a11y} en accesibilidad`,
    },
    search: {
      pageTitle: 'Buscar',
      pageDescription: 'Busca artículos, libros y contenido en mdlcs.dev.',
      pageIntroPrefix: 'Búsqueda estática instantánea en entradas, libros y páginas (atajo rápido ',
      pageIntroSuffix: ').',
      inputLabel: 'Buscar en la web',
      inputPlaceholder: 'Buscar en la web...',
      initialPrompt: 'Introduce un término para comenzar a buscar.',
      minChars: 'Introduce al menos 2 caracteres.',
      noResultsTemplate: 'No se encontraron resultados para «{query}».',
      resultsCountOne: '1 resultado encontrado.',
      resultsCountMany: '{count} resultados encontrados.',
      buildHint: 'El índice Pagefind estará disponible tras ejecutar npm run build.',
      modalDialogLabel: 'Buscar en el blog',
      modalInputLabel: 'Buscar artículos, libros o temas',
      modalPlaceholder: 'Buscar artículos, libros o temas...',
      modalCloseLabel: 'Cerrar búsqueda',
      modalInitial: 'Escribe al menos 2 caracteres para buscar en todo el sitio.',
      modalNoResultsTemplate: 'Sin resultados para «{query}».',
      modalBuildHint: 'El índice de búsqueda se genera al ejecutar npm run build.',
      modalKeyboardHint: '↑↓ navegar · ↵ abrir',
      modalAdvancedLink: 'Búsqueda avanzada →',
    },
    home: {
      badge: '{y soy desarrollador de software}',
      greeting: '¡Hola! 👋🏻 Soy Marcos',
      cards: [
        {
          emoji: '☕',
          html: 'He desarrollado mi carrera con <strong class="text-[var(--ink)]">Java / Spring</strong> y actualmente trabajo con <strong class="text-[var(--ink)]">Kotlin</strong> junto a tecnologías como Postgres, Kafka o Redis.',
        },
        {
          emoji: '🦄',
          html: 'Me encantan la <strong class="text-[var(--ink)]">arquitectura y la automatización</strong>: no dudes en charlar conmigo sobre arquitecturas limpias, SOLID, DDD, CI/CD, GitHub Actions o AWS.',
        },
        {
          emoji: '🤖',
          html: 'Exploro la <strong class="text-[var(--ink)]">IA y la ingeniería agéntica</strong> en mi día a día usando <strong class="text-[var(--ink)]">Claude Code, Antigravity, LiteLLM y agent harnesses</strong>.',
        },
        {
          emoji: '🤯',
          html: 'Más allá del código, soy un apasionado de la tecnología, un <strong class="text-[var(--ink)]">ávido lector</strong> de casi cualquier tema y un profesional del sarcasmo.',
        },
      ],
      exploreReadingClub: 'Explorar Club de lectura →',
      viewCv: 'Ver CV →',
      latestPosts: 'Últimas entradas',
      viewAll: (count) => `Ver todas (${count}) →`,
    },
    posts: {
      blogTitle: 'Blog',
      blogHeading: 'Entradas',
      blogDescription:
        'Artículos sobre desarrollo de software, arquitectura, deuda técnica y documentación.',
      publishedCount: (count) => `${count} artículos publicados`,
      tags: 'Etiquetas',
      categories: 'Categorías',
      part: (n) => `Parte ${n}`,
      languagePrefix: 'Idioma',
      languages: {
        es: 'Español',
        en: 'Inglés',
      },
      publishedOn: (date) => `Publicado el ${date}`,
      updatedOn: (date) => `· Actualizado el ${date}`,
      writtenIn: (langName) => `Escrito en ${langName}`,
      seriesLabel: 'Serie',
      seriesAria: (name) => `Serie ${name}`,
      partOf: (current, total) => `Parte ${current} de ${total}`,
      readingNow: 'Leyendo',
      tocMobileTitle: '📑 Tabla de contenidos',
      tocDesktopTitle: 'En este artículo',
      explore: 'Explorar:',
      postNavLabel: 'Navegación entre entradas',
      prevPost: '← Entrada anterior',
      nextPost: 'Entrada siguiente →',
      rssPrompt: '¿Te ha resultado útil? Suscríbete para no perderte las próximas entradas.',
      rssLink: 'Feed RSS →',
      comments: 'Comentarios',
      lightboxDialogLabel: 'Vista ampliada de imagen',
      lightboxCloseAria: 'Cerrar imagen ampliada',
      lightboxClose: 'Cerrar',
    },
    taxonomies: {
      tagsTitle: 'Etiquetas',
      tagsDescription: 'Explora artículos por etiqueta.',
      tagPrefix: 'Etiqueta',
      tagPageTitle: (tag) => `Etiqueta: #${tag}`,
      tagPageDescription: (tag) => `Entradas etiquetadas con #${tag}.`,
      categoriesTitle: 'Categorías',
      categoriesDescription: 'Explora artículos por categoría.',
      categoryPrefix: 'Categoría',
      categoryPageTitle: (cat) => `Categoría: ${cat}`,
      categoryPageDescription: (cat) => `Entradas en la categoría ${cat}.`,
    },
    books: {
      title: 'Club de lectura',
      description:
        'Selección subjetiva de libros técnicos, de gestión, economía y divulgación que he leído, estoy leyendo o tengo pendientes.',
      introPrefix: 'Aquí encontrarás una ',
      introStrong1: 'selección personal',
      introMiddle:
        ' de libros que estoy leyendo, los que tengo pendientes y los que ya terminé. Refleja mis intereses del momento, así que es totalmente ',
      introStrong2: 'subjetiva',
      introSuffix:
        '. Si quieres recomendarme alguno o comentarlo, escríbeme por redes.',
      stats: {
        total: 'Total en lista',
        finished: 'Terminados',
        reading: 'En progreso',
        pending: 'Pendientes',
      },
      filters: {
        statusLabel: 'Estado',
        all: 'Todos',
        finished: 'Terminados',
        reading: 'En progreso',
        pending: 'Pendientes',
        languageLabel: 'Idioma',
        categoryLabel: 'Categoría',
        allCategories: (count) => `Todas las categorías (${count})`,
        showingPrefix: 'Mostrando ',
        showingMiddle: ' de ',
        showingSuffix: ' libros',
        clearFilters: 'Limpiar filtros',
        resetFilters: 'Restablecer filtros',
        emptyCategory: 'Próximamente añadiré libros a esta sección.',
        emptyFiltered: 'No hay libros que coincidan con los filtros seleccionados.',
      },
      card: {
        status: {
          finished: 'Terminado',
          reading: 'En progreso',
          pending: 'Pendiente',
        },
        ratingSr: (n) => `${n} de 5 estrellas`,
        noRating: 'Sin nota',
      },
      categories: {
        'Ingeniería del software': 'Ingeniería del software',
        IA: 'IA',
        'Agile, XP, Lean': 'Agile, XP, Lean',
        'Management y psicología': 'Management y psicología',
        'Historia, economía y finanzas, política': 'Historia, economía y finanzas, política',
        Energía: 'Energía',
        Novelas: 'Novelas',
        Varios: 'Varios',
      },
    },
    cv: {
      pageTitle: 'Currículum',
      pageDescription:
        'Currículum de Marcos de la Calle: Desarrollador de Software Senior y Tech Lead (+12 años) en Java, Kotlin, Spring, sistemas distribuidos, AWS, Terraform e IA agéntica.',
      sectionsNavAria: 'Secciones del currículum',
      jumpTo: 'Ir a',
      quickNav: [
        { id: 'experiencia', label: 'Experiencia' },
        { id: 'competencias', label: 'Competencias' },
        { id: 'proyectos', label: 'Proyectos' },
        { id: 'formacion', label: 'Formación' },
        { id: 'reconocimientos', label: 'Reconocimientos' },
        { id: 'comunidad', label: 'Comunidad' },
      ],
      printPdf: 'Imprimir / PDF',
      atsSource: 'Fuente ATS (ES / EN)',
      mentoring: 'Mentoría',
      experienceHeading: 'Trayectoria profesional',
      experienceRange: '2014 – Actualidad',
      currentBadge: 'Actualidad',
      earlyExperienceHeading: 'Primeros pasos en desarrollo web (2014 – 2015)',
      techAria: (name) => `Tecnologías en ${name}`,
      skillsHeading: 'Competencias y ecosistema técnico',
      skillsCount: '8 áreas de especialización',
      projectsHeading: 'Proyectos técnicos destacados',
      viewAllGithub: 'Ver todos en GitHub ↗',
      repository: 'Repositorio ↗',
      webFallback: 'Web',
      educationHeading: 'Formación',
      educationRange: '2012 – 2030',
      recognitionHeading: 'Certificaciones, reconocimientos e idiomas',
      certificationsHeading: 'Certificaciones',
      awardsHeading: 'Reconocimientos y premios',
      languagesHeading: 'Idiomas',
      communityHeading: 'Comunidad, mentoría y divulgación',
      atsFooterHeading: 'Versión maestra ATS y contacto',
      atsFooterDescription:
        'Mantenido al día en Markdown optimizado para ATS en español e inglés.',
    },
  },
  en: {
    site: {
      defaultDescription:
        'Personal blog on software engineering, architecture, automation, and technology.',
      skipToContent: 'Skip to main content',
    },
    nav: {
      mainLabel: 'Main navigation',
      mobileLabel: 'Mobile menu',
      openMobileMenu: 'Open navigation menu',
      links: {
        home: 'Home',
        cv: 'CV',
        blog: 'Blog',
        books: 'Reading Club',
        mentoring: 'Mentoring',
      },
      searchAria: 'Search the blog',
      searchTitle: 'Search (⌘K)',
      searchButton: 'Search',
      languageSwitcherLabel: 'Select language',
      switchToEs: 'Switch to Spanish',
      switchToEn: 'Switch to English',
    },
    theme: {
      selectTheme: 'Select theme',
      menuLabel: 'Theme options',
      light: 'Light',
      dark: 'Dark',
      system: 'System',
      highContrast: 'High contrast',
    },
    footer: {
      lighthouseTitle: (perf, a11y) =>
        `Lighthouse verified in CI: ${perf} performance · ${a11y} accessibility`,
      lighthouseAria: (perf, a11y) =>
        `Verified Lighthouse score: ${perf} performance and ${a11y} accessibility`,
    },
    search: {
      pageTitle: 'Search',
      pageDescription: 'Search articles, books, and content on mdlcs.dev.',
      pageIntroPrefix: 'Instant static search across posts, books, and pages (quick shortcut ',
      pageIntroSuffix: ').',
      inputLabel: 'Search the site',
      inputPlaceholder: 'Search the site...',
      initialPrompt: 'Enter a term to start searching.',
      minChars: 'Enter at least 2 characters.',
      noResultsTemplate: 'No results found for “{query}”.',
      resultsCountOne: '1 result found.',
      resultsCountMany: '{count} results found.',
      buildHint: 'The Pagefind index becomes available after running npm run build.',
      modalDialogLabel: 'Search the blog',
      modalInputLabel: 'Search articles, books, or topics',
      modalPlaceholder: 'Search articles, books, or topics...',
      modalCloseLabel: 'Close search',
      modalInitial: 'Type at least 2 characters to search across the site.',
      modalNoResultsTemplate: 'No results for “{query}”.',
      modalBuildHint: 'The search index is generated when running npm run build.',
      modalKeyboardHint: '↑↓ navigate · ↵ open',
      modalAdvancedLink: 'Advanced search →',
    },
    home: {
      badge: "{and I'm a software developer}",
      greeting: "Hi! 👋🏻 I'm Marcos",
      cards: [
        {
          emoji: '☕',
          html: 'I built my career on <strong class="text-[var(--ink)]">Java and Spring</strong> and now work mostly with <strong class="text-[var(--ink)]">Kotlin</strong> alongside Postgres, Kafka, and Redis.',
        },
        {
          emoji: '🦄',
          html: 'I enjoy <strong class="text-[var(--ink)]">architecture and automation</strong>—always happy to talk Clean Architecture, SOLID, DDD, CI/CD, GitHub Actions, or AWS.',
        },
        {
          emoji: '🤖',
          html: 'I explore <strong class="text-[var(--ink)]">AI and agentic engineering</strong> day to day, working with <strong class="text-[var(--ink)]">Claude Code, Antigravity, LiteLLM, and agent harnesses</strong>.',
        },
        {
          emoji: '🤯',
          html: 'Outside of code, I am a tech enthusiast, an <strong class="text-[var(--ink)]">avid reader</strong> across all kinds of subjects, and fluent in sarcasm.',
        },
      ],
      exploreReadingClub: 'Explore Reading Club →',
      viewCv: 'View CV →',
      latestPosts: 'Latest posts',
      viewAll: (count) => `View all (${count}) →`,
    },
    posts: {
      blogTitle: 'Blog',
      blogHeading: 'Posts',
      blogDescription:
        'Articles on software development, architecture, technical debt, and documentation.',
      publishedCount: (count) => `${count} published articles`,
      tags: 'Tags',
      categories: 'Categories',
      part: (n) => `Part ${n}`,
      languagePrefix: 'Language',
      languages: {
        es: 'Spanish',
        en: 'English',
      },
      publishedOn: (date) => `Published on ${date}`,
      updatedOn: (date) => `· Updated on ${date}`,
      writtenIn: (langName) => `Written in ${langName}`,
      seriesLabel: 'Series',
      seriesAria: (name) => `Series ${name}`,
      partOf: (current, total) => `Part ${current} of ${total}`,
      readingNow: 'Reading',
      tocMobileTitle: '📑 Table of contents',
      tocDesktopTitle: 'In this article',
      explore: 'Explore:',
      postNavLabel: 'Post navigation',
      prevPost: '← Previous post',
      nextPost: 'Next post →',
      rssPrompt: 'Found this helpful? Subscribe so you never miss upcoming posts.',
      rssLink: 'RSS Feed →',
      comments: 'Comments',
      lightboxDialogLabel: 'Expanded image view',
      lightboxCloseAria: 'Close expanded image',
      lightboxClose: 'Close',
    },
    taxonomies: {
      tagsTitle: 'Tags',
      tagsDescription: 'Explore articles by tag.',
      tagPrefix: 'Tag',
      tagPageTitle: (tag) => `Tag: #${tag}`,
      tagPageDescription: (tag) => `Posts tagged with #${tag}.`,
      categoriesTitle: 'Categories',
      categoriesDescription: 'Explore articles by category.',
      categoryPrefix: 'Category',
      categoryPageTitle: (cat) => `Category: ${cat}`,
      categoryPageDescription: (cat) => `Posts in the ${cat} category.`,
    },
    books: {
      title: 'Reading Club',
      description:
        'A personal reading list on software engineering, management, economics, and science—books I have finished, am reading now, or plan to pick up.',
      introPrefix: 'Here is a ',
      introStrong1: 'personal selection',
      introMiddle:
        ' of books I am currently reading, planning to read, or have already finished. It reflects my own curiosity and needs, so it is unapologetically ',
      introStrong2: 'subjective',
      introSuffix:
        '. Have a recommendation or want to trade notes? Reach out on social media.',
      stats: {
        total: 'Total books',
        finished: 'Finished',
        reading: 'Reading',
        pending: 'To read',
      },
      filters: {
        statusLabel: 'Status',
        all: 'All',
        finished: 'Finished',
        reading: 'Reading',
        pending: 'To read',
        languageLabel: 'Language',
        categoryLabel: 'Category',
        allCategories: (count) => `All categories (${count})`,
        showingPrefix: 'Showing ',
        showingMiddle: ' of ',
        showingSuffix: ' books',
        clearFilters: 'Clear filters',
        resetFilters: 'Reset filters',
        emptyCategory: 'More books coming to this section soon.',
        emptyFiltered: 'No books match the selected filters.',
      },
      card: {
        status: {
          finished: 'Finished',
          reading: 'Reading',
          pending: 'To read',
        },
        ratingSr: (n) => `${n} out of 5 stars`,
        noRating: 'Unrated',
      },
      categories: {
        'Ingeniería del software': 'Software Engineering',
        IA: 'AI',
        'Agile, XP, Lean': 'Agile, XP, Lean',
        'Management y psicología': 'Management & Psychology',
        'Historia, economía y finanzas, política': 'History, Economics & Finance, Politics',
        Energía: 'Energy',
        Novelas: 'Novels',
        Varios: 'Miscellaneous',
      },
    },
    cv: {
      pageTitle: 'Resume / CV',
      pageDescription:
        'Resume of Marcos de la Calle: Senior Software Developer & Tech Lead (+12 years) in Java, Kotlin, Spring, distributed systems, AWS, Terraform, and agentic AI.',
      sectionsNavAria: 'Resume sections',
      jumpTo: 'Jump to',
      quickNav: [
        { id: 'experience', label: 'Experience' },
        { id: 'skills', label: 'Skills' },
        { id: 'projects', label: 'Projects' },
        { id: 'education', label: 'Education' },
        { id: 'recognition', label: 'Recognition' },
        { id: 'community', label: 'Community' },
      ],
      printPdf: 'Print / PDF',
      atsSource: 'ATS Source (ES / EN)',
      mentoring: 'Mentoring',
      experienceHeading: 'Professional Experience',
      experienceRange: '2014 – Present',
      currentBadge: 'Present',
      earlyExperienceHeading: 'Early web development roles (2014 – 2015)',
      techAria: (name) => `Technologies at ${name}`,
      skillsHeading: 'Skills & Technical Ecosystem',
      skillsCount: '8 areas of specialization',
      projectsHeading: 'Featured Technical Projects',
      viewAllGithub: 'View all on GitHub ↗',
      repository: 'Repository ↗',
      webFallback: 'Website',
      educationHeading: 'Education',
      educationRange: '2012 – 2030',
      recognitionHeading: 'Certifications, Awards & Languages',
      certificationsHeading: 'Certifications',
      awardsHeading: 'Honors & Awards',
      languagesHeading: 'Languages',
      communityHeading: 'Community, Mentoring & Writing',
      atsFooterHeading: 'Master ATS Version & Contact',
      atsFooterDescription:
        'Maintained as ATS-friendly Markdown in both Spanish and English.',
    },
  },
};

export function getTranslations(locale: Locale): Translations {
  return translations[locale];
}

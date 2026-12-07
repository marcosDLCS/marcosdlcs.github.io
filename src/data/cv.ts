export interface CvHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface CvRole {
  title: string;
  period: string;
  team?: string;
  sector: string;
  bullets: string[];
  stack: string[];
}

export interface CvCompanyExperience {
  id: string;
  company: string;
  period: string;
  location: string;
  current?: boolean;
  summary?: string;
  roles: CvRole[];
}

export interface CvEarlyExperience {
  company: string;
  role: string;
  period: string;
  sector: string;
  bullets: string[];
  stack: string[];
}

export interface CvSkillGroup {
  title: string;
  description: string;
  items: string[];
}

export interface CvProject {
  slug: string;
  name: string;
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  bullets: string[];
  stack: string[];
}

export interface CvEducation {
  degree: string;
  institution: string;
  period: string;
  badge?: string;
}

export interface CvCertification {
  name: string;
  issuer?: string;
}

export interface CvAward {
  title: string;
  issuer: string;
  year?: string;
}

export interface CvLanguage {
  code: 'es' | 'en';
  name: string;
  level: string;
}

export interface CvCommunityItem {
  title: string;
  period?: string;
  location?: string;
  description: string;
  links: { label: string; href: string; external?: boolean }[];
}

export const cvProfile = {
  name: 'Marcos de la Calle',
  headline:
    'Desarrollador de Software Senior · Backend y Sistemas Distribuidos · Arquitectura · Tech Lead',
  location: 'Valladolid, España',
  currentStatus: 'En activo · SEAT:CODE',
  summary:
    'Ingeniero de software con más de 12 años diseñando y escalando sistemas backend distribuidos sobre la JVM (Java 17–25, Kotlin, Spring) junto con Python y flujos agénticos con IA. Especializado en Clean Architecture, Domain-Driven Design (DDD), microservicios orientados a eventos, cloud-native en AWS y Kubernetes, observabilidad y CI/CD, con foco en Software Craftsmanship, DevEx y producto en 6 sectores.',
  highlights: [
    {
      value: '+12 años',
      label: 'Experiencia',
      detail: 'Backend, arquitectura y liderazgo técnico',
    },
    {
      value: '6 sectores',
      label: 'Dominios',
      detail: 'Automoción, e-commerce, banca, aeronáutica, logística y retail',
    },
    {
      value: 'JVM · Cloud · IA',
      label: 'Especialización',
      detail: 'Java, Kotlin, Spring, AWS, Kubernetes y flujos agénticos',
    },
    {
      value: 'ES · EN',
      label: 'Idiomas',
      detail: 'Español nativo · Inglés profesional (FCE)',
    },
  ] satisfies CvHighlight[],
  links: {
    linkedin: 'https://www.linkedin.com/in/marcosdlcs/',
    github: 'https://github.com/marcosDLCS',
    cvRepo: 'https://github.com/marcosDLCS/curriculum-vitae',
    cvEs: 'https://github.com/marcosDLCS/curriculum-vitae/blob/main/cv-es.md',
    cvEn: 'https://github.com/marcosDLCS/curriculum-vitae/blob/main/cv-en.md',
    bluesky: 'https://bsky.app/profile/marcosdlcs.bsky.social',
    telegram: 'https://t.me/marcosDLCS',
  },
} as const;

export const cvExperience: CvCompanyExperience[] = [
  {
    id: 'seat-code',
    company: 'SEAT:CODE',
    period: 'Ene 2024 – Actualidad',
    location: 'Valladolid, España',
    current: true,
    roles: [
      {
        title: 'Senior Software Developer',
        period: 'Ene 2024 – Actualidad',
        team: 'Área Engagement — Equipo OLA (CRS Squad)',
        sector: 'Automoción y Movilidad Conectada',
        bullets: [
          'Desarrollo de servicios backend unificados de baja latencia para las apps de vehículo conectado MyCupra y MySeat.',
          'Implementación de microservicios cloud-native en Kotlin y Java (21, 25) con Spring Framework desplegados en AWS.',
          'Refuerzo de la observabilidad en producción para acelerar el diagnóstico y elevar la fiabilidad operativa.',
          'Estandarización de despliegues mediante pipelines CI/CD y mejora continua de acuerdos de equipo y DevEx.',
        ],
        stack: [
          'Kotlin',
          'Java 21 / 25',
          'Spring Boot',
          'Spring Cloud',
          'AWS',
          'CI/CD',
          'Observabilidad',
          'Clean Architecture',
          'DDD',
          'DevEx',
        ],
      },
    ],
  },
  {
    id: 'manomano',
    company: 'ManoMano',
    period: 'Nov 2021 – Ene 2024',
    location: 'Valladolid, España',
    roles: [
      {
        title: 'Senior Software Developer',
        period: 'Nov 2021 – Ene 2024',
        team: 'Equipos Specialist Offer',
        sector: 'Comercio Electrónico y Marketplace',
        bullets: [
          'Servicios de alto rendimiento para la ingesta y exposición de datos de producto y ofertas.',
          'Flujos asíncronos orientados a eventos con Apache Kafka para desacoplar la publicación de catálogo.',
          'Persistencia políglota con PostgreSQL, Redis y MongoDB sobre AWS gestionado (RDS, ElastiCache, S3).',
          'Operación de microservicios en Docker y AWS EKS con pipelines en GitLab CI/CD e impulso de Clean Architecture, DDD y SOLID.',
        ],
        stack: [
          'Java 17+',
          'Kotlin',
          'Spring Boot',
          'Apache Kafka',
          'PostgreSQL',
          'Redis',
          'MongoDB',
          'Docker',
          'AWS EKS',
          'GitLab CI/CD',
          'DDD',
          'SOLID',
        ],
      },
    ],
  },
  {
    id: 'luce-it',
    company: 'Luce Innovative Technologies (Luce IT)',
    period: 'Ago 2014 – Nov 2021',
    location: 'Valladolid, España',
    summary:
      'Progresión durante más de 7 años desde perfil junior hasta Tech Lead en proyectos críticos multicliente.',
    roles: [
      {
        title: 'Senior Software Developer & Tech Lead',
        period: 'Ago 2019 – Nov 2021',
        sector: 'Banca, Logística, Retail',
        bullets: [
          'Liderazgo técnico de APIs REST y microservicios empresariales bajo Clean Architecture y DDD.',
          'Entrega full-stack con Spring Boot, Angular, PostgreSQL y MongoDB bajo metodologías ágiles (Scrum/Kanban).',
          'Arquitectura cloud y middleware sobre Microsoft Azure y Red Hat (RHEL, OpenShift, 3Scale, SSO, AMQ), con QA automatizado (Testcontainers, RestAssured, SonarQube).',
        ],
        stack: [
          'Java',
          'Spring Boot',
          'Angular',
          'Clean Architecture',
          'DDD',
          'Azure',
          'Red Hat OpenShift',
          '3Scale / SSO / AMQ',
          'PostgreSQL',
          'MongoDB',
          'Testcontainers',
          'Azure DevOps',
          'SonarQube',
        ],
      },
      {
        title: 'Senior Software Developer',
        period: 'Ene 2016 – Sep 2019',
        sector: 'Banca, Aeronáutica, Logística, Retail',
        bullets: [
          'Diseño y desarrollo de APIs REST y microservicios corporativos con Spring Boot, Angular, PostgreSQL y MongoDB.',
          'Baterías de pruebas unitarias, de integración y API con JUnit 4/5, Mockito, PowerMock, RestAssured y AssertJ.',
          'Despliegue en Red Hat OpenShift, JBoss EAP y Tomcat integrado con Jenkins, Azure DevOps y Nexus.',
        ],
        stack: [
          'Java',
          'Spring Boot',
          'Angular',
          'Microservicios',
          'PostgreSQL',
          'MongoDB',
          'OpenShift',
          'JUnit / RestAssured',
          'Jenkins',
        ],
      },
      {
        title: 'Junior Software Developer',
        period: 'Ago 2014 – Ene 2016',
        sector: 'Aeronáutica, Logística, E-commerce, Industria',
        bullets: [
          'Aplicaciones web Java con Spring, Seam, JSF/PrimeFaces, HTML5, CSS3 y JavaScript.',
          'SPAs con AngularJS, Node.js, Express y Apache CouchDB para soluciones industriales y logísticas.',
          'Portales corporativos y tiendas online en Drupal (6/7) y PrestaShop.',
        ],
        stack: [
          'Java',
          'Spring',
          'Seam',
          'JSF / PrimeFaces',
          'AngularJS',
          'Node.js / Express',
          'CouchDB',
          'Drupal / PrestaShop',
        ],
      },
    ],
  },
];

export const cvEarlyExperience: CvEarlyExperience[] = [
  {
    company: 'Perruncho Studio',
    role: 'Web Developer',
    period: 'Ene 2014 – Dic 2015',
    sector: 'Estudio Creativo, Sector Público, Pymes',
    bullets: [
      'Web corporativa del estudio en Ruby on Rails, HTML5 y JavaScript, y sitios Joomla! CMS para pymes y administración pública.',
    ],
    stack: ['Ruby', 'Ruby on Rails', 'HTML5', 'JavaScript', 'Joomla! CMS'],
  },
  {
    company: 'Dávila Villalobos S.L.U.',
    role: 'Web Developer',
    period: 'Jun 2014 – Sep 2014',
    sector: 'Presencia Web Corporativa',
    bullets: [
      'Diseño, desarrollo y publicación de la web corporativa de la compañía con tecnologías web estándar.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const cvSkillGroups: CvSkillGroup[] = [
  {
    title: 'Lenguajes y Frameworks Backend',
    description: 'Núcleo JVM acompañado de Python y experiencia en Node.js y Ruby.',
    items: [
      'Java (17, 21, 25)',
      'Kotlin',
      'Python',
      'Spring Framework',
      'Spring Boot',
      'Spring Cloud',
      'Node.js',
      'Express',
      'Ruby on Rails',
    ],
  },
  {
    title: 'Arquitectura y Prácticas',
    description: 'Sistemas desacoplados, mantenibles y alineados con el dominio.',
    items: [
      'Solution Architecture',
      'Microservicios',
      'Clean Architecture',
      'DDD',
      'CQRS',
      'SOLID',
      'Event-Driven',
      'Programación Reactiva',
      'APIs REST',
      'Software Craftsmanship',
      'Deuda Técnica',
      'DevEx',
      'Scrum / Kanban',
    ],
  },
  {
    title: 'IA e Ingeniería Agéntica',
    description: 'Modelos de lenguaje y flujos agénticos aplicados al desarrollo.',
    items: [
      'IA',
      'LLMs (Claude, Gemini)',
      'Desarrollo Asistido por IA',
      'Agentic Workflows',
      'Agent Harnesses',
      'Claude Code',
      'Antigravity',
      'LiteLLM',
      'Prompt Engineering',
    ],
  },
  {
    title: 'Datos y Mensajería',
    description: 'Persistencia políglota y comunicación asíncrona fiable.',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'CouchDB',
      'Apache Kafka',
      'ActiveMQ',
      'Red Hat AMQ',
    ],
  },
  {
    title: 'Cloud y Plataformas',
    description: 'Cargas cloud-native y middleware empresarial de alta disponibilidad.',
    items: [
      'AWS (EKS, RDS, S3, ElastiCache)',
      'Microsoft Azure',
      'Docker',
      'Kubernetes',
      'Red Hat OpenShift',
      'RHEL',
      'Red Hat 3Scale / SSO',
      'JBoss EAP',
      'Tomcat',
    ],
  },
  {
    title: 'CI/CD, DevOps y Observabilidad',
    description: 'Entregas automatizadas, análisis estático y visibilidad productiva.',
    items: [
      'CI/CD',
      'Git / SVN',
      'GitHub Actions',
      'GitLab CI/CD',
      'Jenkins',
      'Azure DevOps',
      'Maven / Gradle',
      'SonarQube',
      'Nexus',
      'Observabilidad',
      'Pre-commit / Ruff',
    ],
  },
  {
    title: 'Testing y Calidad',
    description: 'Verificación automatizada de unidad, arquitectura, contrato e integración.',
    items: [
      'JUnit 4/5',
      'Kotest',
      'Mockito / MockK',
      'PowerMock',
      'AssertJ',
      'ArchUnit',
      'Konsist',
      'Testcontainers',
      'RestAssured',
      'BDD / Cucumber',
      'Pytest',
    ],
  },
  {
    title: 'Frontend y Web',
    description: 'Interfaces modernas, accesibles y orientadas al rendimiento.',
    items: [
      'TypeScript',
      'JavaScript',
      'Angular / AngularJS',
      'Astro',
      'Tailwind CSS',
      'HTML5 / CSS3',
      'JSF / PrimeFaces',
      'Drupal / PrestaShop / Joomla!',
    ],
  },
];

export const cvProjects: CvProject[] = [
  {
    slug: 'esd',
    name: 'Electricity Share Distributor',
    repoUrl: 'https://github.com/marcosDLCS/electricity-share-distributor',
    bullets: [
      'CLI en Python para comunidades de propietarios en España que calcula repartos óptimos de autoconsumo fotovoltaico (RD 244/2019 y Orden TED/1247/2021) a partir de DATADIS, Huawei y Open-Meteo.',
      'Optimización cóncava contrastada con programación lineal (SciPy HiGHS), informes bilingües (HTML, SVG, Excel, CSV) y auditoría GDPR.',
    ],
    stack: ['Python 3.14+', 'Typer', 'Rich', 'SciPy (HiGHS)', 'Openpyxl', 'Pytest', 'i18n', 'GDPR'],
  },
  {
    slug: 'bdel',
    name: 'Bluesky Deleter',
    repoUrl: 'https://github.com/marcosDLCS/bluesky-deleter',
    bullets: [
      'CLI en Python con modo dry-run por defecto para depurar publicaciones, respuestas, republicaciones y "me gusta" en Bluesky mediante AT Protocol.',
      'Confirmación interactiva, protección de publicaciones fijadas, borrados por lotes con respaldo y control de rate limiting (429 / Retry-After).',
    ],
    stack: ['Python 3.14+', 'Typer', 'Rich', 'httpx', 'AT Protocol', 'Ruff', 'Pre-commit'],
  },
  {
    slug: 'mdlcs.dev',
    name: 'Blog Técnico y Club de Lectura',
    repoUrl: 'https://github.com/marcosDLCS/marcosdlcs.github.io',
    liveUrl: 'https://mdlcs.dev',
    liveLabel: 'Visitar web',
    bullets: [
      'Blog técnico, portal de mentoría y club de lectura interactivo desplegados en GitHub Pages con 100/100 en Lighthouse.',
      'Colecciones tipadas Astro + Zod, Tailwind CSS v4 (4 temas), búsqueda Pagefind, tarjetas OG con Satori y CI/CD con GitHub Actions.',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS v4', 'Zod', 'Pagefind', 'Satori', 'GitHub Actions'],
  },
];

export const cvEducation: CvEducation[] = [
  {
    degree: 'Grado en Ingeniería Informática',
    institution: 'Universidad Europea Miguel de Cervantes (UEMC)',
    period: 'Oct 2025 – Oct 2030',
    badge: 'En curso',
  },
  {
    degree: 'Especialización en Inteligencia Artificial y Big Data',
    institution: 'IES Ribera de Castilla',
    period: 'Ene 2025 – Jun 2025',
  },
  {
    degree: 'Máster en Aplicaciones en la Nube (Cloud Apps)',
    institution: 'Universidad Rey Juan Carlos (URJC)',
    period: '2019 – 2020',
  },
  {
    degree: 'Técnico Superior en Desarrollo de Aplicaciones Web',
    institution: 'IES Galileo',
    period: '2012 – 2014',
    badge: 'Matrícula de Honor',
  },
];

export const cvCertifications: CvCertification[] = [
  {
    name: 'ChatGPT Prompt Engineering for Developers',
  },
  {
    name: 'First Certificate in English (FCE)',
    issuer: 'Cambridge English',
  },
];

export const cvAwards: CvAward[] = [
  {
    title: 'Matrícula de Honor en Desarrollo de Aplicaciones Web',
    issuer: 'IES Galileo',
    year: '2014',
  },
  {
    title: 'Ganador del I Concurso de Datos Abiertos',
    issuer: 'Junta de Castilla y León',
  },
];

export const cvLanguages: CvLanguage[] = [
  {
    code: 'es',
    name: 'Español',
    level: 'Nativo / Bilingüe',
  },
  {
    code: 'en',
    name: 'Inglés',
    level: 'Nivel Profesional de Trabajo (Cambridge FCE)',
  },
];

export const cvCommunity: CvCommunityItem[] = [
  {
    title: 'Teach[Tech] — Mentor y Community Manager',
    period: 'May 2021 – Jul 2023',
    location: 'Valladolid',
    description:
      'Mentor (2021–2023) y Community Manager (2022–2023) en iniciativa sin ánimo de lucro para acercar la programación desde cero y el acceso al sector IT.',
    links: [],
  },
  {
    title: 'Mentoría IT Voluntaria',
    description:
      'Acompañamiento gratuito en español e inglés sobre salidas profesionales en tecnología, redes de empleo y desarrollo de carrera.',
    links: [{ label: 'Explorar mentoría', href: '/mentoring/' }],
  },
  {
    title: 'Divulgación y Blog Técnico',
    description:
      'Artículos sobre ingeniería de software, deuda técnica, entrevistas y documentación —serie «No te olvides de la documentación»— y Club de Lectura.',
    links: [
      { label: 'Leer artículos', href: '/posts/' },
      { label: 'Club de lectura', href: '/books/' },
    ],
  },
];

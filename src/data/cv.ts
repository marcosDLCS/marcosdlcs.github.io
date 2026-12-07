export interface CvHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface CvRole {
  title: string;
  period: string;
  location?: string;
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
  location: string;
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
    'Desarrollador de Software Senior · Backend y Sistemas Distribuidos · Arquitectura de Soluciones · Tech Lead',
  location: 'Valladolid, Castilla y León, España',
  currentStatus: 'En activo · SEAT:CODE',
  summary:
    'Desarrollador de Software Senior y Tech Lead con más de 12 años de experiencia diseñando, desarrollando y escalando sistemas backend distribuidos en el ecosistema de la Máquina Virtual de Java (JVM) —principalmente con Java (17, 21, 25), Kotlin, Spring Framework, Spring Boot y Spring Cloud—, además de Python y flujos modernos de ingeniería asistida por Inteligencia Artificial (IA) y sistemas agénticos. Sólida trayectoria en Arquitectura de Soluciones, Arquitectura Limpia (Clean Architecture), Domain-Driven Design (DDD), microservicios orientados a eventos y reactivos, entrega cloud-native sobre AWS, Azure, Kubernetes y Red Hat OpenShift, observabilidad en producción y automatización de CI/CD.',
  focusNote:
    'Orientado al Software Craftsmanship, la Developer Experience (DevEx), la documentación técnica y la entrega de producto en automoción y movilidad conectada, comercio electrónico, banca, aeronáutica, logística y retail.',
  highlights: [
    {
      value: '+12 años',
      label: 'Experiencia en ingeniería',
      detail: 'Backend, arquitectura y liderazgo técnico',
    },
    {
      value: '6 sectores',
      label: 'Dominios productivos',
      detail: 'Automoción, e-commerce, banca, aeronáutica, logística y retail',
    },
    {
      value: 'JVM · Cloud · IA',
      label: 'Especialización',
      detail: 'Java, Kotlin, Spring, AWS, Kubernetes e ingeniería agéntica',
    },
    {
      value: 'ES · EN',
      label: 'Idiomas de trabajo',
      detail: 'Español nativo · Inglés profesional (Cambridge FCE)',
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
    location: 'Valladolid, Castilla y León, España',
    current: true,
    roles: [
      {
        title: 'Senior Software Developer',
        period: 'Ene 2024 – Actualidad',
        team: 'Área de negocio Engagement — Equipo OLA (CRS Squad)',
        sector: 'Automoción y Movilidad Conectada',
        bullets: [
          'Desarrollo y evolución de un conjunto unificado de servicios backend de baja latencia que dan soporte a las aplicaciones móviles de vehículo conectado MyCupra y MySeat dentro del área de negocio Engagement.',
          'Diseño e implementación de microservicios cloud-native en Kotlin y Java (21, 25) sobre el ecosistema Spring Framework, desplegando artefactos productivos en Amazon Web Services (AWS) con foco en latencia mínima y alta fiabilidad.',
          'Diseño y fortalecimiento de la estrategia de observabilidad en producción para mejorar la visibilidad operativa, el diagnóstico de incidencias y la fiabilidad de los servicios distribuidos.',
          'Estandarización y automatización de despliegues en la nube mediante pipelines de Integración y Entrega Continua (CI/CD), garantizando entregas eficientes y repetibles.',
          'Impulso continuo de nuevos acuerdos de equipo y formas de trabajo orientadas a incrementar la productividad y la experiencia de desarrollo (Developer Experience / DevEx).',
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
    location: 'Valladolid, Castilla y León, España',
    roles: [
      {
        title: 'Senior Software Developer',
        period: 'Nov 2021 – Ene 2024',
        team: 'Equipos Specialist Offer',
        sector: 'Comercio Electrónico y Marketplace Europeo',
        bullets: [
          'Desarrollo de servicios de alto rendimiento en el área Specialist Offer para garantizar la ingesta y exposición de datos de producto y ofertas con los máximos estándares de calidad y eficiencia operativa.',
          'Construcción de flujos de comunicación asíncrona y orientados a eventos con Apache Kafka para desacoplar procesos de ingesta y publicación de catálogo en sistemas distribuidos.',
          'Implementación de estrategias de persistencia políglota con PostgreSQL, Redis y MongoDB sobre infraestructura gestionada de AWS (Amazon RDS, Amazon ElastiCache y Amazon S3).',
          'Operación de microservicios contenerizados sobre Docker y Kubernetes en Amazon Elastic Kubernetes Service (AWS EKS), con ciclos automatizados de CI/CD en GitLab CI/CD.',
          'Promoción activa de buenas prácticas de ingeniería de software dentro del equipo, impulsando la adopción de Arquitectura Limpia, patrones de Microservicios, Domain-Driven Design (DDD) y principios SOLID.',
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
          'Kubernetes (AWS EKS)',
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
    location: 'Valladolid, Castilla y León, España',
    summary:
      'Evolución progresiva durante más de 7 años desde desarrollador junior hasta Tech Lead en proyectos críticos multicliente.',
    roles: [
      {
        title: 'Senior Software Developer & Tech Lead',
        period: 'Ago 2019 – Nov 2021',
        sector: 'Banca, Logística, Retail',
        bullets: [
          'Liderazgo técnico en proyectos de desarrollo de APIs REST y microservicios empresariales bajo principios de Arquitectura Limpia (Clean Architecture) y Domain-Driven Design (DDD).',
          'Entrega integral de aplicaciones combinando servicios backend en Spring y Spring Boot (1.5.x / 2.x) con aplicaciones frontend en Angular (>6) sobre PostgreSQL y MongoDB.',
          'Diseño y despliegue de soluciones en la nube y middleware sobre Microsoft Azure y el ecosistema empresarial de Red Hat (RHEL, OpenShift, 3Scale, Red Hat SSO y Red Hat AMQ), junto con JBoss EAP y Apache Tomcat.',
          'Implantación de pruebas automatizadas y aseguramiento de calidad mediante JUnit 4/5, Mockito, RestAssured y Testcontainers integrados en pipelines de Azure DevOps, Jenkins, SonarQube y Nexus.',
          'Coordinación de entregas iterativas bajo metodologías ágiles (Scrum y Kanban) para clientes de banca, logística y retail.',
        ],
        stack: [
          'Java',
          'Spring Boot',
          'Angular',
          'Clean Architecture',
          'DDD',
          'Microsoft Azure',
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
          'Diseño y desarrollo de APIs REST y microservicios corporativos para entornos exigentes en banca, aeronáutica, logística y retail.',
          'Implementación de servicios backend con Spring y Spring Boot (1.5.x / 2.x) y aplicaciones frontend con Angular (>6), trabajando con PostgreSQL y MongoDB.',
          'Desarrollo de baterías de pruebas unitarias, de integración y de API con JUnit 4/5, Mockito, PowerMock, RestAssured y AssertJ para garantizar la estabilidad de los flujos de negocio.',
          'Despliegue y configuración sobre Red Hat OpenShift, Red Hat 3Scale, Red Hat SSO, Red Hat AMQ, JBoss y Apache Tomcat dentro de flujos con Git, SVN, Azure DevOps, Jenkins, SonarQube y Nexus.',
        ],
        stack: [
          'Java',
          'Spring Boot',
          'Angular',
          'Microservicios',
          'PostgreSQL',
          'MongoDB',
          'Red Hat OpenShift',
          'JUnit / Mockito / RestAssured',
          'Jenkins',
        ],
      },
      {
        title: 'Junior Software Developer',
        period: 'Ago 2014 – Ene 2016',
        sector: 'Aeronáutica, Logística, Comercio Electrónico, Industria',
        bullets: [
          'Desarrollo de aplicaciones web empresariales en Java utilizando Spring Framework y Seam Framework, junto con interfaces frontend en HTML5, CSS3, JavaScript, JavaServer Faces (JSF) y PrimeFaces.',
          'Construcción de aplicaciones de página única (SPAs) con AngularJS, Node.js, Express y Apache CouchDB para soluciones industriales y logísticas.',
          'Creación de portales web corporativos y plataformas de comercio electrónico sobre CMS Drupal (6 y 7) y PrestaShop en un equipo especializado en metodologías ágiles.',
        ],
        stack: [
          'Java',
          'Spring Framework',
          'Seam Framework',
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
    location: 'Valladolid, España',
    sector: 'Estudio Creativo, Administración Pública, Pymes',
    bullets: [
      'Desarrollo y puesta en producción de la web corporativa de Perruncho Studio utilizando Ruby, Ruby on Rails, HTML5 y JavaScript.',
      'Desarrollo de sitios web basados en Joomla! CMS adaptados a administraciones públicas y pequeñas empresas.',
    ],
    stack: ['Ruby', 'Ruby on Rails', 'HTML5', 'JavaScript', 'Joomla! CMS'],
  },
  {
    company: 'Dávila Villalobos S.L.U.',
    role: 'Web Developer',
    period: 'Jun 2014 – Sep 2014',
    location: 'Valladolid, España',
    sector: 'Presencia Web Corporativa',
    bullets: [
      'Desarrollo y publicación de la página web corporativa de Dávila Villalobos S.L.U. empleando tecnologías web estándar.',
    ],
    stack: ['HTML', 'CSS', 'JavaScript'],
  },
];

export const cvSkillGroups: CvSkillGroup[] = [
  {
    title: 'Lenguajes y Frameworks Backend',
    description: 'Núcleo principal sobre la JVM combinado con Python y experiencia previa en Node.js y Ruby.',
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
    title: 'Arquitectura y Prácticas de Ingeniería',
    description: 'Diseño de sistemas desacoplados, mantenibles y alineados con el dominio del negocio.',
    items: [
      'Arquitectura de Soluciones',
      'Microservicios',
      'Clean Architecture',
      'Domain-Driven Design (DDD)',
      'CQRS',
      'SOLID',
      'Event-Driven Architecture',
      'Programación Reactiva',
      'APIs REST',
      'Software Craftsmanship',
      'Gestión de Deuda Técnica',
      'DevEx',
      'Scrum / Kanban',
    ],
  },
  {
    title: 'IA e Ingeniería Agéntica',
    description: 'Integración práctica de modelos de lenguaje y flujos agénticos en el ciclo de desarrollo.',
    items: [
      'Inteligencia Artificial (IA)',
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
    title: 'Datos, Bases de Datos y Mensajería',
    description: 'Persistencia políglota y comunicación asíncrona fiable entre servicios distribuidos.',
    items: [
      'PostgreSQL',
      'MySQL',
      'MongoDB',
      'Redis',
      'Apache CouchDB',
      'Apache Kafka',
      'ActiveMQ',
      'Red Hat AMQ',
    ],
  },
  {
    title: 'Cloud, Contenedores y Plataformas',
    description: 'Operación de cargas cloud-native y middleware empresarial de alta disponibilidad.',
    items: [
      'AWS (EKS, RDS, S3, ElastiCache)',
      'Microsoft Azure',
      'Docker',
      'Kubernetes',
      'Red Hat OpenShift',
      'RHEL',
      'Red Hat 3Scale',
      'Red Hat SSO',
      'JBoss EAP',
      'Apache Tomcat',
    ],
  },
  {
    title: 'CI/CD, DevOps y Observabilidad',
    description: 'Automatización de calidad, entregas repetibles y visibilidad operativa en producción.',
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
      'Pre-commit',
      'Ruff',
    ],
  },
  {
    title: 'Testing y Calidad de Software',
    description: 'Verificación automatizada desde unidad y arquitectura hasta integración y contrato.',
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
    title: 'Frontend y Desarrollo Web',
    description: 'Construcción de interfaces web modernas, accesibles y orientadas al rendimiento.',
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
      'Plataforma CLI en Python para comunidades de propietarios en España orientada al análisis energético y al cálculo óptimo de coeficientes de reparto de autoconsumo fotovoltaico colectivo (RD 244/2019 y Orden TED/1247/2021).',
      'Ingesta unificada de series temporales de DATADIS, inversores Huawei (.xlsx) y meteorología horaria de Open-Meteo, gestionando cambios horarios europeos (DST).',
      'Motor vectorizado de optimización cóncava contrastado con programación lineal (SciPy HiGHS), informes bilingües (HTML, SVG, Excel, CSV) y auditoría GDPR/RGPD automatizada.',
    ],
    stack: ['Python 3.14+', 'Typer', 'Rich', 'SciPy (HiGHS)', 'Openpyxl', 'Pytest', 'i18n', 'GDPR'],
  },
  {
    slug: 'bdel',
    name: 'Bluesky Deleter',
    repoUrl: 'https://github.com/marcosDLCS/bluesky-deleter',
    bullets: [
      'Herramienta CLI en Python orientada a la seguridad (dry-run por defecto) para depurar publicaciones, respuestas, republicaciones y "me gusta" en Bluesky mediante el protocolo AT.',
      'Incluye confirmación interactiva previa, protección automática de publicaciones fijadas, borrados por lotes con respaldo por registro y gestión de límites de tasa (429 / Retry-After).',
    ],
    stack: ['Python 3.14+', 'Typer', 'Rich', 'httpx', 'AT Protocol', 'Ruff', 'Pre-commit'],
  },
  {
    slug: 'mdlcs.dev',
    name: 'Blog Técnico Personal y Club de Lectura',
    repoUrl: 'https://github.com/marcosDLCS/marcosdlcs.github.io',
    liveUrl: 'https://mdlcs.dev',
    liveLabel: 'Visitar web',
    bullets: [
      'Sitio editorial estático, portal de mentoría y catálogo interactivo de club de lectura sobre ingeniería de software desplegado en GitHub Pages con Lighthouse 100/100.',
      'Colecciones tipadas con Astro y Zod, Tailwind CSS v4 (modos claro, oscuro, sistema y alto contraste), búsqueda estática Pagefind, tarjetas OG con Satori y despliegue con GitHub Actions.',
    ],
    stack: ['Astro', 'TypeScript', 'Tailwind CSS v4', 'Zod', 'Pagefind', 'Satori', 'GitHub Actions'],
  },
  {
    slug: 'urjc-mca-ci-delivery',
    name: 'Plataforma de Seguros DDD/CQRS y CI/CD',
    repoUrl: 'https://github.com/marcosDLCS/urjc-mca-ci-delivery',
    bullets: [
      'Proyecto del Máster en Aplicaciones en la Nube que modela una aplicación REST de seguros del hogar, coberturas e incidencias con DDD, CQRS y reglas de dominio antifraude.',
      'Flujos completos de CI/CD en GitHub Actions con pruebas unitarias, pruebas end-to-end, análisis estático, archivado de artefactos y empaquetado de versiones.',
    ],
    stack: ['Java', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL', 'MapStruct', 'DDD', 'CQRS', 'GitHub Actions'],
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
    degree: 'Curso de Especialización (Máster de FP) en Inteligencia Artificial y Big Data',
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
    title: 'Teach[Tech] — Mentor Voluntario y Community Manager',
    period: 'May 2021 – Jul 2023',
    location: 'Valladolid, España',
    description:
      'Mentor (edición 2021) y Mentor y Community Manager (ediciones 2022 y 2023) en iniciativa sin ánimo de lucro dedicada a enseñar a programar desde cero y facilitar la entrada de nuevo talento al sector tecnológico.',
    links: [],
  },
  {
    title: 'Mentoría IT Voluntaria Independiente',
    description:
      'Orientación gratuita y desinteresada en español e inglés sobre salidas profesionales en IT, redes de empleo, planes de desarrollo profesional y aprendizajes del sector.',
    links: [{ label: 'Explorar mentoría', href: '/mentoring/' }],
  },
  {
    title: 'Divulgación y Blog Técnico',
    description:
      'Artículos sobre ingeniería de software, deuda técnica, entrevistas y documentación —como la serie «No te olvides de la documentación» (2024–2026)— además de un Club de Lectura categorizado.',
    links: [
      { label: 'Leer artículos', href: '/posts/' },
      { label: 'Club de lectura', href: '/books/' },
    ],
  },
];

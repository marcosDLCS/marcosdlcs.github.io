import type { Locale } from '../i18n/config';
import { localizePath } from '../i18n/utils';

export interface CvHighlight {
  value: string;
  label: string;
  detail: string;
}

export type CvBullet = string | { label: string; text: string };

export interface CvRole {
  title: string;
  period: string;
  team?: string;
  sector: string;
  bullets: CvBullet[];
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

export interface CvData {
  profile: {
    name: string;
    headline: string;
    location: string;
    currentStatus: string;
    summary: string;
    highlights: CvHighlight[];
    links: {
      linkedin: string;
      github: string;
      cvRepo: string;
      cvEs: string;
      cvEn: string;
      bluesky: string;
      telegram: string;
    };
  };
  experience: CvCompanyExperience[];
  earlyExperience: CvEarlyExperience[];
  skillGroups: CvSkillGroup[];
  projects: CvProject[];
  education: CvEducation[];
  certifications: CvCertification[];
  awards: CvAward[];
  languages: CvLanguage[];
  community: CvCommunityItem[];
}

const SHARED_LINKS = {
  linkedin: 'https://www.linkedin.com/in/marcosdlcs/',
  github: 'https://github.com/marcosDLCS',
  cvRepo: 'https://github.com/marcosDLCS/curriculum-vitae',
  cvEs: 'https://github.com/marcosDLCS/curriculum-vitae/blob/main/cv-es.md',
  cvEn: 'https://github.com/marcosDLCS/curriculum-vitae/blob/main/cv-en.md',
  bluesky: 'https://bsky.app/profile/marcosdlcs.bsky.social',
  telegram: 'https://t.me/marcosDLCS',
} as const;

const cvEs: CvData = {
  profile: {
    name: 'Marcos de la Calle',
    headline:
      'Desarrollador de Software Senior · Backend y Sistemas Distribuidos · Arquitectura · Tech Lead',
    location: 'Valladolid, España',
    currentStatus: 'En activo · SEAT:CODE',
    summary:
      'Desarrollador de software senior y Tech Lead con más de 12 años diseñando y escalando sistemas backend distribuidos sobre la JVM (Java, Kotlin, Spring) y cloud (AWS, Kubernetes). Especializado en Clean Architecture, DDD, modernización de plataformas, observabilidad e ingeniería asistida por IA en 6 sectores.',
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
        detail: 'Java, Kotlin, Spring, AWS, Terraform, Kafka e IA agéntica',
      },
      {
        value: 'ES · EN',
        label: 'Idiomas',
        detail: 'Español nativo · Inglés profesional (FCE)',
      },
    ],
    links: SHARED_LINKS,
  },
  experience: [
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
            {
              label: 'Servicios core',
              text: 'Evoluciono un conjunto unificado de microservicios cloud-native de baja latencia en Kotlin y Java (21, 25) con Spring Boot y Spring Cloud para las apps de vehículo conectado MyCupra y MySeat en AWS.',
            },
            {
              label: 'Modernización de plataforma',
              text: 'Lideré actualizaciones mayores de Spring Boot (3.x y 4.x) en librerías compartidas y microservicios, evalué la adopción de Java 25 y refactoricé servicios core al 100 % en Kotlin.',
            },
            {
              label: 'Seguridad y resiliencia',
              text: 'Implementé filtrado de tráfico y validación de peticiones en el edge —reduciendo notablemente la carga innecesaria sobre servicios internos—, junto a gestión de vulnerabilidades, hardening de contenedores y saneamiento de APIs.',
            },
            {
              label: 'Rendimiento y arquitectura',
              text: 'Reduje latencia y errores en dominios core rediseñando límites de servicio, añadiendo persistencia interna para evitar llamadas externas redundantes, modernizando APIs REST y consolidando flujos de eventos.',
            },
            {
              label: 'Mensajería y migraciones cloud',
              text: 'Migré WebSockets legacy a Azure Service Bus, afiné clústeres Kafka en AWS (retención, gobernanza y utilidades de inspección), apoyé migraciones con AWS DMS (runbooks y postmortems), mantuve IaC en Terraform y ejecuté upgrades controlados de MySQL en producción.',
            },
            {
              label: 'Observabilidad y CI/CD',
              text: 'Integré versionado automático en Datadog, optimicé workflows de GitHub Actions, transformé logs ruidosos en métricas KPI y di soporte en respuesta a incidentes en producción.',
            },
            {
              label: 'IA agéntica, DevEx y liderazgo',
              text: 'Estandaricé guías AGENTS.md para mejorar el contexto y la eficiencia de tokens, impartí sesiones internas sobre flujos agénticos, creé utilidades de equipo (Bash, Postman), lideré spikes en el backend chapter y participé en onboarding y entrevistas técnicas.',
            },
          ],
          stack: [
            'Kotlin',
            'Java 21 / 25',
            'Spring Boot 3 / 4',
            'Spring Cloud',
            'Apache Kafka',
            'Azure Service Bus',
            'MySQL',
            'AWS (DMS)',
            'Terraform (IaC)',
            'Docker',
            'GitHub Actions',
            'Datadog',
            'API Security',
            'AGENTS.md',
            'Clean Architecture / DDD',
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
            'Desarrollé servicios de alto rendimiento para ingerir y exponer datos de catálogo y ofertas.',
            'Desacoplé la publicación del catálogo mediante flujos asíncronos orientados a eventos con Apache Kafka.',
            'Diseñé persistencia políglota con PostgreSQL, Redis y MongoDB sobre AWS gestionado (RDS, ElastiCache, S3).',
            'Operé microservicios en Docker y AWS EKS con GitLab CI/CD impulsando Clean Architecture, DDD y SOLID.',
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
        'Más de 7 años de progresión desde desarrollador junior hasta Tech Lead en proyectos críticos multicliente.',
      roles: [
        {
          title: 'Senior Software Developer & Tech Lead',
          period: 'Ago 2019 – Nov 2021',
          sector: 'Banca, Logística, Retail',
          bullets: [
            'Lideré el diseño técnico de APIs REST y microservicios empresariales con Clean Architecture y DDD.',
            'Entregué aplicaciones full-stack con Spring Boot, Angular, PostgreSQL y MongoDB bajo Scrum y Kanban.',
            'Definí arquitectura cloud y middleware en Microsoft Azure y Red Hat (RHEL, OpenShift, 3Scale, SSO, AMQ) con QA automatizado (Testcontainers, RestAssured, SonarQube).',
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
            'Diseñé y desarrollé APIs REST y microservicios corporativos con Spring Boot, Angular, PostgreSQL y MongoDB.',
            'Construí suites de pruebas unitarias, de integración y API con JUnit 4/5, Mockito, PowerMock, RestAssured y AssertJ.',
            'Desplegué aplicaciones en Red Hat OpenShift, JBoss EAP y Tomcat integrados con Jenkins, Azure DevOps y Nexus.',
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
            'Desarrollé aplicaciones web Java con Spring, Seam, JSF/PrimeFaces, HTML5, CSS3 y JavaScript.',
            'Construí SPAs con AngularJS, Node.js, Express y Apache CouchDB para clientes industriales y logísticos.',
            'Implementé portales corporativos y tiendas online en Drupal (6/7) y PrestaShop.',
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
  ],
  earlyExperience: [
    {
      company: 'Perruncho Studio',
      role: 'Web Developer',
      period: 'Ene 2014 – Dic 2015',
      sector: 'Estudio Creativo, Sector Público, Pymes',
      bullets: [
        'Desarrollé la web corporativa del estudio en Ruby on Rails, HTML5 y JavaScript, además de sitios en Joomla! CMS para pymes y sector público.',
      ],
      stack: ['Ruby', 'Ruby on Rails', 'HTML5', 'JavaScript', 'Joomla! CMS'],
    },
    {
      company: 'Dávila Villalobos S.L.U.',
      role: 'Web Developer',
      period: 'Jun 2014 – Sep 2014',
      sector: 'Presencia Web Corporativa',
      bullets: [
        'Diseñé, desarrollé y publiqué la web corporativa de la compañía con tecnologías web estándar.',
      ],
      stack: ['HTML', 'CSS', 'JavaScript'],
    },
  ],
  skillGroups: [
    {
      title: 'Lenguajes y Frameworks Backend',
      items: [
        'Java (17, 21, 25)',
        'Kotlin',
        'Python',
        'Bash',
        'Spring Framework',
        'Spring Boot (2.x–4.x)',
        'Spring Cloud',
        'Node.js',
        'Express',
        'Ruby on Rails',
      ],
    },
    {
      title: 'Arquitectura y Prácticas',
      items: [
        'Solution Architecture',
        'Microservicios',
        'Clean Architecture',
        'DDD',
        'CQRS',
        'SOLID',
        'Event-Driven / Async',
        'Programación Reactiva',
        'APIs REST',
        'API Security',
        'Vulnerability Management',
        'Incident Response',
        'Software Craftsmanship',
        'Deuda Técnica',
        'DevEx',
        'Tech Hiring y Onboarding',
        'Scrum / Kanban',
      ],
    },
    {
      title: 'IA e Ingeniería Agéntica',
      items: [
        'IA',
        'LLMs (Claude, Gemini)',
        'Desarrollo Asistido por IA',
        'Agentic Workflows',
        'Agent Harnesses',
        'AGENTS.md',
        'Claude Code',
        'Antigravity',
        'LiteLLM',
        'Prompt Engineering',
      ],
    },
    {
      title: 'Datos y Mensajería',
      items: [
        'PostgreSQL',
        'MySQL',
        'MongoDB',
        'Redis',
        'Apache Kafka',
        'Azure Service Bus',
        'WebSockets',
        'ActiveMQ',
        'Red Hat AMQ',
      ],
    },
    {
      title: 'Cloud y Plataformas',
      items: [
        'AWS (EKS, RDS, DMS, S3, ElastiCache)',
        'Microsoft Azure',
        'Terraform (IaC)',
        'Docker (Hardening)',
        'Kubernetes',
        'Red Hat OpenShift',
        'RHEL',
        'Red Hat 3Scale / SSO',
        'JBoss EAP / Tomcat',
      ],
    },
    {
      title: 'CI/CD, DevOps y Observabilidad',
      items: [
        'CI/CD',
        'Git',
        'GitHub Actions',
        'GitLab CI/CD',
        'Jenkins',
        'Azure DevOps',
        'Maven / Gradle',
        'SonarQube',
        'Nexus',
        'Datadog',
        'Observabilidad (Métricas y Logs)',
        'Postman',
        'Pre-commit / Ruff',
      ],
    },
    {
      title: 'Testing y Calidad',
      items: [
        'JUnit 4/5',
        'Kotest',
        'Mockito / MockK',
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
      items: [
        'TypeScript',
        'JavaScript',
        'Angular',
        'Astro',
        'Tailwind CSS',
        'HTML5 / CSS3',
      ],
    },
  ],
  projects: [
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
  ],
  education: [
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
  ],
  certifications: [
    {
      name: 'ChatGPT Prompt Engineering for Developers',
    },
    {
      name: 'First Certificate in English (FCE)',
      issuer: 'Cambridge English',
    },
  ],
  awards: [
    {
      title: 'Matrícula de Honor en Desarrollo de Aplicaciones Web',
      issuer: 'IES Galileo',
      year: '2014',
    },
    {
      title: 'Ganador del I Concurso de Datos Abiertos',
      issuer: 'Junta de Castilla y León',
    },
  ],
  languages: [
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
  ],
  community: [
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
  ],
};

const cvEn: CvData = {
  profile: {
    name: 'Marcos de la Calle',
    headline:
      'Senior Software Developer · Backend & Distributed Systems · Architecture · Tech Lead',
    location: 'Valladolid, Spain',
    currentStatus: 'Active · SEAT:CODE',
    summary:
      'Senior software developer and Tech Lead with 12+ years building and scaling distributed backend systems on the JVM (Java, Kotlin, Spring) and cloud (AWS, Kubernetes). Focused on Clean Architecture, DDD, platform modernization, observability, and AI-assisted engineering across 6 industries.',
    highlights: [
      {
        value: '+12 years',
        label: 'Experience',
        detail: 'Backend, architecture, and technical leadership',
      },
      {
        value: '6 industries',
        label: 'Domains',
        detail: 'Automotive, e-commerce, banking, aerospace, logistics, and retail',
      },
      {
        value: 'JVM · Cloud · AI',
        label: 'Specialization',
        detail: 'Java, Kotlin, Spring, AWS, Terraform, Kafka, and agentic AI',
      },
      {
        value: 'ES · EN',
        label: 'Languages',
        detail: 'Native Spanish · Professional English (FCE)',
      },
    ],
    links: SHARED_LINKS,
  },
  experience: [
    {
      id: 'seat-code',
      company: 'SEAT:CODE',
      period: 'Jan 2024 – Present',
      location: 'Valladolid, Spain',
      current: true,
      roles: [
        {
          title: 'Senior Software Developer',
          period: 'Jan 2024 – Present',
          team: 'Engagement Area — OLA Team (CRS Squad)',
          sector: 'Automotive & Connected Mobility',
          bullets: [
            {
              label: 'Core services',
              text: 'Build and evolve low-latency, cloud-native microservices in Kotlin and Java (21, 25) with Spring Boot and Spring Cloud powering the MyCupra and MySeat connected-vehicle apps on AWS.',
            },
            {
              label: 'Platform modernization',
              text: 'Led major Spring Boot 3.x and 4.x upgrades across shared libraries and distributed services, evaluated Java 25 adoption, and refactored core services to 100% Kotlin.',
            },
            {
              label: 'Security & resilience',
              text: 'Cut unwanted load on internal services via edge traffic filtering and request validation, alongside vulnerability management, container hardening, and API lifecycle cleanup.',
            },
            {
              label: 'Performance & architecture',
              text: 'Lowered latency and error rates in core domains by reshaping service boundaries, adding internal persistence to remove redundant external calls, modernizing REST APIs, and consolidating event flows.',
            },
            {
              label: 'Messaging & cloud migrations',
              text: 'Migrated legacy WebSockets to Azure Service Bus, tuned AWS Kafka clusters (retention, governance, inspection tooling), supported AWS DMS migrations with runbooks and postmortems, maintained Terraform IaC, and ran controlled production MySQL upgrades.',
            },
            {
              label: 'Observability & CI/CD',
              text: 'Added automated release versioning in Datadog, streamlined GitHub Actions pipelines, replaced noisy logs with structured KPI metrics, and supported production incident response.',
            },
            {
              label: 'Agentic AI, DevEx & leadership',
              text: 'Standardized AGENTS.md guides for sharper context and token efficiency, ran internal sessions on agentic workflows, built team utilities (Bash, Postman), led backend chapter spikes, and supported onboarding and technical hiring.',
            },
          ],
          stack: [
            'Kotlin',
            'Java 21 / 25',
            'Spring Boot 3 / 4',
            'Spring Cloud',
            'Apache Kafka',
            'Azure Service Bus',
            'MySQL',
            'AWS (DMS)',
            'Terraform (IaC)',
            'Docker',
            'GitHub Actions',
            'Datadog',
            'API Security',
            'AGENTS.md',
            'Clean Architecture / DDD',
            'DevEx',
          ],
        },
      ],
    },
    {
      id: 'manomano',
      company: 'ManoMano',
      period: 'Nov 2021 – Jan 2024',
      location: 'Valladolid, Spain',
      roles: [
        {
          title: 'Senior Software Developer',
          period: 'Nov 2021 – Jan 2024',
          team: 'Specialist Offer Teams',
          sector: 'E-Commerce & Marketplace',
          bullets: [
            'Built high-throughput services to ingest and serve product catalog and offer data.',
            'Decoupled catalog publishing through asynchronous, event-driven Apache Kafka pipelines.',
            'Implemented polyglot persistence with PostgreSQL, Redis, and MongoDB on managed AWS services (RDS, ElastiCache, S3).',
            'Operated microservices on Docker and AWS EKS with GitLab CI/CD while championing Clean Architecture, DDD, and SOLID.',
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
      period: 'Aug 2014 – Nov 2021',
      location: 'Valladolid, Spain',
      summary:
        '7+ years progressing from junior engineer to Tech Lead on mission-critical multi-client projects.',
      roles: [
        {
          title: 'Senior Software Developer & Tech Lead',
          period: 'Aug 2019 – Nov 2021',
          sector: 'Banking, Logistics, Retail',
          bullets: [
            'Led technical architecture for enterprise REST APIs and microservices using Clean Architecture and DDD.',
            'Delivered full-stack applications with Spring Boot, Angular, PostgreSQL, and MongoDB under Scrum and Kanban.',
            'Architected cloud and middleware solutions on Microsoft Azure and Red Hat (RHEL, OpenShift, 3Scale, SSO, AMQ) backed by automated QA (Testcontainers, RestAssured, SonarQube).',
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
          period: 'Jan 2016 – Sep 2019',
          sector: 'Banking, Aerospace, Logistics, Retail',
          bullets: [
            'Designed and built enterprise REST APIs and microservices with Spring Boot, Angular, PostgreSQL, and MongoDB.',
            'Built unit, integration, and API test suites using JUnit 4/5, Mockito, PowerMock, RestAssured, and AssertJ.',
            'Deployed services to Red Hat OpenShift, JBoss EAP, and Tomcat integrated with Jenkins, Azure DevOps, and Nexus.',
          ],
          stack: [
            'Java',
            'Spring Boot',
            'Angular',
            'Microservices',
            'PostgreSQL',
            'MongoDB',
            'OpenShift',
            'JUnit / RestAssured',
            'Jenkins',
          ],
        },
        {
          title: 'Junior Software Developer',
          period: 'Aug 2014 – Jan 2016',
          sector: 'Aerospace, Logistics, E-commerce, Manufacturing',
          bullets: [
            'Built Java web applications with Spring, Seam, JSF/PrimeFaces, HTML5, CSS3, and JavaScript.',
            'Developed SPAs with AngularJS, Node.js, Express, and Apache CouchDB for industrial and logistics teams.',
            'Delivered corporate portals and online stores with Drupal (6/7) and PrestaShop.',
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
  ],
  earlyExperience: [
    {
      company: 'Perruncho Studio',
      role: 'Web Developer',
      period: 'Jan 2014 – Dec 2015',
      sector: 'Creative Studio, Public Sector, SMBs',
      bullets: [
        'Built the studio corporate site in Ruby on Rails, HTML5, and JavaScript, plus Joomla! CMS sites for SMBs and public agencies.',
      ],
      stack: ['Ruby', 'Ruby on Rails', 'HTML5', 'JavaScript', 'Joomla! CMS'],
    },
    {
      company: 'Dávila Villalobos S.L.U.',
      role: 'Web Developer',
      period: 'Jun 2014 – Sep 2014',
      sector: 'Corporate Web Presence',
      bullets: [
        'Designed, built, and launched the company corporate website with standard web technologies.',
      ],
      stack: ['HTML', 'CSS', 'JavaScript'],
    },
  ],
  skillGroups: [
    {
      title: 'Backend Languages & Frameworks',
      items: [
        'Java (17, 21, 25)',
        'Kotlin',
        'Python',
        'Bash',
        'Spring Framework',
        'Spring Boot (2.x–4.x)',
        'Spring Cloud',
        'Node.js',
        'Express',
        'Ruby on Rails',
      ],
    },
    {
      title: 'Architecture & Engineering Practices',
      items: [
        'Solution Architecture',
        'Microservices',
        'Clean Architecture',
        'DDD',
        'CQRS',
        'SOLID',
        'Event-Driven / Async',
        'Reactive Programming',
        'REST APIs',
        'API Security',
        'Vulnerability Management',
        'Incident Response',
        'Software Craftsmanship',
        'Technical Debt',
        'DevEx',
        'Tech Hiring & Onboarding',
        'Scrum / Kanban',
      ],
    },
    {
      title: 'AI & Agentic Engineering',
      items: [
        'AI',
        'LLMs (Claude, Gemini)',
        'AI-Assisted Development',
        'Agentic Workflows',
        'Agent Harnesses',
        'AGENTS.md',
        'Claude Code',
        'Antigravity',
        'LiteLLM',
        'Prompt Engineering',
      ],
    },
    {
      title: 'Data & Messaging',
      items: [
        'PostgreSQL',
        'MySQL',
        'MongoDB',
        'Redis',
        'Apache Kafka',
        'Azure Service Bus',
        'WebSockets',
        'ActiveMQ',
        'Red Hat AMQ',
      ],
    },
    {
      title: 'Cloud & Platforms',
      items: [
        'AWS (EKS, RDS, DMS, S3, ElastiCache)',
        'Microsoft Azure',
        'Terraform (IaC)',
        'Docker (Hardening)',
        'Kubernetes',
        'Red Hat OpenShift',
        'RHEL',
        'Red Hat 3Scale / SSO',
        'JBoss EAP / Tomcat',
      ],
    },
    {
      title: 'CI/CD, DevOps & Observability',
      items: [
        'CI/CD',
        'Git',
        'GitHub Actions',
        'GitLab CI/CD',
        'Jenkins',
        'Azure DevOps',
        'Maven / Gradle',
        'SonarQube',
        'Nexus',
        'Datadog',
        'Observability (Metrics & Logs)',
        'Postman',
        'Pre-commit / Ruff',
      ],
    },
    {
      title: 'Testing & Quality',
      items: [
        'JUnit 4/5',
        'Kotest',
        'Mockito / MockK',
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
      title: 'Frontend & Web',
      items: [
        'TypeScript',
        'JavaScript',
        'Angular',
        'Astro',
        'Tailwind CSS',
        'HTML5 / CSS3',
      ],
    },
  ],
  projects: [
    {
      slug: 'esd',
      name: 'Electricity Share Distributor',
      repoUrl: 'https://github.com/marcosDLCS/electricity-share-distributor',
      bullets: [
        'Python CLI for homeowners associations in Spain that computes optimal solar self-consumption sharing coefficients (RD 244/2019 & Order TED/1247/2021) from DATADIS, Huawei, and Open-Meteo.',
        'Concave optimization verified with linear programming (SciPy HiGHS), bilingual reports (HTML, SVG, Excel, CSV), and GDPR auditing.',
      ],
      stack: ['Python 3.14+', 'Typer', 'Rich', 'SciPy (HiGHS)', 'Openpyxl', 'Pytest', 'i18n', 'GDPR'],
    },
    {
      slug: 'bdel',
      name: 'Bluesky Deleter',
      repoUrl: 'https://github.com/marcosDLCS/bluesky-deleter',
      bullets: [
        'Python CLI with dry-run mode enabled by default to prune Bluesky posts, replies, reposts, and likes via the AT Protocol.',
        'Interactive confirmation, pinned-post protection, batched deletions with backup, and rate-limit handling (429 / Retry-After).',
      ],
      stack: ['Python 3.14+', 'Typer', 'Rich', 'httpx', 'AT Protocol', 'Ruff', 'Pre-commit'],
    },
    {
      slug: 'mdlcs.dev',
      name: 'Tech Blog & Reading Club',
      repoUrl: 'https://github.com/marcosDLCS/marcosdlcs.github.io',
      liveUrl: 'https://mdlcs.dev/en/',
      liveLabel: 'Visit site',
      bullets: [
        'Technical blog, mentoring portal, and interactive reading club deployed on GitHub Pages with 100/100 Lighthouse scores.',
        'Typed Astro + Zod collections, Tailwind CSS v4 (4 themes), Pagefind search, Satori OG cards, and GitHub Actions CI/CD.',
      ],
      stack: ['Astro', 'TypeScript', 'Tailwind CSS v4', 'Zod', 'Pagefind', 'Satori', 'GitHub Actions'],
    },
  ],
  education: [
    {
      degree: 'B.Sc. in Computer Engineering',
      institution: 'Universidad Europea Miguel de Cervantes (UEMC)',
      period: 'Oct 2025 – Oct 2030',
      badge: 'In progress',
    },
    {
      degree: 'Specialization in Artificial Intelligence & Big Data',
      institution: 'IES Ribera de Castilla',
      period: 'Jan 2025 – Jun 2025',
    },
    {
      degree: 'M.Sc. in Cloud Applications (Cloud Apps)',
      institution: 'Universidad Rey Juan Carlos (URJC)',
      period: '2019 – 2020',
    },
    {
      degree: 'Higher Technician in Web Application Development',
      institution: 'IES Galileo',
      period: '2012 – 2014',
      badge: 'Honors',
    },
  ],
  certifications: [
    {
      name: 'ChatGPT Prompt Engineering for Developers',
    },
    {
      name: 'First Certificate in English (FCE)',
      issuer: 'Cambridge English',
    },
  ],
  awards: [
    {
      title: 'Honors Distinction in Web Application Development',
      issuer: 'IES Galileo',
      year: '2014',
    },
    {
      title: 'Winner of the 1st Open Data Contest',
      issuer: 'Junta de Castilla y León',
    },
  ],
  languages: [
    {
      code: 'es',
      name: 'Spanish',
      level: 'Native / Bilingual',
    },
    {
      code: 'en',
      name: 'English',
      level: 'Professional Working Proficiency (Cambridge FCE)',
    },
  ],
  community: [
    {
      title: 'Teach[Tech] — Mentor & Community Manager',
      period: 'May 2021 – Jul 2023',
      location: 'Valladolid',
      description:
        'Mentor (2021–2023) and Community Manager (2022–2023) in a non-profit initiative helping beginners learn programming from scratch and enter the IT industry.',
      links: [],
    },
    {
      title: 'Volunteer IT Mentoring',
      description:
        'Free guidance in Spanish and English on tech career paths, job networks, and professional development.',
      links: [{ label: 'Explore mentoring', href: '/en/mentoring/' }],
    },
    {
      title: 'Technical Writing & Reading Club',
      description:
        'Articles on software engineering, technical debt, interviews, and documentation —including the “No te olvides de la documentación” series— plus Reading Club.',
      links: [
        { label: 'Read articles', href: '/en/posts/' },
        { label: 'Reading Club', href: '/en/books/' },
      ],
    },
  ],
};

export function getCvData(locale: Locale): CvData {
  const data = locale === 'en' ? cvEn : cvEs;
  return {
    ...data,
    community: data.community.map((item) => ({
      ...item,
      links: item.links.map((link) => ({
        ...link,
        href: link.external ? link.href : localizePath(link.href, locale),
      })),
    })),
  };
}

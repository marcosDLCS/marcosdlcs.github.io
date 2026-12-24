import type { Locale } from '../i18n/config';

export interface MentoringHighlight {
  value: string;
  label: string;
  detail: string;
}

export interface MentoringCardItem {
  icon: 'heart' | 'clock' | 'terminal' | 'compass' | 'wrench' | 'trending' | 'message';
  title: string;
  description: string;
}

export interface MentoringSocialLink {
  name: string;
  url: string;
  primary?: boolean;
  path: string;
}

export interface MentoringData {
  pageTitle: string;
  pageDescription: string;
  contactSectionId: string;
  hero: {
    statusBadge: string;
    metaBadge: string;
    title: string;
    leadPrefix: string;
    leadStrong: string;
    leadSuffix: string;
    highlights: MentoringHighlight[];
    primaryCta: string;
    viewCv: string;
    readBlog: string;
  };
  how: {
    heading: string;
    intro: string;
    items: MentoringCardItem[];
  };
  topics: {
    heading: string;
    intro: string;
    items: MentoringCardItem[];
  };
  requirements: {
    heading: string;
    intro: string;
    items: string[];
  };
  contact: {
    heading: string;
    intro: string;
    links: MentoringSocialLink[];
    firstDmTip: {
      label: string;
      text: string;
    };
  };
}

const SOCIAL_LINKS: MentoringSocialLink[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/marcosdlcs/',
    primary: true,
    path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2zM4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  },
  {
    name: 'Telegram',
    url: 'https://t.me/marcosDLCS',
    path: 'm22 2-7 20-4-9-9-4Z M22 2 11 13',
  },
  {
    name: 'Bluesky',
    url: 'https://bsky.app/profile/marcosdlcs.bsky.social',
    path: 'M6.33 4.28C8.82 6.15 11.49 9.95 12 11.5C12.51 9.95 15.18 6.15 17.67 4.28C19.63 2.81 21 3.39 21 5.65C21 6.37 20.66 10.68 20.43 11.47C19.67 14.08 17.01 14.74 14.59 14.34C18.81 15.05 19.89 17.44 17.56 19.5C13.5 22.8 12.2 18.4 12 17.2C11.8 18.4 10.5 22.8 6.44 19.5C4.11 17.44 5.19 15.05 9.41 14.34C6.99 14.74 4.33 14.08 3.57 11.47C3.34 10.68 3 6.37 3 5.65C3 3.39 4.37 2.81 6.33 4.28Z',
  },
];

const mentoringByLocale: Record<Locale, MentoringData> = {
  es: {
    pageTitle: 'Mentoría',
    pageDescription:
      'Mentoría IT gratuita y desinteresada para quienes quieren adentrarse en el sector tecnológico o resolver dudas sobre su carrera en desarrollo de software.',
    contactSectionId: 'contacto',
    hero: {
      statusBadge: '100% Gratuita · Pro bono',
      metaBadge: 'ES / EN · 18+',
      title: 'Mentoría IT',
      leadPrefix: 'Uno de los propósitos que tengo en mente desde hace tiempo es reservar parte de mi tiempo personal para ',
      leadStrong: 'prestar mi ayuda a cualquier persona que se quiera adentrar en el mundo IT',
      leadSuffix: ' o que tenga dudas sobre cómo avanzar en el mismo.',
      highlights: [
        {
          value: '0 €',
          label: 'Siempre gratuita',
          detail: 'Sin ánimo de lucro ni compromisos ocultos.',
        },
        {
          value: 'ES / EN',
          label: 'Bilingüe',
          detail: 'Podemos hablar en castellano o en inglés.',
        },
        {
          value: 'Flexible',
          label: 'Sin formato rígido',
          detail: 'Pruebas, ensayos y charlas según disponibilidad.',
        },
        {
          value: '18+',
          label: 'Mayoría de edad',
          detail: 'Abierto a perfiles que empiezan o buscan dar un paso más.',
        },
      ],
      primaryCta: 'Cómo contactar →',
      viewCv: 'Ver mi CV →',
      readBlog: 'Leer el blog →',
    },
    how: {
      heading: '¿Cómo funciona?',
      intro:
        'Aún no tengo decidida una fórmula fija, así que iré haciendo pruebas y ensayos poco a poco. Lo que sí puedo asegurar desde el primer día es:',
      items: [
        {
          icon: 'heart',
          title: 'Siempre gratuita y desinteresada',
          description:
            'Si lo hago será siempre de manera gratuita y pro bono, simplemente por devolver parte de lo que he aprendido en el sector.',
        },
        {
          icon: 'clock',
          title: 'Según disponibilidad real',
          description:
            'No aseguro disponibilidad fija ni compromiso continuo; el único límite será mi tiempo libre y que pueda aceptar en ese momento.',
        },
        {
          icon: 'terminal',
          title: 'Desde mi experiencia real',
          description:
            'Soy desarrollador de software, no economista ni psicólogo. Me limitaré a darte opiniones honestas y consejos basados en mi trayectoria.',
        },
      ],
    },
    topics: {
      heading: 'Temas que podemos tratar',
      intro: 'Algunas conversaciones habituales en las que creo que puedo aportar valor:',
      items: [
        {
          icon: 'compass',
          title: 'Redes de empleo y búsqueda',
          description:
            'Cómo moverte por bolsas de trabajo, preparar tu perfil y detectar oportunidades reales cuando estás empezando o cambiando.',
        },
        {
          icon: 'wrench',
          title: 'Anécdotas y aprendizajes IT',
          description:
            'Cómo funciona el día a día en equipos de ingeniería, errores comunes y lecciones aprendidas trabajando en producción.',
        },
        {
          icon: 'trending',
          title: 'Desarrollo personal y carrera',
          description:
            'Ideas para trazar un plan de aprendizaje sostenible, orientar tus próximos pasos técnicos o salir de un bloqueo.',
        },
        {
          icon: 'message',
          title: 'Cualquier duda del sector',
          description:
            'Entrevistas técnicas, cultura de equipo, transición profesional o cualquier otro tema relacionado con trabajar en tecnología.',
        },
      ],
    },
    requirements: {
      heading: 'Requisitos mínimos',
      intro: 'Si te interesa charlar, solo te pediré cumplir dos condiciones básicas:',
      items: [
        'Comunicarte en castellano o en inglés (son los dos únicos idiomas que manejo).',
        'Ser mayor de edad (18+, por motivos obvios).',
      ],
    },
    contact: {
      heading: '¿Hablamos?',
      intro:
        'En el futuro me gustaría poder agendar sesiones de una manera más adecuada pero, por ahora, si te interesa, escríbeme por DM en cualquiera de estas redes públicas:',
      links: SOCIAL_LINKS,
      firstDmTip: {
        label: 'Consejo para el primer mensaje',
        text: 'Cuéntame brevemente en qué punto estás, qué tema te gustaría tratar y si prefieres hablar en español o en inglés para ir directo al grano.',
      },
    },
  },
  en: {
    pageTitle: 'Mentoring',
    pageDescription:
      'Free, pro bono IT mentoring for people breaking into tech or navigating their next step in software engineering.',
    contactSectionId: 'contact',
    hero: {
      statusBadge: '100% Free · Pro bono',
      metaBadge: 'ES / EN · 18+',
      title: 'IT Mentoring',
      leadPrefix: "I've wanted for a long time to dedicate part of my free time to ",
      leadStrong: 'helping people break into tech',
      leadSuffix: ' or figure out their next step in the industry.',
      highlights: [
        {
          value: '0 €',
          label: 'Always free',
          detail: 'Completely pro bono with no strings attached.',
        },
        {
          value: 'ES / EN',
          label: 'Bilingual',
          detail: 'We can talk in either Spanish or English.',
        },
        {
          value: 'Flexible',
          label: 'Informal & iterative',
          detail: 'No rigid format—keeping it practical as I go.',
        },
        {
          value: '18+',
          label: 'Legal age',
          detail: 'Open to newcomers and engineers planning their next move.',
        },
      ],
      primaryCta: 'How to reach out →',
      viewCv: 'View my CV →',
      readBlog: 'Read the blog →',
    },
    how: {
      heading: 'How it works',
      intro:
        "I don't have a rigid format yet—I'm keeping it flexible and iterating as I go. A few clear ground rules from day one:",
      items: [
        {
          icon: 'heart',
          title: 'Always free and pro bono',
          description:
            'It is—and will always be—completely free and pro bono, simply as a way to give back to the tech community.',
        },
        {
          icon: 'clock',
          title: 'Bandwidth-based availability',
          description:
            "I can't guarantee fixed availability or ongoing commitment; it simply depends on my free time and current bandwidth.",
        },
        {
          icon: 'terminal',
          title: 'Software engineering lens',
          description:
            "I'm a software developer, not an economist, therapist, or career coach. I'll share honest opinions and practical advice from my own path.",
        },
      ],
    },
    topics: {
      heading: 'Topics we can cover',
      intro: 'A few areas where I can usually share useful perspective:',
      items: [
        {
          icon: 'compass',
          title: 'Job boards & networking',
          description:
            'Navigating job boards, sharpening how you present your profile, and spotting solid opportunities when starting out or switching roles.',
        },
        {
          icon: 'wrench',
          title: 'Real IT stories & lessons',
          description:
            'How engineering teams actually work day to day, common pitfalls, and practical lessons from shipping software.',
        },
        {
          icon: 'trending',
          title: 'Personal growth & career planning',
          description:
            'Structuring a sustainable learning plan, choosing your next technical focus, or getting unstuck in your career.',
        },
        {
          icon: 'message',
          title: 'Anything else in tech',
          description:
            'Technical interviews, team dynamics, career transitions, or any other question on your mind about working in tech.',
        },
      ],
    },
    requirements: {
      heading: 'Basic requirements',
      intro: 'If you are interested in chatting, I only ask for two simple things:',
      items: [
        'We can talk in Spanish or English (the two languages I speak).',
        'You are of legal age (18+, for obvious reasons).',
      ],
    },
    contact: {
      heading: 'Get in touch',
      intro:
        "Down the road I'd like to set up a cleaner booking flow, but for now just send me a DM on any of these public profiles:",
      links: SOCIAL_LINKS,
      firstDmTip: {
        label: 'Tip for your first DM',
        text: 'Share a quick note about where you are right now, what topic you would like to discuss, and whether you prefer Spanish or English so we can dive right in.',
      },
    },
  },
};

export function getMentoringData(locale: Locale): MentoringData {
  return mentoringByLocale[locale];
}

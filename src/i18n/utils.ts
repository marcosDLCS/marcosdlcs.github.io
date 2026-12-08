import { DEFAULT_LOCALE, type Locale } from './config';

export function getLocaleFromPath(pathname: string): Locale {
  if (pathname === '/en' || pathname.startsWith('/en/')) {
    return 'en';
  }
  return DEFAULT_LOCALE;
}

export function stripLocalePrefix(pathname: string): string {
  let path = pathname || '/';
  if (path === '/en' || path === '/en/') {
    return '/';
  }
  if (path.startsWith('/en/')) {
    path = path.slice(3);
  }
  return path.startsWith('/') ? path : `/${path}`;
}

export function localizePath(path: string, locale: Locale): string {
  if (
    path.startsWith('http://') ||
    path.startsWith('https://') ||
    path.startsWith('mailto:') ||
    path.startsWith('#') ||
    path.startsWith('/og/') ||
    path === '/index.xml'
  ) {
    return path;
  }

  const canonical = stripLocalePrefix(path);
  if (locale === 'es') {
    return canonical;
  }
  return canonical === '/' ? '/en/' : `/en${canonical}`;
}

export function getAlternateUrls(
  pathname: string,
  siteUrl: URL,
): { es: string; en: string; xDefault: string } {
  const canonical = stripLocalePrefix(pathname);
  const esUrl = new URL(localizePath(canonical, 'es'), siteUrl).toString();
  const enUrl = new URL(localizePath(canonical, 'en'), siteUrl).toString();
  return {
    es: esUrl,
    en: enUrl,
    xDefault: esUrl,
  };
}

export function formatDate(date: Date, locale: Locale): string {
  return new Intl.DateTimeFormat(locale === 'es' ? 'es-ES' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(date);
}

export function formatBookAuthor(author: string, locale: Locale): string {
  if (locale === 'es') {
    return author;
  }
  if (author === 'Varios autores') {
    return 'Various authors';
  }
  return author.replace(/ y más$/, ' et al.').replace(/ y /g, ' & ');
}

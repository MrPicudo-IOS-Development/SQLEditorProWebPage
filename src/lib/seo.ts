import { site } from '../config';

export interface Crumb {
  name: string;
  href: string;
}

/** Datos estructurados BreadcrumbList (schema.org) a partir de las migas de pan. */
export function breadcrumbJsonLd(items: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: new URL(item.href, site.url).href,
    })),
  };
}

/** Quita etiquetas HTML para usar un texto en datos estructurados. */
export function stripHtml(html: string): string {
  return html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
}

/** Fecha legible según el idioma, p. ej. "16 de octubre de 2026" / "October 16, 2026". */
export function formatDate(date: Date, lang: 'es' | 'en'): string {
  return date.toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}

/**
 * Idiomas, rutas equivalentes entre idiomas y textos compartidos (navegación, pie, botones).
 */

export const languages = { es: 'Español', en: 'English' } as const;
export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'es';

/** Cada página con su URL en cada idioma. Se usa para el selector de idioma y hreflang. */
export const routes = {
  home: { es: '/', en: '/en/' },
  faq: { es: '/faq/', en: '/en/faq/' },
  changelog: { es: '/novedades/', en: '/en/changelog/' },
  privacy: { es: '/privacidad/', en: '/en/privacy/' },
  terms: { es: '/terminos/', en: '/en/terms/' },
} as const;
export type RouteKey = keyof typeof routes;

export const ui = {
  es: {
    'meta.locale': 'es_MX',
    'nav.features': 'Características',
    'nav.faq': 'FAQ',
    'nav.changelog': 'Novedades',
    'nav.download': 'Descargar',
    'nav.langLabel': 'Idioma',
    'nav.home': 'Inicio',
    'appstore.small': 'Descarga en',
    'appstore.listedAs': 'En la App Store aparece como',
    'footer.tagline': 'Editor SQL para iPhone. Aprende y practica SQL escribiendo consultas reales, sin fricción.',
    'footer.product': 'Producto',
    'footer.support': 'Soporte',
    'footer.legal': 'Legal',
    'footer.contact': 'Contacto',
    'footer.privacy': 'Privacidad',
    'footer.terms': 'Términos',
    'footer.cookies': 'Preferencias de analítica',
    'footer.madeIn': 'Hecho en México 🇲🇽',
    'footer.socialSoon': 'Próximamente',
    'cookie.text': 'Usamos Google Analytics (cookies) para saber cuántas personas visitan el sitio y qué páginas leen. No lo usamos para publicidad.',
    'cookie.more': 'Más información',
    'cookie.accept': 'Entendido',
    'cookie.deny': 'No permitir',
    'legal.updated': 'Última actualización',
    'notFound.title': 'Página no encontrada',
  },
  en: {
    'meta.locale': 'en_US',
    'nav.features': 'Features',
    'nav.faq': 'FAQ',
    'nav.changelog': "What's new",
    'nav.download': 'Download',
    'nav.langLabel': 'Language',
    'nav.home': 'Home',
    'appstore.small': 'Download on the',
    'appstore.listedAs': 'On the App Store it is listed as',
    'footer.tagline': 'SQL editor for iPhone. Learn and practice SQL by writing real queries, without friction.',
    'footer.product': 'Product',
    'footer.support': 'Support',
    'footer.legal': 'Legal',
    'footer.contact': 'Contact',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.cookies': 'Analytics preferences',
    'footer.madeIn': 'Made in Mexico 🇲🇽',
    'footer.socialSoon': 'Coming soon',
    'cookie.text': 'We use Google Analytics (cookies) to understand how many people visit the site and which pages they read. We never use it for advertising.',
    'cookie.more': 'Learn more',
    'cookie.accept': 'Got it',
    'cookie.deny': "Don't allow",
    'legal.updated': 'Last updated',
    'notFound.title': 'Page not found',
  },
} as const;

export type UIKey = keyof (typeof ui)['es'];

export function useTranslations(lang: Lang) {
  return (key: UIKey): string => ui[lang][key] ?? ui[defaultLang][key];
}

export function otherLang(lang: Lang): Lang {
  return lang === 'es' ? 'en' : 'es';
}

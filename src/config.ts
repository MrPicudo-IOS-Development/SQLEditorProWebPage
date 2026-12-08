/**
 * Datos centrales del sitio y de la app.
 * Cambia aquí el nombre, la versión o los enlaces y se actualiza en todo el sitio.
 */

export const site = {
  brand: 'SQL Editor Pro',
  domain: 'sqleditorpro.com',
  url: 'https://sqleditorpro.com',
  author: 'José Miguel Torres Chávez Nava',
  contactEmail: 'jose.miguel.torres@icloud.com',
  ogImage: '/og/og-default.png',
  /** Redes sociales. Deja la URL vacía para mostrar el ícono sin enlace. */
  social: {
    tiktok: '', // TODO: agregar URL del perfil de TikTok
  },
  /**
   * ID de medición de Google Analytics 4 (formato G-XXXXXXXXXX).
   * Mientras esté vacío no se carga Analytics ni se muestra el aviso de cookies.
   */
  gaMeasurementId: '',
} as const;

export const app = {
  /** Nombre con el que aparece en la App Store, por idioma. */
  storeName: {
    es: 'SQLite: Práctica de SQL',
    en: 'SQLite: SQL Practice',
  },
  version: '1.5',
  appStoreId: '6762306878',
  minimumIOS: '17.0',
  /**
   * Token de proveedor de App Store Connect (App Analytics → Campañas).
   * Con él, Apple atribuye las descargas a cada enlace del sitio.
   */
  providerToken: '', // TODO: pegar el "pt" de App Store Connect
} as const;

/**
 * Enlace a la App Store sin país fijo (Apple redirige a la tienda de cada usuario).
 * `campaign` identifica de qué parte del sitio vino la descarga.
 */
export function appStoreUrl(campaign: string): string {
  const url = new URL(`https://apps.apple.com/app/id${app.appStoreId}`);
  if (app.providerToken) {
    url.searchParams.set('pt', app.providerToken);
    url.searchParams.set('ct', campaign);
    url.searchParams.set('mt', '8');
  }
  return url.toString();
}

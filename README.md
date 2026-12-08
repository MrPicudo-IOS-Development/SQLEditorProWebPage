# SQL Editor Pro — sitio web

Sitio de [sqleditorpro.com](https://sqleditorpro.com): landing de la app **SQL Editor Pro**
(en la App Store: «SQLite: Práctica de SQL»), FAQ, novedades y páginas legales, en español e inglés.

Hecho con [Astro](https://astro.build) (HTML estático, sin JavaScript innecesario) y publicado en GitHub Pages.

## Trabajar en local

Requisitos: Node.js 22.12 o superior (`brew install node`).

```sh
npm install        # instalar dependencias (solo la primera vez)
npm run dev        # servidor local con recarga en http://localhost:4321
npm run build      # revisar tipos y generar el sitio en dist/
npm run preview    # ver el resultado de dist/ tal como se publicará
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Nombre de la app, versión, enlace de la App Store, correo, TikTok, Google Analytics | `src/config.ts` |
| Textos de la landing (ES/EN) | `src/i18n/home.ts` |
| Textos de navegación, pie de página y botones | `src/i18n/ui.ts` |
| Preguntas frecuentes | `src/data/faq.ts` |
| Novedades de cada versión | `src/content/novedades/<es|en>/<versión>.md` |
| Política de privacidad y términos | `src/content/legal/<es|en>/*.md` |
| Capturas de pantalla | `src/assets/screenshots/` (se optimizan solas al compilar) |
| Estilos globales | `src/styles/global.css` |
| `robots.txt`, `llms.txt`, favicon, imagen para redes, `CNAME` | `public/` |

Para agregar una versión nueva en Novedades, crea `src/content/novedades/es/1-6.md` (y su par en `en/`):

```md
---
version: '1.6'
date: 2026-12-20
---

- Lo nuevo de esta versión.
```

## Publicación

Cada push a `main` ejecuta `.github/workflows/deploy.yml`, que compila el sitio y lo publica en GitHub Pages.
En GitHub, **Settings → Pages → Source** debe estar en **GitHub Actions**.

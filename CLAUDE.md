# SQL Editor Pro — sitio web (sqleditorpro.com)

Documento maestro del proyecto: objetivos, plan de trabajo, estado y registro de cambios por commit.
Claude Code lo carga automáticamente al iniciar cada sesión en esta carpeta.

> El repositorio puede ser público. No escribir aquí datos personales sensibles (domicilio, tokens, contraseñas).

## Cómo trabajamos (instrucciones para Claude)

1. **Al iniciar cada sesión**, ejecutar `git log --oneline -10` y `git status`, y compararlos con el [Registro de commits](#registro-de-commits). Si hay commits que no aparecen en el registro, revisar su diff y avisar al usuario antes de seguir.
2. **Commits**: el usuario hace los commits y los push. Claude solo propone el título y la descripción (en español, resumidos). Cuando el usuario confirma el commit, Claude agrega la entrada al registro con su ID y actualiza el estado de las fases y de los pendientes.
3. **`main` publica en vivo**: cada push a `main` despliega el sitio en ~2 minutos. Se trabaja en una rama con su propio remoto (`git push -u origin <rama>`), y solo se publica fusionando a `main` con un Pull Request en GitHub, con aprobación del usuario.
4. **Explicar paso a paso**: el usuario es desarrollador iOS (Xcode/SwiftUI) y es nuevo en desarrollo web. Cualquier acción que deba hacer él (Terminal, GitHub, Namecheap, Google) se explica con pasos numerados y, cuando ayude, con analogías de Xcode.
5. Comunicación en español. Verificar el resultado (build, sitio en vivo) antes de dar algo por terminado.

## Objetivos

- Landing principal con la información de la app y sus enlaces de descarga.
- Blog «Aprende SQL»: decenas de artículos paso a paso, cada uno en su propia página, organizados en una ruta de aprendizaje.
- Posicionar el sitio en Google para búsquedas de SQL (cursos, tutoriales, ejercicios) y lograr que las IAs lo recomienden (ChatGPT, Perplexity, Claude, Gemini).
- Llegar a miles de personas y convertirlas en descargas de la app.
- Páginas legales propias: política de privacidad y términos y condiciones.
- Registro de nombre y correo (última fase) para promocionar la app por correo.

## La app

| Dato | Valor |
| --- | --- |
| Marca en el sitio | **SQL Editor Pro** |
| Nombre en App Store | «SQLite: Práctica de SQL» (MX) / «SQLite: SQL Practice» (US) |
| App Store ID | 6762306878 |
| Versiones | 1.0 lanzada el 21-abr-2026 · 1.5 actual (16-oct-2026) |
| Requisitos e idiomas | iPhone con iOS 17 o posterior · español e inglés |
| Monetización | Descarga gratis + una compra única que desbloquea todo para siempre (sin suscripciones) |
| Datos | Solo Firebase Analytics (sin anuncios ni IDFA). Respaldo opcional en iCloud del progreso básico y las tablas |
| Funciones clave | Editor SQLite real, más de 200 ejercicios, datasets temáticos, tablas propias, exportación a CSV/PDF, 5 temas, 100% sin conexión |

## Infraestructura

- **Hosting**: GitHub Pages, repositorio `MrPicudo-IOS-Development/SQLEditorProWebPage`.
- **Despliegue**: `.github/workflows/deploy.yml` (withastro/action) compila y publica en cada push a `main`. Requiere Settings → Pages → Source = **GitHub Actions**.
- **Dominio**: `sqleditorpro.com`, con DNS en Namecheap: 4 registros A hacia GitHub Pages (185.199.108–111.153) y `www` como CNAME de `mrpicudo-ios-development.github.io`. Con el despliegue por Actions, el dominio se configura en **Settings → Pages → Custom domain** (ya configurado, con «Enforce HTTPS» activo). `public/CNAME` se conserva solo como referencia; GitHub no lo lee.
- **Caché del CDN**: GitHub Pages guarda copias de las páginas, incluidos los errores 404, por ~10 minutos o más. Después de un problema, una página puede seguir fallando un rato aunque ya esté arreglada. Para comprobarlo, se pide una URL que nadie haya visitado o se revisa el encabezado `x-cache`.
- **Stack**: Astro 7.4 (salida estática), TypeScript, sin frameworks de interfaz. Node 22.12 o posterior (en local, instalado con Homebrew).
- **Comandos**: `npm run dev` (sitio local en http://localhost:4321), `npm run build` (revisa tipos y genera `dist/`), `npm run preview`.
- **Dónde se edita cada cosa**: tabla en `README.md`.

## Decisiones tomadas (diciembre 2026)

| Tema | Decisión |
| --- | --- |
| Arquitectura | Astro 7 + GitHub Pages (estático) |
| Idiomas | Landing, FAQ, novedades y legales en ES y EN. Blog solo en español al inicio |
| Diseño | Se mantiene el estilo oscuro «verde terminal» (Fraunces, Inter y JetBrains Mono) |
| FAQ y Novedades | Páginas propias (`/faq/` y `/novedades/`) |
| Analítica del sitio | Google Analytics 4 (mismo ecosistema que Firebase), sin Google Signals ni anuncios, con aviso de cookies y opción «No permitir» |
| Países objetivo | México, LATAM y Estados Unidos |
| Responsable legal | José Miguel Torres Chávez Nava, persona física (sin RFC empresarial) |
| Contacto | Correo personal de iCloud por ahora |
| Domicilio | Pendiente. Se resuelve antes de la fase 4 (recomendación: oficina virtual) |
| EULA de la app | Se mantiene el EULA estándar de Apple |
| Licencias | Textos con todos los derechos reservados. Ejemplos de código bajo licencia MIT |
| Ley aplicable | Leyes de México, sin especificar tribunales por ahora |
| Bots de IA | Se permiten todos en `robots.txt`, tanto los de búsqueda como los de entrenamiento |
| Artículos | Los escribe el usuario con ayuda de Claude, 2–3 por semana. Temario relacionado con la app. Firmados con su nombre, sin foto por ahora |
| Redes | Solo TikTok (URL pendiente). Quizá YouTube más adelante |

## Plan de trabajo

### Fase 1 — Base ✅ (commit `1016ce3`)

- [x] Migración a Astro 7 con despliegue por GitHub Actions
- [x] Landing pulida y bilingüe; marca y versión centralizadas en `src/config.ts`
- [x] FAQ, Novedades, Privacidad, Términos y 404 en ES y EN
- [x] SEO técnico: sitemap, robots, `llms.txt`, hreflang, canonical, Open Graph, datos estructurados y Smart App Banner
- [x] Capturas en AVIF/WebP, fuentes autoalojadas y favicon con el ícono de la app
- [x] Google Analytics 4 con aviso de cookies (inactivo hasta poner el ID)
- [x] Dominio reconfigurado para el despliegue nuevo (2026-12-08). Falta confirmar que se limpió el caché → pendiente #1
- [ ] Google Search Console y Bing Webmaster Tools
- [ ] Datos del usuario: ID de GA4, token `pt`, notas de las versiones 1.1–1.4 y URL de TikTok

### Fase 2 — Blog «Aprende SQL» ⏳ siguiente

- **Organización**: una ruta de aprendizaje, no un blog cronológico. Fundamentos → Consultas básicas → Filtrar y ordenar → Agregación (GROUP BY/HAVING) → JOINs → Subconsultas y CTEs → Funciones de ventana → Modificar datos → Diseño de tablas → Índices y rendimiento → Ejercicios y entrevistas.
- **URLs**:
  - `/aprende-sql/`: índice por niveles.
  - `/aprende-sql/<slug>/`: artículos, con URLs planas.
  - `/aprende-sql/temas/<tema>/`: páginas pilar.
- **Formato**: artículos en Markdown/MDX dentro de una colección de contenido, con una categoría por artículo y sin etiquetas.
- **Plantilla de artículo**:
  1. Respuesta directa en 2–3 líneas.
  2. Sintaxis.
  3. Paso a paso con un dataset.
  4. Tabla de resultados.
  5. Errores comunes.
  6. Ejercicio con invitación a la app.
  7. Preguntas frecuentes.
  8. Enlace al siguiente artículo.

  Autor, fecha de publicación y fecha de actualización visibles.
- **SEO**: datos estructurados `TechArticle` y `BreadcrumbList`, imagen Open Graph por artículo, RSS, enlaces internos, buscador estático (Pagefind), tabla de contenido y migas de pan.
- **Página de autor** `/sobre-mi/`: nombre real, sin foto por ahora.
- **Landing**: nueva sección «Aprende SQL» con la ruta de aprendizaje y los últimos artículos.
- **Meta**: 15–20 artículos (el nivel básico completo) antes de anunciar el blog; después, 2–3 por semana.
- **Calidad antes que cantidad**: el usuario revisa cada artículo y aporta ejemplos propios, porque Google penaliza el contenido masivo de poco valor.

### Fase 3 — Práctica interactiva

- Página `/practica/` con un editor SQL en el navegador (SQLite en WebAssembly con sql.js) y datasets.
- Editor incrustado en los artículos, con la consulta del ejemplo lista para ejecutar.
- Integrar como componentes interactivos los artefactos de aprendizaje que el usuario creó con Claude (HTML/JS). El usuario pasará los enlaces conforme se usen en los artículos. Antes, revisar si dependen del almacenamiento de artefactos o de la API de Claude, porque eso no funciona fuera de claude.ai.
- Cada herramienta invita a descargar la app: la web sirve para practicar rápido; la app, para lecciones completas, progreso y PDF.

### Fase 4 — Registro y correos (última)

- **Formulario**: nombre y correo, en la landing y al final de cada artículo.
- **Objetivo**: promocionar la app por correo cada ~100 registros nuevos.
- **Requisitos del formulario**: casilla de consentimiento sin marcar, doble confirmación del correo, baja con un clic y edad mínima de 16 años.
- **Antes de activarlo**:
  - Publicar un domicilio postal (lo exigen el art. 15 de la LFPDPPP y la ley CAN-SPAM).
  - Elegir el servicio de newsletter.
  - Actualizar la política de privacidad.
- **Medición**: evento `sign_up` y propiedad de usuario `registrado` en GA4; enlaces de los correos con `utm_source=newsletter`.

### Crecimiento continuo

- 2–3 artículos por semana, actualización de artículos viejos y revisión de Search Console.
- Menciones fuera del sitio (TikTok, YouTube, Reddit, foros), que dan autoridad y visibilidad en las IAs.

## Pendientes

| # | Pendiente | Quién |
| --- | --- | --- |
| 1 | Al iniciar la siguiente sesión, verificar que `/`, `/en/` y `/privacy.html` respondan 200. Tras la caída del 2026-12-08 quedaron con un 404 guardado en el caché del CDN; el resto del sitio ya respondía bien | Claude |
| 2 | Crear la rama `fase-2-blog` con `git switch -c fase-2-blog` y `git push -u origin fase-2-blog`, y borrar la rama vieja `sqlwebpage_dic2026`, que sigue a `origin/main` y publica directo. Opcional: un ruleset que proteja `main` | Usuario |
| 3 | Crear un flujo de datos web en GA4 (Firebase), pasar el ID `G-…` y subir la retención de datos a 14 meses | Usuario → Claude lo pone en `src/config.ts` |
| 4 | Token de proveedor `pt` de App Store Connect (App Analytics → Campañas) | Usuario → Claude |
| 5 | Notas de las versiones 1.1 a 1.4 para Novedades | Usuario → Claude |
| 6 | URL del perfil de TikTok | Usuario → Claude |
| 7 | Revisar privacidad, términos y FAQ (idealmente con un abogado) | Usuario |
| 8 | Google Search Console y Bing Webmaster Tools: verificación por DNS en Namecheap y envío del sitemap | Juntos, después del #1 |
| 9 | (Opcional) Cambiar la URL de privacidad en App Store Connect a `https://sqleditorpro.com/privacidad/`. `/privacy.html` ya redirige | Usuario |
| 10 | Domicilio postal, antes de la fase 4 | Usuario |

## Registro de commits

### `1016ce3` — 2026-12-08 — Fase 1: migración a Astro, sitio bilingüe y páginas legales

Cambios respecto a `5d2dc95`:

- **Stack nuevo**:
  - `package.json` y `package-lock.json`.
  - `astro.config.mjs`, con sitemap y las fuentes Fraunces, Inter y JetBrains Mono vía Fontsource.
  - `tsconfig.json` y `.gitignore`.
- **Despliegue**: `.github/workflows/deploy.yml`.
- **Datos y contenido**:
  - `src/config.ts`: marca, versión 1.5, App Store, correo, TikTok y GA4.
  - `src/i18n/ui.ts`: rutas ES/EN y textos compartidos.
  - `src/i18n/home.ts`: textos de la landing.
  - `src/data/faq.ts`: 14 preguntas.
  - `src/content/legal/`: privacidad y términos en ES y EN.
  - `src/content/novedades/`: versiones 1.0 y 1.5.
  - `src/content.config.ts`.
- **Páginas** (`src/pages/`): `/`, `/en/`, `/faq/`, `/en/faq/`, `/novedades/`, `/en/changelog/`, `/privacidad/`, `/en/privacy/`, `/terminos/`, `/en/terms/` y `404`.
- **Componentes**:
  - Layout base con SEO, navegación con selector de idioma y pie de página.
  - Botón de App Store con campañas, migas de pan, Analytics y aviso de cookies.
  - Páginas reutilizables para landing, FAQ, novedades y legales.
- **`public/`**:
  - Favicons e ícono táctil (el ícono de la app) e imagen Open Graph.
  - `robots.txt` y `llms.txt`.
  - `privacy.html`, que redirige a `/en/privacy/`.
  - `CNAME`, movido desde la raíz.
- **Movido**: las capturas, de `assets/screenshots/` a `src/assets/screenshots/`. Ahora se optimizan al compilar.
- **Eliminado**: `index.html` y `privacy.html` de la raíz (reemplazados) y los archivos `.DS_Store`.
- **Textos**:
  - Se quitó «el primer editor SQL nativo».
  - Características reescritas con datos de la App Store.
  - «Spanish-first» pasó a bilingüe.
  - Textos alternativos de las capturas corregidos.
  - En redes solo queda TikTok.
- **Resultado del despliegue**: el push se hizo desde una rama que seguía a `origin/main`, así que se publicó de inmediato. El workflow terminó con éxito, pero GitHub desasoció el dominio personalizado y sqleditorpro.com respondió 404 «Site not found» durante ~15 minutos. Se resolvió configurando el dominio en Settings → Pages (Source = GitHub Actions, DNS correcto, HTTPS activo). Quedó pendiente que caducara el 404 en caché de tres URLs (pendiente #1).

### Historial previo

- `5d2dc95` 2026-12-07 — Actualización del README.
- `9b1ba52` 2026-05-15 — URL de la App Store y capturas en la landing.
- `4617c34` 2026-05-15 — Nueva landing (un solo HTML) y `privacy.html`.
- `47609ed` 2026-05-15 — `CNAME` con `sqleditorpro.com`.
- `ee4e173` 2026-04-15 — Política de privacidad como página inicial.
- `858e14f` 2026-04-15 — Commit inicial.

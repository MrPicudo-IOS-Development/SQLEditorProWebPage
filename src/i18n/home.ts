/**
 * Textos de la landing (página principal) en español e inglés.
 * Las palabras entre <em></em> se muestran en verde e itálica.
 */

export const home = {
  es: {
    title: 'SQL Editor Pro — Aprende y practica SQL en tu iPhone',
    description:
      'Aprende SQL desde cero escribiendo consultas reales en un editor SQLite para iPhone. Más de 200 ejercicios, datasets temáticos, 100% sin conexión y en español.',
    heroTag: 'Disponible en App Store',
    heroTitle: 'SQL en tu iPhone. <em>Sin excusas.</em>',
    heroSub:
      'Un editor SQLite real con ejercicios guiados, datasets que sí querrás consultar y exportación a PDF. En español, sin servidores ni configuraciones.',
    seeFeatures: 'Ver características →',
    mock: {
      header: 'EDITOR',
      title: 'Top canciones 2024',
      comment: '-- Top 5 artistas',
      table: 'canciones',
      colArtist: 'artista',
      colYear: 'año',
      result: 'Resultado',
      rows: '✓ 5 filas',
    },
    featuresLabel: 'Características',
    featuresTitle: 'Todo lo que necesitas para <em>aprender y practicar</em> SQL.',
    features: [
      {
        icon: 'terminal',
        title: 'Escribe SQL real',
        text: 'Un editor SQLite de verdad: tecleas cada consulta, la ejecutas y ves el resultado. Nada de preguntas de opción múltiple.',
      },
      {
        icon: 'bolt',
        title: 'Desde el primer minuto',
        text: 'Sin instalar programas ni configurar servidores. Tu primera consulta, adaptada a tu nivel, desde que abres la app.',
      },
      {
        icon: 'database',
        title: 'Datos que sí querrás consultar',
        text: 'Olvídate de las tablas de “empleados”. Practica con datasets de Fórmula 1, mitología, inventos, parques nacionales y más.',
      },
      {
        icon: 'path',
        title: 'De principiante a avanzado',
        text: 'Más de 200 ejercicios: de SELECT sencillos a JOINs, subconsultas y funciones de agregación. Ideal para entrevistas y cursos.',
      },
      {
        icon: 'table',
        title: 'Tu propio campo de práctica',
        text: 'Crea tus tablas con los datos que quieras y exporta tablas y ejercicios a CSV o PDF con diseño profesional.',
      },
      {
        icon: 'offline',
        title: '100% sin conexión',
        text: 'Todo corre en tu iPhone: practica en el metro o en clase, sin internet. Respaldo opcional de tu progreso en iCloud.',
      },
    ],
    highlights: ['Un solo pago, para siempre', 'Sin suscripciones', '5 temas visuales', 'Español e inglés'],
    shotsLabel: 'La app',
    shotsTitle: 'Mira cómo se siente <em>escribir SQL</em> en iPhone.',
    shotsAlt: [
      'Editor SQL de SQL Editor Pro con una consulta SELECT y su tabla de resultados',
      'Lista de ejercicios de SQL con datasets temáticos: Fórmula 1, mitología, inventos y parques nacionales',
      'Temas visuales del editor: Neon Night, Midnight, Violet Core y Volt Red',
    ],
    audienceLabel: 'Para quién',
    audienceTitle: 'Hecha para los que <em>aprenden</em> y los que <em>ya saben</em>.',
    audience: [
      {
        tag: 'Estudiante',
        title: 'Si estás empezando',
        text: 'Universidad, bootcamp o autodidacta. Practica SQL sin montar un servidor: ejercicios guiados, datos reales y resultados al instante.',
      },
      {
        tag: 'Profesional',
        title: 'Si ya sabes',
        text: 'Prepara entrevistas técnicas, prueba consultas sobre la marcha o repasa sintaxis desde el celular. Crea tus propias tablas y exporta a PDF.',
      },
    ],
    ctaTitle: 'Empieza a <em>escribir SQL</em> hoy.',
    ctaText: 'Descárgala gratis en la App Store. Un solo pago desbloquea todo, para siempre. Sin suscripciones ni registro.',
  },
  en: {
    title: 'SQL Editor Pro — Learn and practice SQL on your iPhone',
    description:
      'Learn SQL from scratch by writing real queries in a SQLite editor for iPhone. 200+ exercises, themed datasets, and 100% offline.',
    heroTag: 'Now on the App Store',
    heroTitle: 'SQL on your iPhone. <em>No excuses.</em>',
    heroSub:
      'A real SQLite editor with guided exercises, datasets you’ll actually want to query, and PDF export. No servers, no setup, no friction.',
    seeFeatures: 'See features →',
    mock: {
      header: 'EDITOR',
      title: 'Top songs 2024',
      comment: '-- Top 5 artists',
      table: 'songs',
      colArtist: 'artist',
      colYear: 'year',
      result: 'Result',
      rows: '✓ 5 rows',
    },
    featuresLabel: 'Features',
    featuresTitle: 'Everything you need to <em>learn and practice</em> SQL.',
    features: [
      {
        icon: 'terminal',
        title: 'Write real SQL',
        text: 'A genuine SQLite editor: type every query, run it, and see the results. No multiple-choice guessing.',
      },
      {
        icon: 'bolt',
        title: 'From minute one',
        text: 'No software to install, no servers to configure. Your first query, tailored to your level, as soon as you open the app.',
      },
      {
        icon: 'database',
        title: 'Data you’ll want to query',
        text: 'Forget the “employees” tables. Practice with datasets about Formula 1, mythology, inventions, national parks, and more.',
      },
      {
        icon: 'path',
        title: 'Beginner to advanced',
        text: '200+ exercises: from simple SELECTs to JOINs, subqueries, and aggregate functions. Great for interviews and courses.',
      },
      {
        icon: 'table',
        title: 'Your own playground',
        text: 'Create your own tables with any data you want, and export tables and exercises to CSV or professionally designed PDFs.',
      },
      {
        icon: 'offline',
        title: '100% offline',
        text: 'Everything runs on your iPhone: practice on the subway or in class, no internet needed. Optional iCloud backup of your progress.',
      },
    ],
    highlights: ['One-time purchase, forever', 'No subscriptions', '5 visual themes', 'English & Spanish'],
    shotsLabel: 'The app',
    shotsTitle: 'See what <em>writing SQL</em> on iPhone looks like.',
    shotsAlt: [
      'SQL Editor Pro editor with a SELECT query and its results table',
      'List of SQL exercises with themed datasets: Formula 1, mythology, inventions, and national parks',
      'Editor visual themes: Neon Night, Midnight, Violet Core, and Volt Red',
    ],
    audienceLabel: 'Who it’s for',
    audienceTitle: 'Built for those <em>learning</em> and those who <em>already know</em>.',
    audience: [
      {
        tag: 'Student',
        title: 'If you’re starting out',
        text: 'University, bootcamp, or self-taught. Practice SQL without spinning up a server: guided exercises, real data, instant results.',
      },
      {
        tag: 'Professional',
        title: 'If you already know',
        text: 'Prep for technical interviews, test queries on the go, or review syntax from your phone. Build your own tables and export to PDF.',
      },
    ],
    ctaTitle: 'Start <em>writing SQL</em> today.',
    ctaText: 'Download it free on the App Store. A one-time purchase unlocks everything, forever. No subscriptions, no signup.',
  },
} as const;

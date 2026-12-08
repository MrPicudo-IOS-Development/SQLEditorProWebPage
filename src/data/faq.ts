/**
 * Preguntas frecuentes en español e inglés.
 * `a` admite HTML sencillo (enlaces, <strong>). Para los datos estructurados se usa el texto sin etiquetas.
 */
import type { Lang } from '../i18n/ui';

export interface FaqItem {
  q: string;
  a: string;
}

export interface FaqGroup {
  title: string;
  items: FaqItem[];
}

export const faq: Record<Lang, FaqGroup[]> = {
  es: [
    {
      title: 'La app',
      items: [
        {
          q: '¿Qué es SQL Editor Pro?',
          a: 'Es una app para iPhone para aprender y practicar SQL escribiendo consultas reales en un editor SQLite. Incluye más de 200 ejercicios con datasets temáticos y te permite crear tus propias tablas. En la App Store aparece como «SQLite: Práctica de SQL».',
        },
        {
          q: '¿Necesito saber SQL para usarla?',
          a: 'No. Empiezas desde cero y haces tu primera consulta desde el primer minuto, adaptada a tu nivel. Después avanzas paso a paso hasta JOINs, subconsultas y funciones de agregación.',
        },
        {
          q: '¿Qué SQL aprendo: SQLite, MySQL, PostgreSQL?',
          a: 'La app usa SQLite. Lo esencial de SQL (SELECT, WHERE, JOIN, GROUP BY, subconsultas) es igual en MySQL, PostgreSQL o SQL Server, con pequeñas diferencias de sintaxis. Lo que aprendes te sirve para cualquier base de datos relacional.',
        },
        {
          q: '¿Me sirve para preparar una entrevista técnica?',
          a: 'Sí. Los ejercicios cubren lo que suelen preguntar en entrevistas de análisis de datos y desarrollo: filtros, agregaciones, JOINs y subconsultas. Además, puedes crear tus propias tablas para practicar casos específicos.',
        },
        {
          q: '¿Funciona sin internet?',
          a: 'Sí, 100%. Todo corre en tu iPhone, así que puedes practicar en el metro, en clase o donde sea, sin conexión.',
        },
        {
          q: '¿Puedo crear mis propias tablas y exportar mi trabajo?',
          a: 'Sí. Puedes crear tablas, llenarlas con los datos que quieras y exportar tablas y ejercicios a CSV o PDF con un diseño profesional.',
        },
        {
          q: '¿En qué dispositivos e idiomas está disponible?',
          a: 'En iPhone con iOS 17 o posterior. La app está en español y en inglés.',
        },
      ],
    },
    {
      title: 'Precio y compras',
      items: [
        {
          q: '¿Es gratis?',
          a: 'La descarga es gratuita. Con una <strong>compra única</strong> dentro de la app desbloqueas todas las funciones para siempre. No hay suscripciones.',
        },
        {
          q: '¿Cómo restauro mi compra en otro iPhone?',
          a: 'Inicia sesión con el mismo Apple ID y restaura tu compra desde la app. Apple la reconoce automáticamente.',
        },
        {
          q: '¿Cómo pido un reembolso?',
          a: 'Apple gestiona todos los pagos y reembolsos de la App Store. Puedes solicitar un reembolso en <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>.',
        },
      ],
    },
    {
      title: 'Tus datos',
      items: [
        {
          q: '¿Necesito crear una cuenta?',
          a: 'No. La app no te pide cuenta, nombre ni correo.',
        },
        {
          q: '¿Qué pasa con mi progreso si cambio de iPhone?',
          a: 'Puedes activar el respaldo en iCloud para guardar tu progreso básico y tus tablas en tu propia cuenta de iCloud, y recuperarlos en tu nuevo iPhone.',
        },
        {
          q: '¿Qué datos recopila la app?',
          a: 'Solo analítica anónima de uso (Firebase Analytics) para mejorar la app. No hay anuncios ni rastreo publicitario. Los detalles están en la <a href="/privacidad/">política de privacidad</a>.',
        },
      ],
    },
    {
      title: 'Soporte',
      items: [
        {
          q: '¿Cómo me pongo en contacto?',
          a: 'Escríbeme a <a href="mailto:jose.miguel.torres@icloud.com">jose.miguel.torres@icloud.com</a>. Leo todos los mensajes, y las sugerencias para nuevas funciones son bienvenidas.',
        },
      ],
    },
  ],
  en: [
    {
      title: 'The app',
      items: [
        {
          q: 'What is SQL Editor Pro?',
          a: 'It’s an iPhone app for learning and practicing SQL by writing real queries in a SQLite editor. It includes 200+ exercises with themed datasets and lets you create your own tables. On the App Store it is listed as "SQLite: SQL Practice".',
        },
        {
          q: 'Do I need to know SQL to use it?',
          a: 'No. You start from scratch and write your first query in your very first minute, tailored to your level. Then you progress step by step to JOINs, subqueries, and aggregate functions.',
        },
        {
          q: 'Which SQL do I learn: SQLite, MySQL, PostgreSQL?',
          a: 'The app uses SQLite. The core of SQL (SELECT, WHERE, JOIN, GROUP BY, subqueries) is the same in MySQL, PostgreSQL, or SQL Server, with small syntax differences. What you learn applies to any relational database.',
        },
        {
          q: 'Will it help me prepare for a technical interview?',
          a: 'Yes. The exercises cover what data analysis and developer interviews usually ask: filters, aggregations, JOINs, and subqueries. You can also create your own tables to practice specific cases.',
        },
        {
          q: 'Does it work offline?',
          a: 'Yes, 100%. Everything runs on your iPhone, so you can practice on the subway, in class, or anywhere, with no connection.',
        },
        {
          q: 'Can I create my own tables and export my work?',
          a: 'Yes. You can create tables, fill them with any data you want, and export tables and exercises to CSV or professionally designed PDFs.',
        },
        {
          q: 'Which devices and languages are supported?',
          a: 'iPhone with iOS 17 or later. The app is available in English and Spanish.',
        },
      ],
    },
    {
      title: 'Price and purchases',
      items: [
        {
          q: 'Is it free?',
          a: 'It’s free to download. A <strong>one-time in-app purchase</strong> unlocks all features forever. There are no subscriptions.',
        },
        {
          q: 'How do I restore my purchase on another iPhone?',
          a: 'Sign in with the same Apple ID and restore your purchase from the app. Apple recognizes it automatically.',
        },
        {
          q: 'How do I request a refund?',
          a: 'Apple handles all App Store payments and refunds. You can request a refund at <a href="https://reportaproblem.apple.com" target="_blank" rel="noopener">reportaproblem.apple.com</a>.',
        },
      ],
    },
    {
      title: 'Your data',
      items: [
        {
          q: 'Do I need to create an account?',
          a: 'No. The app doesn’t ask for an account, your name, or your email.',
        },
        {
          q: 'What happens to my progress if I switch iPhones?',
          a: 'You can turn on iCloud backup to save your basic progress and your tables to your own iCloud account, and restore them on your new iPhone.',
        },
        {
          q: 'What data does the app collect?',
          a: 'Only anonymous usage analytics (Firebase Analytics) to improve the app. No ads and no ad tracking. Details are in the <a href="/en/privacy/">privacy policy</a>.',
        },
      ],
    },
    {
      title: 'Support',
      items: [
        {
          q: 'How can I get in touch?',
          a: 'Email me at <a href="mailto:jose.miguel.torres@icloud.com">jose.miguel.torres@icloud.com</a>. I read every message, and feature suggestions are welcome.',
        },
      ],
    },
  ],
};

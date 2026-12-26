export interface StaticFileEntry {
  id: 'index.html' | 'privacy.html' | 'terms.html' | 'README.md';
  filename: string;
  title: string;
  description: string;
  mimeType: string;
  kind: 'html' | 'markdown';
  content: string;
}

const INDEX_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Automatización n8n Personal</title>
  <meta name="description" content="Herramienta de uso privado para gestionar y automatizar flujos de trabajo entre Google Drive y Google Sheets.">
  <link rel="canonical" href="https://seriautomations-dev.github.io/n8n-app-info/">
  <meta property="og:title" content="Automatización n8n Personal">
  <meta property="og:description" content="Herramienta de uso privado para gestionar y automatizar flujos de trabajo entre Google Drive y Google Sheets.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://seriautomations-dev.github.io/n8n-app-info/">
  <style>
    :root {
      color-scheme: light;
      --bg: #f9fafb;
      --surface: #ffffff;
      --text: #111827;
      --muted: #4b5563;
      --border: #e5e7eb;
      --link: #1d4ed8;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 40px 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.65;
      color: var(--text);
      background-color: var(--bg);
    }

    main {
      max-width: 680px;
      margin: 0 auto;
      padding: 40px 36px;
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
    }

    header {
      padding-bottom: 24px;
      border-bottom: 1px solid var(--border);
    }

    h1 {
      margin: 0 0 8px;
      font-size: 1.75rem;
      line-height: 1.25;
      letter-spacing: -0.02em;
    }

    .author {
      margin: 0;
      font-size: 0.95rem;
      color: var(--muted);
    }

    section {
      padding: 24px 0;
      border-bottom: 1px solid var(--border);
    }

    section:last-of-type {
      border-bottom: none;
      padding-bottom: 8px;
    }

    h2 {
      margin: 0 0 12px;
      font-size: 1.125rem;
      line-height: 1.35;
    }

    p {
      margin: 0 0 12px;
      color: var(--muted);
    }

    p:last-child {
      margin-bottom: 0;
    }

    ul {
      margin: 8px 0 0;
      padding-left: 20px;
      color: var(--muted);
    }

    li {
      margin-bottom: 6px;
    }

    a {
      color: var(--link);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    a:hover {
      opacity: 0.8;
    }

    .doc-links {
      display: flex;
      flex-wrap: wrap;
      gap: 20px;
      margin-top: 8px;
    }

    footer {
      max-width: 680px;
      margin: 20px auto 0;
      font-size: 0.875rem;
      color: var(--muted);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px 14px;
      }

      main {
        padding: 28px 20px;
      }
    }
  </style>
</head>
<body>
  <main>
    <header>
      <h1>Automatización n8n Personal</h1>
      <p class="author">Por <a href="mailto:seri.automations@gmail.com">seri.automations@gmail.com</a></p>
    </header>

    <section>
      <h2>Descripción</h2>
      <p>
        Herramienta de uso privado para gestionar y automatizar flujos de trabajo entre
        Google Drive y Google Sheets mediante una instancia personal de n8n.
      </p>
      <p>
        Esta aplicación no está abierta al público general ni ofrece registros de terceros.
        Su único propósito es conectar los servicios autorizados por el propietario de la cuenta.
      </p>
    </section>

    <section>
      <h2>Servicios utilizados</h2>
      <ul>
        <li><strong>Google Drive:</strong> lectura, organización y gestión de archivos autorizados.</li>
        <li><strong>Google Sheets:</strong> lectura y actualización automatizada de hojas de cálculo autorizadas.</li>
      </ul>
    </section>

    <section>
      <h2>Documentación legal</h2>
      <p>Consulta los documentos asociados a la configuración de Google OAuth:</p>
      <nav class="doc-links" aria-label="Documentación legal">
        <a href="privacy.html">Política de Privacidad</a>
        <a href="terms.html">Condiciones del Servicio</a>
      </nav>
    </section>

    <section>
      <h2>Contacto</h2>
      <p>
        Para cualquier consulta relacionada con esta aplicación, escribe a
        <a href="mailto:seri.automations@gmail.com">seri.automations@gmail.com</a>.
      </p>
    </section>
  </main>

  <footer>
    <span>&copy; 2026 Automatización n8n Personal</span>
    <span>
      <a href="privacy.html">Privacidad</a> · <a href="terms.html">Condiciones</a> · <a href="https://github.com/seriautomations-dev/n8n-app-info" rel="noopener noreferrer">GitHub</a>
    </span>
  </footer>
</body>
</html>
`;

const PRIVACY_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Política de Privacidad — Automatización n8n Personal</title>
  <meta name="description" content="Política de privacidad de la aplicación personal de automatización n8n para Google Drive y Google Sheets.">
  <link rel="canonical" href="https://seriautomations-dev.github.io/n8n-app-info/privacy.html">
  <meta property="og:title" content="Política de Privacidad — Automatización n8n Personal">
  <meta property="og:description" content="Política de privacidad de la aplicación personal de automatización n8n para Google Drive y Google Sheets.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://seriautomations-dev.github.io/n8n-app-info/privacy.html">
  <style>
    :root {
      color-scheme: light;
      --bg: #f9fafb;
      --surface: #ffffff;
      --text: #111827;
      --muted: #4b5563;
      --border: #e5e7eb;
      --link: #1d4ed8;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 40px 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.65;
      color: var(--text);
      background-color: var(--bg);
    }

    main {
      max-width: 680px;
      margin: 0 auto;
      padding: 40px 36px;
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
    }

    .back-link {
      display: inline-block;
      margin-bottom: 20px;
      font-size: 0.9rem;
    }

    header {
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border);
    }

    h1 {
      margin: 0 0 8px;
      font-size: 1.65rem;
      line-height: 1.25;
      letter-spacing: -0.02em;
    }

    .updated {
      margin: 0;
      font-size: 0.9rem;
      color: var(--muted);
    }

    section {
      padding-top: 22px;
    }

    h2 {
      margin: 0 0 8px;
      font-size: 1.075rem;
      line-height: 1.35;
    }

    p {
      margin: 0 0 10px;
      color: var(--muted);
    }

    ul {
      margin: 6px 0 10px;
      padding-left: 20px;
      color: var(--muted);
    }

    li {
      margin-bottom: 6px;
    }

    a {
      color: var(--link);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    a:hover {
      opacity: 0.8;
    }

    footer {
      max-width: 680px;
      margin: 20px auto 0;
      font-size: 0.875rem;
      color: var(--muted);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px 14px;
      }

      main {
        padding: 28px 20px;
      }
    }
  </style>
</head>
<body>
  <main>
    <a class="back-link" href="index.html">&larr; Volver al inicio</a>

    <header>
      <h1>Política de Privacidad</h1>
      <p class="updated">Automatización n8n Personal · Última actualización: 26 de diciembre de 2026</p>
    </header>

    <section>
      <h2>1. Introducción</h2>
      <p>
        Esta política de privacidad describe cómo la aplicación <strong>Automatización n8n Personal</strong>,
        operada por <a href="mailto:seri.automations@gmail.com">seri.automations@gmail.com</a>,
        accede y utiliza los datos obtenidos a través de Google OAuth 2.0.
      </p>
    </section>

    <section>
      <h2>2. Qué datos se acceden</h2>
      <p>
        Únicamente se accede a los datos de la cuenta de Google que el usuario autoriza de forma
        expresa durante el flujo de consentimiento OAuth:
      </p>
      <ul>
        <li><strong>Google Drive:</strong> archivos, carpetas y metadatos necesarios para ejecutar los flujos de trabajo autorizados.</li>
        <li><strong>Google Sheets:</strong> hojas de cálculo y su contenido para leer, añadir o actualizar registros automatizados.</li>
      </ul>
    </section>

    <section>
      <h2>3. Uso de la información</h2>
      <p>
        Los datos se utilizan exclusivamente para uso personal y para ejecutar automatizaciones
        privadas locales mediante <strong>n8n</strong>. No se utilizan con fines comerciales,
        publicitarios, de perfilado ni para entrenar modelos de inteligencia artificial.
      </p>
    </section>

    <section>
      <h2>4. No compartición y cumplimiento con Google API</h2>
      <p>
        Esta aplicación <strong>no vende, alquila, comparte ni transfiere</strong> datos de usuario
        a terceros bajo ninguna circunstancia, salvo cuando sea estrictamente necesario para cumplir
        la ley aplicable o con autorización explícita del propietario.
      </p>
      <p>
        El uso y la transferencia de información recibida de las APIs de Google se adhieren a la
        <a href="https://developers.google.com/terms/api-services-user-data-policy" rel="noopener noreferrer">Política de Datos de Usuario de los Servicios de API de Google</a>,
        incluidos los requisitos de Uso Limitado (<em>Limited Use</em>).
      </p>
    </section>

    <section>
      <h2>5. Cómo revocar el acceso</h2>
      <p>
        Puedes revocar el acceso de esta aplicación a tu cuenta de Google en cualquier momento:
      </p>
      <ul>
        <li>Accede a <a href="https://myaccount.google.com/permissions" rel="noopener noreferrer">myaccount.google.com/permissions</a>.</li>
        <li>Busca <strong>Automatización n8n Personal</strong> en la lista de aplicaciones con acceso.</li>
        <li>Selecciona la aplicación y haz clic en <strong>Quitar acceso</strong> o <strong>Eliminar todas las conexiones</strong>.</li>
      </ul>
      <p>
        Una vez revocado el acceso, los tokens OAuth dejan de ser válidos y la instancia local de
        n8n no podrá volver a acceder a los archivos ni a las hojas de cálculo.
      </p>
    </section>

    <section>
      <h2>6. Cambios en esta política</h2>
      <p>
        Esta política puede actualizarse puntualmente para reflejar cambios en los flujos de trabajo
        personales o en los requisitos de Google Cloud Console. La fecha de última actualización se
        indicará siempre en la parte superior.
      </p>
    </section>

    <section>
      <h2>7. Contacto</h2>
      <p>
        Si tienes preguntas sobre esta política de privacidad o el tratamiento de los datos,
        puedes escribir a <a href="mailto:seri.automations@gmail.com">seri.automations@gmail.com</a>.
      </p>
    </section>
  </main>

  <footer>
    <span>&copy; 2026 Automatización n8n Personal</span>
    <span>
      <a href="index.html">Inicio</a> · <a href="terms.html">Condiciones del Servicio</a> · <a href="https://github.com/seriautomations-dev/n8n-app-info" rel="noopener noreferrer">GitHub</a>
    </span>
  </footer>
</body>
</html>
`;

const TERMS_HTML = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Condiciones del Servicio — Automatización n8n Personal</title>
  <meta name="description" content="Condiciones del servicio de uso privado para Automatización n8n Personal.">
  <link rel="canonical" href="https://seriautomations-dev.github.io/n8n-app-info/terms.html">
  <meta property="og:title" content="Condiciones del Servicio — Automatización n8n Personal">
  <meta property="og:description" content="Condiciones del servicio de uso privado para Automatización n8n Personal.">
  <meta property="og:type" content="website">
  <meta property="og:url" content="https://seriautomations-dev.github.io/n8n-app-info/terms.html">
  <style>
    :root {
      color-scheme: light;
      --bg: #f9fafb;
      --surface: #ffffff;
      --text: #111827;
      --muted: #4b5563;
      --border: #e5e7eb;
      --link: #1d4ed8;
    }

    * {
      box-sizing: border-box;
    }

    body {
      margin: 0;
      padding: 40px 20px;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
      line-height: 1.65;
      color: var(--text);
      background-color: var(--bg);
    }

    main {
      max-width: 680px;
      margin: 0 auto;
      padding: 40px 36px;
      background-color: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
    }

    .back-link {
      display: inline-block;
      margin-bottom: 20px;
      font-size: 0.9rem;
    }

    header {
      padding-bottom: 20px;
      border-bottom: 1px solid var(--border);
    }

    h1 {
      margin: 0 0 8px;
      font-size: 1.65rem;
      line-height: 1.25;
      letter-spacing: -0.02em;
    }

    .updated {
      margin: 0;
      font-size: 0.9rem;
      color: var(--muted);
    }

    section {
      padding-top: 22px;
    }

    h2 {
      margin: 0 0 8px;
      font-size: 1.075rem;
      line-height: 1.35;
    }

    p {
      margin: 0 0 10px;
      color: var(--muted);
    }

    a {
      color: var(--link);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    a:hover {
      opacity: 0.8;
    }

    footer {
      max-width: 680px;
      margin: 20px auto 0;
      font-size: 0.875rem;
      color: var(--muted);
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 12px;
    }

    @media (max-width: 600px) {
      body {
        padding: 20px 14px;
      }

      main {
        padding: 28px 20px;
      }
    }
  </style>
</head>
<body>
  <main>
    <a class="back-link" href="index.html">&larr; Volver al inicio</a>

    <header>
      <h1>Condiciones del Servicio</h1>
      <p class="updated">Automatización n8n Personal · Última actualización: 26 de diciembre de 2026</p>
    </header>

    <section>
      <h2>1. Uso privado</h2>
      <p>
        <strong>Automatización n8n Personal</strong> es una aplicación de uso estrictamente
        privado y personal, administrada por
        <a href="mailto:seri.automations@gmail.com">seri.automations@gmail.com</a> para ejecutar
        flujos de trabajo locales con n8n entre Google Drive y Google Sheets. No está diseñada
        ni ofrecida como servicio público para terceros.
      </p>
    </section>

    <section>
      <h2>2. Provisión "tal cual"</h2>
      <p>
        Esta aplicación se proporciona <strong>"tal cual"</strong> y <strong>"según disponibilidad"</strong>,
        sin garantías explícitas ni implícitas de ningún tipo, incluidas garantías de disponibilidad
        continua, idoneidad para un propósito específico o ausencia de errores.
      </p>
    </section>

    <section>
      <h2>3. Integración con Google y n8n</h2>
      <p>
        El uso de Google Drive y Google Sheets mediante esta aplicación queda sujeto también a
        las condiciones del servicio y políticas aplicables de Google. El propietario puede revocar
        la autorización OAuth en cualquier momento desde la configuración de su cuenta de Google.
      </p>
    </section>

    <section>
      <h2>4. Limitación de responsabilidad</h2>
      <p>
        En ningún caso el desarrollador o propietario será responsable de daños directos o
        indirectos derivados del uso, fallo, interrupción o modificación de los flujos de trabajo
        automatizados o de las APIs externas conectadas.
      </p>
    </section>

    <section>
      <h2>5. Modificaciones</h2>
      <p>
        Estas condiciones y la propia aplicación pueden modificarse, pausarse o dejar de operar
        en cualquier momento y sin previo aviso.
      </p>
    </section>

    <section>
      <h2>6. Contacto</h2>
      <p>
        Para cualquier consulta sobre estas condiciones, escribe a
        <a href="mailto:seri.automations@gmail.com">seri.automations@gmail.com</a>.
      </p>
    </section>
  </main>

  <footer>
    <span>&copy; 2026 Automatización n8n Personal</span>
    <span>
      <a href="index.html">Inicio</a> · <a href="privacy.html">Política de Privacidad</a> · <a href="https://github.com/seriautomations-dev/n8n-app-info" rel="noopener noreferrer">GitHub</a>
    </span>
  </footer>
</body>
</html>
`;

const README_MD = `# Automatización n8n Personal

Sitio web estático minimalista (HTML y CSS puro, sin dependencias externas ni frameworks) utilizado como página principal, política de privacidad y condiciones del servicio para la pantalla de consentimiento de **Google OAuth** en Google Cloud Console.

La aplicación conectada es de uso personal con **n8n** para automatizar flujos de trabajo entre **Google Drive** y **Google Sheets**.

- **Repositorio:** https://github.com/seriautomations-dev/n8n-app-info
- **Sitio publicado:** https://seriautomations-dev.github.io/n8n-app-info/

## Archivos incluidos

- \`index.html\`: Página principal con la descripción de la aplicación y enlaces legales.
- \`privacy.html\`: Política de privacidad adaptada a los requisitos básicos de Google OAuth.
- \`terms.html\`: Condiciones del servicio de uso privado ("tal cual").
- \`README.md\`: Documentación e instrucciones de publicación.

## Cómo activar GitHub Pages

1. Asegúrate de que el repositorio \`seriautomations-dev/n8n-app-info\` sea **público** y contenga los archivos en la raíz de la rama \`main\`.
2. Ve a **Settings** (Configuración) del repositorio.
3. En el menú lateral izquierdo, haz clic en **Pages**.
4. En **Build and deployment**, selecciona:
   - **Source:** \`Deploy from a branch\`
   - **Branch:** \`main\` y carpeta \`/ (root)\`
5. Haz clic en **Save** (Guardar).
6. Espera uno o dos minutos y recarga la página: GitHub publicará el sitio en:
   https://seriautomations-dev.github.io/n8n-app-info/

## URLs para Google Cloud Console (OAuth)

Una vez activo GitHub Pages, configura estas direcciones en **APIs y servicios > Pantalla de consentimiento de OAuth**:

- **Página principal de la aplicación:** https://seriautomations-dev.github.io/n8n-app-info/
- **Política de privacidad:** https://seriautomations-dev.github.io/n8n-app-info/privacy.html
- **Condiciones del servicio:** https://seriautomations-dev.github.io/n8n-app-info/terms.html
- **Dominio autorizado:** \`seriautomations-dev.github.io\`

## Contacto

seri.automations@gmail.com
`;

export const STATIC_FILES: StaticFileEntry[] = [
  {
    id: 'index.html',
    filename: 'index.html',
    title: 'Página principal',
    description: 'Presentación de la app, descripción breve y enlaces legales visibles.',
    mimeType: 'text/html;charset=utf-8',
    kind: 'html',
    content: INDEX_HTML,
  },
  {
    id: 'privacy.html',
    filename: 'privacy.html',
    title: 'Política de Privacidad',
    description: 'Datos accedidos, uso local con n8n, no compartición y revocación.',
    mimeType: 'text/html;charset=utf-8',
    kind: 'html',
    content: PRIVACY_HTML,
  },
  {
    id: 'terms.html',
    filename: 'terms.html',
    title: 'Condiciones del Servicio',
    description: 'Uso privado, provisión "tal cual" y contacto.',
    mimeType: 'text/html;charset=utf-8',
    kind: 'html',
    content: TERMS_HTML,
  },
  {
    id: 'README.md',
    filename: 'README.md',
    title: 'README de GitHub',
    description: 'Resumen del repositorio y pasos para activar GitHub Pages.',
    mimeType: 'text/markdown;charset=utf-8',
    kind: 'markdown',
    content: README_MD,
  },
];

export function buildPreviewHtml(html: string): string {
  const navInterceptor = `<script>
  document.addEventListener('click', function (event) {
    var anchor = event.target && event.target.closest ? event.target.closest('a') : null;
    if (!anchor) return;
    var href = anchor.getAttribute('href') || '';
    if (href === 'index.html' || href === 'privacy.html' || href === 'terms.html') {
      event.preventDefault();
      window.parent.postMessage({ type: 'preview-navigate', target: href }, '*');
    }
  });
</script>`;
  return html.replace('</body>', `${navInterceptor}</body>`);
}

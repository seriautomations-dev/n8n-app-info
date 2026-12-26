/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export function MarkdownPreview() {
  return (
    <article className="mx-auto max-w-[680px] rounded-[10px] border border-slate-200 bg-white px-7 py-9 text-slate-800 sm:px-9 sm:py-10">
      <h1 className="border-b border-slate-200 pb-3 text-[26px] font-semibold tracking-tight text-slate-950">
        Automatización n8n Personal
      </h1>

      <p className="mt-4 text-[15px] leading-relaxed text-slate-600">
        Sitio web estático minimalista (HTML y CSS puro, sin dependencias externas ni frameworks)
        utilizado como página principal, política de privacidad y condiciones del servicio para la
        pantalla de consentimiento de{' '}
        <strong className="font-semibold text-slate-900">Google OAuth</strong> en Google Cloud
        Console.
      </p>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
        La aplicación conectada es de uso personal con{' '}
        <strong className="font-semibold text-slate-900">n8n</strong> para automatizar flujos de
        trabajo entre <strong className="font-semibold text-slate-900">Google Drive</strong> y{' '}
        <strong className="font-semibold text-slate-900">Google Sheets</strong>.
      </p>

      <ul className="mt-4 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-slate-600">
        <li>
          <strong className="font-semibold text-slate-900">Repositorio:</strong>{' '}
          <a
            href="https://github.com/seriautomations-dev/n8n-app-info"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800 break-all"
          >
            https://github.com/seriautomations-dev/n8n-app-info
          </a>
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Sitio publicado:</strong>{' '}
          <a
            href="https://seriautomations-dev.github.io/n8n-app-info/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800 break-all"
          >
            https://seriautomations-dev.github.io/n8n-app-info/
          </a>
        </li>
      </ul>

      <h2 className="mt-8 border-b border-slate-200 pb-2 text-lg font-semibold text-slate-950">
        Archivos incluidos
      </h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-slate-600">
        <li>
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            index.html
          </code>
          : Página principal con la descripción de la aplicación y enlaces legales.
        </li>
        <li>
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            privacy.html
          </code>
          : Política de privacidad adaptada a los requisitos básicos de Google OAuth.
        </li>
        <li>
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            terms.html
          </code>
          : Condiciones del servicio de uso privado (&quot;tal cual&quot;).
        </li>
        <li>
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            README.md
          </code>
          : Documentación e instrucciones de publicación.
        </li>
      </ul>

      <h2 className="mt-8 border-b border-slate-200 pb-2 text-lg font-semibold text-slate-950">
        Cómo activar GitHub Pages
      </h2>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed text-slate-600">
        <li>
          Asegúrate de que el repositorio{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            seriautomations-dev/n8n-app-info
          </code>{' '}
          sea <strong className="font-semibold text-slate-900">público</strong> y contenga los
          archivos en la raíz de la rama{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            main
          </code>
          .
        </li>
        <li>
          Ve a <strong className="font-semibold text-slate-900">Settings</strong> (Configuración)
          del repositorio.
        </li>
        <li>
          En el menú lateral izquierdo, haz clic en{' '}
          <strong className="font-semibold text-slate-900">Pages</strong>.
        </li>
        <li>
          En <strong className="font-semibold text-slate-900">Build and deployment</strong>,
          selecciona Source:{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            Deploy from a branch
          </code>
          , Branch:{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            main
          </code>{' '}
          y carpeta{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            / (root)
          </code>
          .
        </li>
        <li>
          Haz clic en <strong className="font-semibold text-slate-900">Save</strong> (Guardar).
        </li>
        <li>
          Espera uno o dos minutos y recarga la página: GitHub publicará el sitio en{' '}
          <a
            href="https://seriautomations-dev.github.io/n8n-app-info/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800 break-all"
          >
            https://seriautomations-dev.github.io/n8n-app-info/
          </a>
          .
        </li>
      </ol>

      <h2 className="mt-8 border-b border-slate-200 pb-2 text-lg font-semibold text-slate-950">
        URLs para Google Cloud Console (OAuth)
      </h2>
      <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
        Una vez activo GitHub Pages, configura estas direcciones en{' '}
        <strong className="font-semibold text-slate-900">
          APIs y servicios &gt; Pantalla de consentimiento de OAuth
        </strong>
        :
      </p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[15px] leading-relaxed text-slate-600">
        <li>
          <strong className="font-semibold text-slate-900">
            Página principal de la aplicación:
          </strong>{' '}
          <a
            href="https://seriautomations-dev.github.io/n8n-app-info/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800 break-all"
          >
            https://seriautomations-dev.github.io/n8n-app-info/
          </a>
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Política de privacidad:</strong>{' '}
          <a
            href="https://seriautomations-dev.github.io/n8n-app-info/privacy.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800 break-all"
          >
            https://seriautomations-dev.github.io/n8n-app-info/privacy.html
          </a>
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Condiciones del servicio:</strong>{' '}
          <a
            href="https://seriautomations-dev.github.io/n8n-app-info/terms.html"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-700 underline underline-offset-2 hover:text-blue-800 break-all"
          >
            https://seriautomations-dev.github.io/n8n-app-info/terms.html
          </a>
        </li>
        <li>
          <strong className="font-semibold text-slate-900">Dominio autorizado:</strong>{' '}
          <code className="rounded bg-slate-100 px-1.5 py-0.5 text-[13px] text-slate-900">
            seriautomations-dev.github.io
          </code>
        </li>
      </ul>

      <h2 className="mt-8 border-b border-slate-200 pb-2 text-lg font-semibold text-slate-950">
        Contacto
      </h2>
      <p className="mt-3 text-[15px] text-slate-600">seri.automations@gmail.com</p>
    </article>
  );
}

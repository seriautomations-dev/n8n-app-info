/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Check, Copy} from 'lucide-react';
import {useState} from 'react';

interface OAuthGuideProps {
  onCopyText: (value: string, key: string) => void;
  copiedKey: string | null;
}

const DEFAULT_USER = 'seriautomations-dev';
const DEFAULT_REPO = 'n8n-app-info';

export function OAuthGuide({onCopyText, copiedKey}: OAuthGuideProps) {
  const [githubUser, setGithubUser] = useState(DEFAULT_USER);
  const [repoName, setRepoName] = useState(DEFAULT_REPO);

  const safeUser = githubUser.trim() || DEFAULT_USER;
  const safeRepo = repoName.trim() || DEFAULT_REPO;
  const baseUrl = `https://${safeUser}.github.io/${safeRepo}/`;
  const repoUrl = `https://github.com/${safeUser}/${safeRepo}`;

  const fields = [
    {
      key: 'homepage',
      label: 'Página principal de la aplicación',
      value: baseUrl,
    },
    {
      key: 'privacy',
      label: 'Vínculo de la política de privacidad',
      value: `${baseUrl}privacy.html`,
    },
    {
      key: 'terms',
      label: 'Vínculo de las condiciones del servicio',
      value: `${baseUrl}terms.html`,
    },
    {
      key: 'domain',
      label: 'Dominio autorizado',
      value: `${safeUser}.github.io`,
    },
    {
      key: 'repo',
      label: 'Repositorio de GitHub',
      value: repoUrl,
    },
    {
      key: 'email',
      label: 'Correo de asistencia y desarrollador',
      value: 'seri.automations@gmail.com',
    },
  ];

  const steps = [
    {
      number: '01',
      title: 'Verificar el repositorio público',
      detail: `Asegúrate de que ${safeUser}/${safeRepo} sea público en GitHub para poder activar GitHub Pages gratuito.`,
    },
    {
      number: '02',
      title: 'Subir los 4 archivos en la raíz',
      detail: 'Descarga el ZIP o copia individualmente index.html, privacy.html, terms.html y README.md en la raíz de la rama main.',
    },
    {
      number: '03',
      title: 'Activar GitHub Pages',
      detail: 'Abre Settings > Pages, elige "Deploy from a branch", selecciona la rama main y la carpeta / (root), y pulsa Save.',
    },
    {
      number: '04',
      title: 'Pegar las URLs en Google Cloud Console',
      detail: 'En APIs y servicios > Pantalla de consentimiento de OAuth, pega las direcciones generadas abajo.',
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-8 py-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950 [text-wrap:balance]">
          Publicación en GitHub Pages y Google OAuth
        </h2>
        <p className="max-w-2xl text-[15px] leading-relaxed text-slate-600">
          Sigue estos cuatro pasos para publicar el sitio y copiar las direcciones exactas que pide
          la pantalla de consentimiento de OAuth en Google Cloud Console.
        </p>
      </div>

      <section className="border-t border-slate-200 pt-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {steps.map((step) => (
            <div key={step.number} className="space-y-1.5 border-b border-slate-200 pb-5">
              <p className="font-mono text-xs font-medium text-slate-500 tabular-nums">
                {step.number}.
              </p>
              <h3 className="text-[15px] font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm leading-relaxed text-slate-600">{step.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-lg border border-slate-200 bg-white p-6">
        <div className="flex flex-col gap-1 border-b border-slate-200 pb-5">
          <h3 className="text-base font-semibold text-slate-950">
            Generador de URLs para Google Cloud Console
          </h3>
          <p className="text-sm text-slate-600">
            Precargado con tu repositorio real. Puedes editar los campos si alguna vez cambias el nombre.
          </p>
        </div>

        <div className="grid gap-4 py-5 sm:grid-cols-2">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700">Usuario de GitHub</span>
            <input
              type="text"
              value={githubUser}
              onChange={(event) => setGithubUser(event.target.value)}
              placeholder={DEFAULT_USER}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-slate-700">Nombre del repositorio</span>
            <input
              type="text"
              value={repoName}
              onChange={(event) => setRepoName(event.target.value)}
              placeholder={DEFAULT_REPO}
              className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 outline-none transition-colors focus:border-blue-600 focus:ring-2 focus:ring-blue-600/15"
            />
          </label>
        </div>

        <div className="divide-y divide-slate-200 border-t border-slate-200">
          {fields.map((field) => {
            const isCopied = copiedKey === field.key;
            return (
              <div
                key={field.key}
                className="flex flex-col gap-2 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-medium text-slate-500">{field.label}</div>
                  <div className="truncate font-mono text-sm text-slate-900">{field.value}</div>
                </div>
                <button
                  type="button"
                  onClick={() => onCopyText(field.value, field.key)}
                  className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 hover:text-slate-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  {isCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                      <span>Copiado</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copiar</span>
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

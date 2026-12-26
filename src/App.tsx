/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Check, Copy, Download, FileCode2, FileText} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {MarkdownPreview} from './components/MarkdownPreview.tsx';
import {OAuthGuide} from './components/OAuthGuide.tsx';
import {buildPreviewHtml, STATIC_FILES, type StaticFileEntry} from './staticFiles.ts';
import {createZipBlob} from './zip.ts';

type WorkspaceMode = 'preview' | 'code' | 'guide';

function formatBytes(text: string): string {
  const bytes = new TextEncoder().encode(text).length;
  if (bytes < 1024) {
    return `${bytes} B`;
  }
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function countLines(text: string): number {
  return text.trimEnd().split('\n').length;
}

async function copyStringToClipboard(value: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(value);
      return true;
    } catch {
      // Fallback below handles restricted iframe permissions.
    }
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = value;
    textarea.setAttribute('readonly', 'true');
    textarea.style.position = 'fixed';
    textarea.style.opacity = '0';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function App() {
  const [selectedId, setSelectedId] = useState<StaticFileEntry['id']>('index.html');
  const [mode, setMode] = useState<WorkspaceMode>('preview');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const activeFile = useMemo(
    () => STATIC_FILES.find((file) => file.id === selectedId) ?? STATIC_FILES[0],
    [selectedId],
  );

  const codeLines = useMemo(() => activeFile.content.replace(/\n$/, '').split('\n'), [activeFile]);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (!event.data || event.data.type !== 'preview-navigate') {
        return;
      }
      const target = event.data.target;
      if (target === 'index.html' || target === 'privacy.html' || target === 'terms.html') {
        setSelectedId(target);
        setMode('preview');
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  useEffect(() => {
    if (!copiedKey) {
      return;
    }
    const timer = window.setTimeout(() => setCopiedKey(null), 1800);
    return () => window.clearTimeout(timer);
  }, [copiedKey]);

  const handleCopy = async (value: string, key: string) => {
    const ok = await copyStringToClipboard(value);
    if (ok) {
      setCopiedKey(key);
    }
  };

  const handleDownloadFile = (file: StaticFileEntry) => {
    const blob = new Blob([file.content], {type: file.mimeType});
    triggerDownload(blob, file.filename);
  };

  const handleDownloadZip = () => {
    const zipBlob = createZipBlob(
      STATIC_FILES.map((file) => ({
        name: file.filename,
        content: file.content,
      })),
    );
    triggerDownload(zipBlob, 'n8n-app-info-github-pages.zip');
  };

  const selectFile = (fileId: StaticFileEntry['id']) => {
    setSelectedId(fileId);
    if (mode === 'guide') {
      setMode('preview');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
        <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between gap-6 px-4 sm:px-6">
          <a
            href="#inicio"
            onClick={(event) => {
              event.preventDefault();
              setSelectedId('index.html');
              setMode('preview');
            }}
            className="shrink-0 whitespace-nowrap text-base font-semibold tracking-tight text-slate-950"
          >
            Automatización n8n Personal
          </a>

          <nav aria-label="Vistas principales" className="hidden items-center gap-6 md:flex">
            <button
              type="button"
              onClick={() => setMode('preview')}
              className={`shrink-0 whitespace-nowrap border-b-2 py-5 text-sm font-medium transition-colors ${
                mode === 'preview'
                  ? 'border-blue-700 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              Vista previa
            </button>
            <button
              type="button"
              onClick={() => setMode('code')}
              className={`shrink-0 whitespace-nowrap border-b-2 py-5 text-sm font-medium transition-colors ${
                mode === 'code'
                  ? 'border-blue-700 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              Código fuente
            </button>
            <button
              type="button"
              onClick={() => setMode('guide')}
              className={`shrink-0 whitespace-nowrap border-b-2 py-5 text-sm font-medium transition-colors ${
                mode === 'guide'
                  ? 'border-blue-700 text-slate-950'
                  : 'border-transparent text-slate-600 hover:text-slate-950'
              }`}
            >
              Guía OAuth
            </button>
          </nav>

          <button
            type="button"
            onClick={handleDownloadZip}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-slate-900 px-4 text-xs font-medium text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Descargar ZIP</span>
          </button>
        </div>

        <nav
          aria-label="Vistas principales móvil"
          className="flex items-center gap-5 overflow-x-auto border-t border-slate-100 px-4 md:hidden"
        >
          {(
            [
              {id: 'preview', label: 'Vista previa'},
              {id: 'code', label: 'Código fuente'},
              {id: 'guide', label: 'Guía OAuth'},
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`shrink-0 whitespace-nowrap border-b-2 py-2.5 text-sm font-medium transition-colors ${
                mode === tab.id
                  ? 'border-blue-700 text-slate-950'
                  : 'border-transparent text-slate-600'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="mx-auto flex max-w-[1360px] flex-col lg:flex-row">
        <aside className="border-b border-slate-200 bg-white lg:min-h-[calc(100vh-4rem)] lg:w-72 lg:shrink-0 lg:border-r lg:border-b-0">
          <div className="p-4 sm:p-5">
            <div className="mb-3 flex items-baseline justify-between">
              <h2 className="text-xs font-semibold text-slate-700">Archivos del repositorio</h2>
              <span className="font-mono text-xs text-slate-500 tabular-nums">4 archivos</span>
            </div>

            <div className="grid gap-1 sm:grid-cols-2 lg:grid-cols-1">
              {STATIC_FILES.map((file) => {
                const isActive = mode !== 'guide' && file.id === activeFile.id;
                const FileIcon = file.kind === 'html' ? FileCode2 : FileText;
                return (
                  <button
                    key={file.id}
                    type="button"
                    onClick={() => selectFile(file.id)}
                    className={`flex w-full items-start gap-3 rounded-md px-3 py-2.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 ${
                      isActive
                        ? 'bg-slate-100 text-slate-950'
                        : 'text-slate-700 hover:bg-slate-50 hover:text-slate-950'
                    }`}
                  >
                    <FileIcon
                      className={`mt-0.5 h-4 w-4 shrink-0 ${
                        isActive ? 'text-blue-700' : 'text-slate-400'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate font-mono text-sm font-medium">
                          {file.filename}
                        </span>
                        <span className="shrink-0 font-mono text-[11px] text-slate-500 tabular-nums">
                          {formatBytes(file.content)}
                        </span>
                      </div>
                      <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{file.title}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 hidden border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-600 lg:block">
              <p className="font-semibold text-slate-800">Especificaciones</p>
              <p className="mt-1.5">HTML y CSS mínimo integrado en cada archivo.</p>
              <p className="mt-1">Sin frameworks, JavaScript ni dependencias externas.</p>
              <p className="mt-1">Listo para GitHub Pages y Google OAuth.</p>
              <p className="mt-3 font-mono text-[11px] text-slate-500">
                seri.automations@gmail.com
              </p>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">
          {mode === 'guide' ? (
            <OAuthGuide onCopyText={handleCopy} copiedKey={copiedKey} />
          ) : (
            <div className="space-y-4">
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 space-y-1">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                    <h1 className="font-mono text-lg font-semibold text-slate-950">
                      {activeFile.filename}
                    </h1>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {countLines(activeFile.content)} líneas
                    </span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="font-mono text-xs text-slate-500 tabular-nums">
                      {formatBytes(activeFile.content)}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600">{activeFile.description}</p>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(activeFile.content, activeFile.id)}
                    className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    {copiedKey === activeFile.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                        <span>Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copiar código</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownloadFile(activeFile)}
                    className="inline-flex h-9 items-center justify-center gap-1.5 whitespace-nowrap rounded-md border border-slate-300 bg-white px-3.5 text-xs font-medium text-slate-800 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Descargar</span>
                  </button>
                </div>
              </div>

              {mode === 'preview' ? (
                activeFile.kind === 'html' ? (
                  <div className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                    <div className="flex items-center justify-between gap-4 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-500">
                      <span className="truncate font-mono">
                        seriautomations-dev.github.io/n8n-app-info/
                        {activeFile.id === 'index.html' ? '' : activeFile.filename}
                      </span>
                      <span className="shrink-0">Vista previa del archivo estático</span>
                    </div>
                    <iframe
                      key={activeFile.id}
                      title={`Vista previa de ${activeFile.filename}`}
                      srcDoc={buildPreviewHtml(activeFile.content)}
                      sandbox="allow-scripts"
                      className="h-[680px] w-full border-0 bg-white"
                    />
                  </div>
                ) : (
                  <div className="rounded-lg border border-slate-200 bg-slate-100/70 p-4 sm:p-8">
                    <MarkdownPreview />
                  </div>
                )
              ) : (
                <div className="overflow-hidden rounded-lg border border-slate-800 bg-slate-950">
                  <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900 px-4 py-2.5 text-xs text-slate-400">
                    <span className="font-mono">{activeFile.filename}</span>
                    <span>UTF-8 · Sin dependencias</span>
                  </div>
                  <div className="max-h-[680px] overflow-auto py-4">
                    <pre className="font-mono text-[13px] leading-6 text-slate-100">
                      <code>
                        {codeLines.map((line, index) => (
                          <div key={index} className="flex px-4 hover:bg-slate-900/80">
                            <span
                              aria-hidden="true"
                              className="mr-5 w-8 shrink-0 select-none text-right text-slate-500 tabular-nums"
                            >
                              {index + 1}
                            </span>
                            <span className="whitespace-pre">{line || ' '}</span>
                          </div>
                        ))}
                      </code>
                    </pre>
                  </div>
                </div>
              )}

              <footer className="flex flex-wrap items-center justify-between gap-2 pt-2 text-xs text-slate-500">
                <span>
                  Los archivos descargables y copiables no contienen scripts ni enlaces a terceros.
                </span>
                <button
                  type="button"
                  onClick={() => setMode('guide')}
                  className="font-medium text-blue-700 underline underline-offset-2 hover:text-blue-800"
                >
                  Ver pasos para GitHub Pages
                </button>
              </footer>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Check, Copy, Download, ExternalLink, RotateCcw, X } from 'lucide-react';
import { APPS_SCRIPT_JSON_SNIPPET, RESPONSIVE_APPS_SCRIPT_HTML } from '../utils/appsScriptExport';
import { SCHOOL_INFO } from '../data/syllabusData';

interface AppsScriptModalProps {
  open: boolean;
  onClose: () => void;
  liveEndpointUrl: string;
  onSaveEndpointUrl: (url: string) => void;
  endpointError: string | null;
}

export function AppsScriptModal({
  open,
  onClose,
  liveEndpointUrl,
  onSaveEndpointUrl,
  endpointError,
}: AppsScriptModalProps) {
  const [activeTab, setActiveTab] = useState<'html' | 'connect'>('html');
  const [copiedHtml, setCopiedHtml] = useState(false);
  const [copiedGs, setCopiedGs] = useState(false);
  const [urlInput, setUrlInput] = useState(liveEndpointUrl);

  useEffect(() => {
    setUrlInput(liveEndpointUrl);
  }, [liveEndpointUrl, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const copyText = async (text: string, which: 'html' | 'gs') => {
    try {
      await navigator.clipboard.writeText(text);
      if (which === 'html') {
        setCopiedHtml(true);
        setTimeout(() => setCopiedHtml(false), 2000);
      } else {
        setCopiedGs(true);
        setTimeout(() => setCopiedGs(false), 2000);
      }
    } catch {
      // Fallback ignored if clipboard permissions are restricted
    }
  };

  const downloadHtml = () => {
    const blob = new Blob([RESPONSIVE_APPS_SCRIPT_HTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Index.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apps-script-modal-title"
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-2xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl dark:border-[#243656] dark:bg-[#0B1426]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4 dark:border-[#243656]">
          <div>
            <h2
              id="apps-script-modal-title"
              className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-[#F2F4F8]"
            >
              Google Apps Script Deployment
            </h2>
            <p className="mt-0.5 text-xs text-slate-500 sm:text-sm dark:text-[#9AA8C2]">
              Deploy this responsive layout directly in Apps Script or connect a live JSON endpoint.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-[#9AA8C2] dark:hover:bg-[#192946] dark:hover:text-white"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 border-b border-slate-200 px-5 pt-3 dark:border-[#243656]">
          <button
            type="button"
            onClick={() => setActiveTab('html')}
            className={`min-h-[40px] cursor-pointer border-b-2 px-3 pb-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'html'
                ? 'border-amber-700 text-amber-800 dark:border-[#E0B04B] dark:text-[#E0B04B]'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-[#9AA8C2] dark:hover:text-white'
            }`}
          >
            Responsive Index.html
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('connect')}
            className={`min-h-[40px] cursor-pointer border-b-2 px-3 pb-2 text-xs font-semibold transition-colors sm:text-sm ${
              activeTab === 'connect'
                ? 'border-amber-700 text-amber-800 dark:border-[#E0B04B] dark:text-[#E0B04B]'
                : 'border-transparent text-slate-500 hover:text-slate-900 dark:text-[#9AA8C2] dark:hover:text-white'
            }`}
          >
            Connect Live Sheet URL
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {activeTab === 'html' ? (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9AA8C2]">
                Replace the HTML file inside your Google Apps Script project with this upgraded responsive{' '}
                <code className="font-mono-num rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-[#132038]">
                  Index.html
                </code>
                . It preserves your exact{' '}
                <code className="font-mono-num rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-[#132038]">
                  google.script.run.getAppData()
                </code>{' '}
                and{' '}
                <code className="font-mono-num rounded bg-slate-100 px-1.5 py-0.5 text-xs dark:bg-[#132038]">
                  getClassSyllabus()
                </code>{' '}
                calls while adapting smoothly to mobile, tablet, desktop, and print.
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => copyText(RESPONSIVE_APPS_SCRIPT_HTML, 'html')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-800 sm:text-sm dark:bg-[#E0B04B] dark:text-[#140E02] dark:hover:bg-[#F3D58A]"
                >
                  {copiedHtml ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      <span>Copied Index.html</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" aria-hidden="true" />
                      <span>Copy Index.html</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={downloadHtml}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-700 sm:text-sm dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Download Index.html</span>
                </button>

                <a
                  href={SCHOOL_INFO.appsScriptUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 px-2 text-xs font-semibold text-amber-800 hover:underline sm:text-sm dark:text-[#E0B04B]"
                >
                  <span>Current Deployment</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <pre className="font-mono-num max-h-72 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-800 dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8]">
                {RESPONSIVE_APPS_SCRIPT_HTML}
              </pre>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm leading-relaxed text-slate-600 dark:text-[#9AA8C2]">
                If you add a JSON handler to <code className="font-mono-num">doGet(e)</code> in your Apps Script{' '}
                <code className="font-mono-num">Code.gs</code>, this web portal can fetch live Google Sheets classes and lessons directly from your deployment URL.
              </p>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-700 dark:text-[#F2F4F8]">
                    Optional Code.gs JSON Bridge
                  </span>
                  <button
                    type="button"
                    onClick={() => copyText(APPS_SCRIPT_JSON_SNIPPET, 'gs')}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-amber-800 hover:underline dark:text-[#E0B04B]"
                  >
                    {copiedGs ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copiedGs ? 'Copied' : 'Copy Code.gs snippet'}</span>
                  </button>
                </div>
                <pre className="font-mono-num overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-800 dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8]">
                  {APPS_SCRIPT_JSON_SNIPPET}
                </pre>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  onSaveEndpointUrl(urlInput.trim());
                }}
                className="space-y-3 border-t border-slate-200 pt-4 dark:border-[#243656]"
              >
                <label
                  htmlFor="apps-script-url-input"
                  className="block text-xs font-semibold text-slate-700 sm:text-sm dark:text-[#F2F4F8]"
                >
                  Apps Script Deployment URL (/exec)
                </label>
                <input
                  id="apps-script-url-input"
                  type="url"
                  value={urlInput}
                  onChange={(e) => setUrlInput(e.target.value)}
                  placeholder="https://script.google.com/macros/s/.../exec"
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-amber-700 focus:outline-none dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8]"
                />
                {endpointError && (
                  <p className="text-xs text-red-600 dark:text-red-400">{endpointError}</p>
                )}
                <div className="flex flex-wrap gap-2.5">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-800 sm:text-sm dark:bg-[#E0B04B] dark:text-[#140E02] dark:hover:bg-[#F3D58A]"
                  >
                    Connect Live Endpoint
                  </button>
                  {liveEndpointUrl && (
                    <button
                      type="button"
                      onClick={() => {
                        setUrlInput('');
                        onSaveEndpointUrl('');
                      }}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-700 sm:text-sm dark:border-[#243656] dark:text-[#F2F4F8]"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Use Built-in Portal Data</span>
                    </button>
                  )}
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

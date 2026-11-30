import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.DEFAULT_APP_PORT || process.env.PORT || 3000);

const DEFAULT_APPS_SCRIPT_URL =
  'https://script.google.com/macros/s/AKfycbz-rI6ukWOoDnA7oldkGUjvu65F0DTpWzayxLKilf-YfJhhDD1FsdUAbQezlFGLJAU6/exec';

const CACHE_TTL_MS = 2 * 60 * 1000;

interface CacheEntry<T> {
  data: T;
  expiresAt: number;
}

interface RawClassItem {
  name: string;
  section?: string;
  tab?: string;
  grade?: number;
}

interface AppConfig {
  app?: string;
  year?: string;
  school?: string;
  subtitle?: string;
}

interface RawAppDataResponse {
  ok: boolean;
  error?: string | null;
  config?: AppConfig;
  classes: RawClassItem[];
}

interface LessonEntry {
  no: string;
  detail: string;
}

interface SubjectGroup {
  subject: string;
  teacher?: string;
  lessons: LessonEntry[];
}

interface RawClassSyllabusResponse {
  ok: boolean;
  error?: string;
  notFound?: boolean;
  cls?: { name: string };
  stats: {
    subjects: number;
    lessons: number;
  };
  subjects: SubjectGroup[];
}

const appDataCache = new Map<string, CacheEntry<RawAppDataResponse>>();
const classCache = new Map<string, CacheEntry<RawClassSyllabusResponse>>();
let nocacheCounter = 1;
let warmingInProgress = false;

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function resolveAllowedAppsScriptBase(rawUrl?: unknown): string {
  if (typeof rawUrl !== 'string' || !rawUrl.trim()) {
    return DEFAULT_APPS_SCRIPT_URL.replace(/\/exec\/?$/, '');
  }
  const trimmed = rawUrl.trim();
  const match = /^https:\/\/script\.google\.com\/macros\/s\/([A-Za-z0-9_-]+)\/exec\/?$/.exec(trimmed);
  if (!match) {
    throw new Error(
      'Invalid Apps Script URL. Expected https://script.google.com/macros/s/<deploymentId>/exec'
    );
  }
  return `https://script.google.com/macros/s/${match[1]}`;
}

function deriveLevel(grade?: number): 'Primary' | 'Middle' | 'Secondary' | 'Senior Secondary' | undefined {
  if (typeof grade !== 'number') return undefined;
  if (grade <= 5) return 'Primary';
  if (grade <= 8) return 'Middle';
  if (grade <= 10) return 'Secondary';
  return 'Senior Secondary';
}

async function callAppsScript<T>(baseUrl: string, fnName: string, args: unknown[]): Promise<T> {
  const payload = [fnName, JSON.stringify(args), null, [0], null, null, true, 0];
  const body = `request=${encodeURIComponent(JSON.stringify(payload))}`;

  let lastError: Error | null = null;
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const callbackUrl = `${baseUrl}/callback?nocache_id=${nocacheCounter++}`;
      const res = await fetch(callbackUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          'X-Same-Domain': '1',
          Origin: 'https://script.google.com',
          Referer: `${baseUrl}/exec`,
        },
        body,
      });

      const text = await res.text();
      if (!res.ok) {
        throw new Error(`Apps Script returned HTTP ${res.status}`);
      }

      const stripped = text.replace(/^\)\]\}'\s*/, '').trim();
      if (!stripped || stripped.startsWith('<')) {
        throw new Error('Apps Script returned an HTML page instead of RPC data.');
      }

      const parsed = JSON.parse(stripped) as Array<[string, [number, string]]>;
      if (!Array.isArray(parsed) || !parsed[0] || !Array.isArray(parsed[0][1])) {
        throw new Error('Unexpected response structure from Apps Script');
      }

      const rawResult = parsed[0][1][1];
      return JSON.parse(rawResult) as T;
    } catch (err) {
      lastError = err instanceof Error ? err : new Error('Apps Script request failed');
      if (attempt === 0) {
        await delay(350);
      }
    }
  }

  throw lastError ?? new Error('Apps Script request failed');
}

async function getLiveAppData(baseUrl: string, bypassCache = false): Promise<RawAppDataResponse> {
  const cached = appDataCache.get(baseUrl);
  if (!bypassCache && cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const data = await callAppsScript<RawAppDataResponse>(baseUrl, 'getAppData', []);
  if (data.ok && Array.isArray(data.classes)) {
    const enriched: RawAppDataResponse = {
      ...data,
      classes: data.classes.map((c) => ({
        ...c,
        level: deriveLevel(c.grade),
      })) as RawClassItem[],
    };
    appDataCache.set(baseUrl, { data: enriched, expiresAt: Date.now() + CACHE_TTL_MS });
    return enriched;
  }
  return data;
}

async function getLiveClassSyllabus(
  baseUrl: string,
  className: string,
  bypassCache = false
): Promise<RawClassSyllabusResponse> {
  const cacheKey = `${baseUrl}::${className}`;
  const cached = classCache.get(cacheKey);
  if (!bypassCache && cached && cached.expiresAt > Date.now()) {
    return cached.data;
  }

  const data = await callAppsScript<RawClassSyllabusResponse>(baseUrl, 'getClassSyllabus', [
    className,
  ]);
  if (data.ok) {
    classCache.set(cacheKey, { data, expiresAt: Date.now() + CACHE_TTL_MS });
  }
  return data;
}

async function warmAllClasses(baseUrl: string, classes: RawClassItem[], bypassCache = false) {
  if (warmingInProgress) return;
  warmingInProgress = true;
  try {
    const concurrency = 2;
    const queue = [...classes];
    const workers = Array.from({ length: Math.min(concurrency, queue.length) }, async () => {
      while (queue.length > 0) {
        const next = queue.shift();
        if (!next) break;
        const cacheKey = `${baseUrl}::${next.name}`;
        const existing = classCache.get(cacheKey);
        if (!bypassCache && existing && existing.expiresAt > Date.now()) {
          continue;
        }
        try {
          await getLiveClassSyllabus(baseUrl, next.name, bypassCache);
          await delay(80);
        } catch {
          // Ignore individual tab failures during background warming
        }
      }
    });
    await Promise.all(workers);
  } finally {
    warmingInProgress = false;
  }
}

async function startServer() {
  const app = express();

  app.get('/api/app-data', async (req, res) => {
    try {
      const baseUrl = resolveAllowedAppsScriptBase(req.query.endpoint);
      const refresh = req.query.refresh === '1';
      if (refresh) {
        for (const key of classCache.keys()) {
          if (key.startsWith(`${baseUrl}::`)) classCache.delete(key);
        }
      }
      const data = await getLiveAppData(baseUrl, refresh);
      if (data.ok && Array.isArray(data.classes)) {
        void warmAllClasses(baseUrl, data.classes, false);
      }
      res.json(data);
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to fetch live class directory.',
        classes: [],
      });
    }
  });

  app.get('/api/syllabus/:className', async (req, res) => {
    try {
      const baseUrl = resolveAllowedAppsScriptBase(req.query.endpoint);
      const refresh = req.query.refresh === '1';
      const className = req.params.className;
      const data = await getLiveClassSyllabus(baseUrl, className, refresh);
      res.json(data);
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Failed to fetch live syllabus.',
        stats: { subjects: 0, lessons: 0 },
        subjects: [],
      });
    }
  });

  app.get('/api/search', async (req, res) => {
    try {
      const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';
      if (!q) {
        res.json({ ok: true, hits: [] });
        return;
      }

      const baseUrl = resolveAllowedAppsScriptBase(req.query.endpoint);
      const appData = await getLiveAppData(baseUrl, false);
      if (!appData.ok || !Array.isArray(appData.classes)) {
        res.json({ ok: false, error: appData.error || 'Could not load classes.', hits: [] });
        return;
      }

      await warmAllClasses(baseUrl, appData.classes, false);

      const hits: Array<{
        className: string;
        subject: string;
        teacher?: string;
        lessonNo: string;
        detail: string;
      }> = [];

      for (const cls of appData.classes) {
        const cached = classCache.get(`${baseUrl}::${cls.name}`)?.data;
        if (!cached?.ok) continue;

        for (const subj of cached.subjects) {
          const subjMatch = subj.subject.toLowerCase().includes(q);
          for (const lesson of subj.lessons) {
            if (
              subjMatch ||
              String(lesson.no).toLowerCase().includes(q) ||
              String(lesson.detail).toLowerCase().includes(q) ||
              `class ${cls.name}`.toLowerCase().includes(q)
            ) {
              hits.push({
                className: cls.name,
                subject: subj.subject,
                teacher: subj.teacher,
                lessonNo: String(lesson.no || ''),
                detail: String(lesson.detail || ''),
              });
            }
          }
        }
      }

      res.json({ ok: true, hits: hits.slice(0, 60) });
    } catch (err) {
      res.status(502).json({
        ok: false,
        error: err instanceof Error ? err.message : 'Search failed.',
        hits: [],
      });
    }
  });

  const distDir = path.join(__dirname, 'dist');
  let useStaticProd = process.env.NODE_ENV === 'production';

  if (!useStaticProd) {
    try {
      const { createServer: createViteServer } = await import('vite');
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } catch {
      if (fs.existsSync(path.join(distDir, 'index.html'))) {
        useStaticProd = true;
      }
    }
  }

  if (useStaticProd) {
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OMEGA SYLLABUS 2026 server listening on http://0.0.0.0:${PORT}`);
  });
}

void startServer();

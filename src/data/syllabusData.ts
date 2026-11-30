import type {
  AppDataResponse,
  ClassSyllabusResponse,
  GlobalSearchResponse,
} from '../types/syllabus';

export const SCHOOL_INFO = {
  name: '2 in 1 Omega Public School and Kindergarten',
  portalTitle: 'OMEGA SYLLABUS 2026',
  subtitle: 'Final Examination Syllabus Portal · Academic Year 2026',
  appsScriptUrl:
    'https://script.google.com/macros/s/AKfycbz-rI6ukWOoDnA7oldkGUjvu65F0DTpWzayxLKilf-YfJhhDD1FsdUAbQezlFGLJAU6/exec',
};

function buildApiQuery(params: Record<string, string | undefined>): string {
  const sp = new URLSearchParams();
  for (const [k, v] of Object.entries(params)) {
    if (v) sp.set(k, v);
  }
  const qs = sp.toString();
  return qs ? `?${qs}` : '';
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJsonSafe<T>(url: string, init?: RequestInit): Promise<T> {
  let lastError: Error | null = null;

  for (let attempt = 0; attempt < 3; attempt++) {
    if (init?.signal?.aborted) {
      throw new DOMException('Aborted', 'AbortError');
    }

    try {
      const res = await fetch(url, {
        ...init,
        credentials: 'same-origin',
        headers: {
          Accept: 'application/json',
          ...init?.headers,
        },
      });

      const contentType = res.headers.get('content-type') || '';
      const rawText = await res.text();
      const trimmed = rawText.trimStart();

      if (trimmed.startsWith('<') || (!contentType.includes('application/json') && !trimmed.startsWith('{'))) {
        throw new Error(
          'Live backend returned an HTML page instead of JSON. Please click Retry or reload.'
        );
      }

      const parsed = JSON.parse(rawText) as T & { ok?: boolean; error?: string };
      if (!res.ok && !parsed.error) {
        throw new Error(`Server error (${res.status})`);
      }
      return parsed;
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw err;
      }
      lastError = err instanceof Error ? err : new Error('Network error');
      if (attempt < 2) {
        await wait(600 * (attempt + 1));
      }
    }
  }

  throw lastError ?? new Error('Unable to load syllabus data.');
}

export async function fetchLiveAppData(options?: {
  endpoint?: string;
  refresh?: boolean;
}): Promise<AppDataResponse> {
  const qs = buildApiQuery({
    endpoint: options?.endpoint,
    refresh: options?.refresh ? '1' : undefined,
  });
  return fetchJsonSafe<AppDataResponse>(`/api/app-data${qs}`);
}

export async function fetchLiveClassSyllabus(
  className: string,
  options?: { endpoint?: string; refresh?: boolean }
): Promise<ClassSyllabusResponse> {
  const qs = buildApiQuery({
    endpoint: options?.endpoint,
    refresh: options?.refresh ? '1' : undefined,
  });
  return fetchJsonSafe<ClassSyllabusResponse>(`/api/syllabus/${encodeURIComponent(className)}${qs}`);
}

export async function searchLiveSyllabus(
  query: string,
  options?: { endpoint?: string; signal?: AbortSignal }
): Promise<GlobalSearchResponse> {
  const qs = buildApiQuery({
    q: query,
    endpoint: options?.endpoint,
  });
  return fetchJsonSafe<GlobalSearchResponse>(`/api/search${qs}`, { signal: options?.signal });
}

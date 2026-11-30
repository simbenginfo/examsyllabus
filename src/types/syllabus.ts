export type SchoolLevel = 'All' | 'Primary' | 'Middle' | 'Secondary' | 'Senior Secondary';

export interface AppConfig {
  app?: string;
  year?: string;
  school?: string;
  subtitle?: string;
}

export interface ClassItem {
  name: string;
  section?: string;
  tab?: string;
  grade?: number;
  level?: Exclude<SchoolLevel, 'All'>;
}

export interface LessonEntry {
  no: string;
  detail: string;
}

export interface SubjectGroup {
  subject: string;
  teacher?: string;
  lessons: LessonEntry[];
}

export interface ClassSyllabusResponse {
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

export interface AppDataResponse {
  ok: boolean;
  error?: string | null;
  config?: AppConfig;
  classes: ClassItem[];
}

export interface GlobalSearchHit {
  className: string;
  subject: string;
  teacher?: string;
  lessonNo: string;
  detail: string;
}

export interface GlobalSearchResponse {
  ok: boolean;
  error?: string;
  hits: GlobalSearchHit[];
}

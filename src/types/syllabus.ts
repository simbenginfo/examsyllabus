export type SchoolLevel = 'All' | 'Primary' | 'Middle' | 'Secondary' | 'Senior Secondary';

export interface ClassItem {
  name: string;
  level?: Exclude<SchoolLevel, 'All'>;
  subjectCount?: number;
  lessonCount?: number;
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
  stats: {
    subjects: number;
    lessons: number;
  };
  subjects: SubjectGroup[];
}

export interface AppDataResponse {
  ok: boolean;
  error?: string;
  classes: ClassItem[];
}

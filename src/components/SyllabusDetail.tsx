import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  Moon,
  Printer,
  RefreshCw,
  Search,
  Sun,
  X,
} from 'lucide-react';
import type { AppConfig, ClassSyllabusResponse } from '../types/syllabus';
import { SCHOOL_INFO } from '../data/syllabusData';

interface SyllabusDetailProps {
  className: string;
  config?: AppConfig;
  syllabus: ClassSyllabusResponse | null;
  loading: boolean;
  refreshing: boolean;
  initialQuery?: string;
  isDark: boolean;
  onToggleTheme: () => void;
  onRefresh: () => void;
  onBack: () => void;
  onPrint: () => void;
}

function formatClassHeading(name: string) {
  return `Class ${name}`;
}

export function SyllabusDetail({
  className,
  config,
  syllabus,
  loading,
  refreshing,
  initialQuery = '',
  isDark,
  onToggleTheme,
  onRefresh,
  onBack,
  onPrint,
}: SyllabusDetailProps) {
  const [query, setQuery] = useState(initialQuery);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [openSubjects, setOpenSubjects] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setQuery(initialQuery);
    setSelectedSubject('');
    if (syllabus?.subjects) {
      const initialOpen: Record<string, boolean> = {};
      syllabus.subjects.forEach((s) => {
        initialOpen[s.subject] = true;
      });
      setOpenSubjects(initialOpen);
    }
  }, [className, syllabus, initialQuery]);

  const filteredSubjects = useMemo(() => {
    if (!syllabus?.subjects) return [];
    const q = query.trim().toLowerCase();

    return syllabus.subjects
      .filter((s) => !selectedSubject || s.subject === selectedSubject)
      .map((s) => {
        const subjectMatch = q && s.subject.toLowerCase().includes(q);
        const lessons = s.lessons.filter(
          (l) =>
            !q ||
            subjectMatch ||
            String(l.no).toLowerCase().includes(q) ||
            String(l.detail).toLowerCase().includes(q)
        );
        return { ...s, lessons };
      })
      .filter((s) => s.lessons.length > 0);
  }, [syllabus, query, selectedSubject]);

  const shownLessonCount = useMemo(
    () => filteredSubjects.reduce((acc, s) => acc + s.lessons.length, 0),
    [filteredSubjects]
  );

  const allExpanded = useMemo(() => {
    if (!filteredSubjects.length) return true;
    return filteredSubjects.every((s) => openSubjects[s.subject] !== false);
  }, [filteredSubjects, openSubjects]);

  const toggleAll = () => {
    const nextState = !allExpanded;
    const next: Record<string, boolean> = {};
    syllabus?.subjects.forEach((s) => {
      next[s.subject] = nextState;
    });
    setOpenSubjects(next);
  };

  const toggleOne = (subject: string) => {
    setOpenSubjects((prev) => ({
      ...prev,
      [subject]: prev[subject] === false,
    }));
  };

  const handlePrintClick = () => {
    const allOpen: Record<string, boolean> = {};
    syllabus?.subjects.forEach((s) => {
      allOpen[s.subject] = true;
    });
    setOpenSubjects(allOpen);
    onPrint();
  };

  const headingLabel = formatClassHeading(className);
  const schoolName = config?.school || SCHOOL_INFO.name;
  const yearLabel = config?.year || '2026';

  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* Print-Only Formal School Header */}
      <div className="print-only mb-6 hidden border-b-2 border-slate-900 pb-4 text-center">
        <div className="text-sm font-semibold uppercase tracking-wide">{schoolName}</div>
        <h1 className="font-display mt-1 text-2xl font-bold">
          Final Examination Syllabus {yearLabel} — {headingLabel}
        </h1>
      </div>

      {loading ? (
        <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 text-sm text-slate-500 dark:text-[#9AA8C2]">
          <div className="h-7 w-7 animate-spin rounded-full border-2 border-slate-300 border-t-amber-700 dark:border-[#243656] dark:border-t-[#E0B04B]" />
          <span>Loading live {headingLabel} syllabus…</span>
        </div>
      ) : !syllabus || !syllabus.ok ? (
        <div className="mx-auto max-w-lg rounded-2xl border border-dashed border-slate-300 p-8 text-center dark:border-[#243656]">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-[#F2F4F8]">
            Unable to Load Syllabus
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-[#9AA8C2]">
            {syllabus?.error || 'Could not retrieve syllabus entries for this class.'}
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <button
              type="button"
              onClick={onRefresh}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-amber-700 px-4 py-2 text-sm font-semibold text-white dark:bg-[#E0B04B] dark:text-[#140E02]"
            >
              <RefreshCw className="h-4 w-4" aria-hidden="true" />
              <span>Retry</span>
            </button>
            <button
              type="button"
              onClick={onBack}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Classes</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[272px_minmax(0,1fr)] lg:items-start lg:gap-8">
          {/* Left Sticky Summary & Subject Index Rail (Desktop) / Summary Card (Mobile & Tablet) */}
          <aside className="lg:sticky lg:top-20">
            <div className="print-surface rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-[#243656] dark:bg-[#132038]">
              <div className="no-print mb-4 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-700 sm:text-sm dark:border-[#243656] dark:text-[#F2F4F8] dark:hover:border-[#E0B04B]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>All Classes</span>
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={onRefresh}
                    disabled={refreshing}
                    aria-label="Refresh class syllabus"
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:border-amber-700 disabled:opacity-60 dark:border-[#243656] dark:text-[#F2F4F8] dark:hover:border-[#E0B04B]"
                  >
                    <RefreshCw
                      className={`h-4 w-4 text-amber-700 dark:text-[#E0B04B] ${refreshing ? 'animate-spin' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={onToggleTheme}
                    aria-label="Toggle light or dark mode"
                    className="inline-flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:border-amber-700 dark:border-[#243656] dark:text-[#F2F4F8] dark:hover:border-[#E0B04B]"
                  >
                    {isDark ? (
                      <Sun className="h-4 w-4 text-[#E0B04B]" aria-hidden="true" />
                    ) : (
                      <Moon className="h-4 w-4 text-amber-700" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <div className="font-display flex h-12 min-w-[52px] shrink-0 items-center justify-center rounded-xl bg-amber-500/12 px-2.5 text-base font-bold text-amber-800 sm:text-lg dark:bg-[#E0B04B]/15 dark:text-[#F3D58A]">
                  {className}
                </div>
                <div className="min-w-0">
                  <h1 className="font-display truncate text-xl font-bold text-slate-900 sm:text-2xl dark:text-[#F2F4F8]">
                    {headingLabel}
                  </h1>
                  <p className="text-xs text-slate-500 dark:text-[#9AA8C2]">
                    Final Examination {yearLabel}
                  </p>
                </div>
              </div>

              {/* Tabular Stats */}
              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-slate-200 pt-4 dark:border-[#243656]">
                <div>
                  <div className="font-mono-num text-xl font-semibold text-slate-900 dark:text-[#F2F4F8]">
                    {syllabus.stats.subjects}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-[#9AA8C2]">Total Subjects</div>
                </div>
                <div>
                  <div className="font-mono-num text-xl font-semibold text-slate-900 dark:text-[#F2F4F8]">
                    {syllabus.stats.lessons}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-[#9AA8C2]">Total Lessons</div>
                </div>
              </div>

              {/* Desktop Subject Jump Rail */}
              <div className="no-print mt-4 hidden border-t border-slate-200 pt-4 lg:block dark:border-[#243656]">
                <div className="mb-2 text-xs font-semibold text-slate-500 dark:text-[#9AA8C2]">
                  Subjects
                </div>
                <div className="flex flex-col gap-1">
                  <button
                    type="button"
                    onClick={() => setSelectedSubject('')}
                    className={`flex min-h-[38px] w-full cursor-pointer items-center justify-between rounded-lg px-2.5 text-left text-xs font-medium transition-colors ${
                      selectedSubject === ''
                        ? 'bg-amber-500/12 font-semibold text-amber-900 dark:bg-[#E0B04B]/15 dark:text-[#F3D58A]'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-[#9AA8C2] dark:hover:bg-[#192946]'
                    }`}
                  >
                    <span>All Subjects</span>
                    <span className="font-mono-num">{syllabus.stats.lessons}</span>
                  </button>

                  {syllabus.subjects.map((s) => {
                    const active = selectedSubject === s.subject;
                    return (
                      <button
                        key={s.subject}
                        type="button"
                        onClick={() => setSelectedSubject(active ? '' : s.subject)}
                        className={`flex min-h-[38px] w-full cursor-pointer items-center justify-between gap-2 rounded-lg px-2.5 text-left text-xs font-medium transition-colors ${
                          active
                            ? 'bg-amber-500/12 font-semibold text-amber-900 dark:bg-[#E0B04B]/15 dark:text-[#F3D58A]'
                            : 'text-slate-600 hover:bg-slate-100 dark:text-[#9AA8C2] dark:hover:bg-[#192946]'
                        }`}
                      >
                        <span className="truncate">{s.subject}</span>
                        <span className="font-mono-num shrink-0">{s.lessons.length}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="no-print mt-4 grid grid-cols-2 gap-2 border-t border-slate-200 pt-4 lg:grid-cols-1 dark:border-[#243656]">
                <button
                  type="button"
                  onClick={handlePrintClick}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-amber-700 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-800 sm:text-sm dark:bg-[#E0B04B] dark:text-[#140E02] dark:hover:bg-[#F3D58A]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  <span>Download / Print</span>
                </button>
                <button
                  type="button"
                  onClick={toggleAll}
                  className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-700 sm:text-sm dark:border-[#243656] dark:bg-[#192946] dark:text-[#F2F4F8] dark:hover:border-[#E0B04B]"
                >
                  {allExpanded ? (
                    <>
                      <ChevronsDownUp className="h-4 w-4" aria-hidden="true" />
                      <span>Collapse All</span>
                    </>
                  ) : (
                    <>
                      <ChevronsUpDown className="h-4 w-4" aria-hidden="true" />
                      <span>Expand All</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </aside>

          {/* Main Syllabus Area */}
          <div className="min-w-0">
            {/* Search & Subject Select Toolbar */}
            <div className="no-print mb-3 grid grid-cols-1 gap-2.5 sm:grid-cols-[1fr_210px_auto]">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-[#9AA8C2]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search lesson number, topic, or subject…"
                  aria-label="Search class syllabus"
                  className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-700 focus:outline-none dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8] dark:placeholder:text-[#9AA8C2]/70 dark:focus:border-[#E0B04B]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search"
                    className="absolute top-1/2 right-1.5 inline-flex min-h-[36px] min-w-[36px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-[#9AA8C2] dark:hover:text-white"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                aria-label="Filter by subject"
                className="hidden min-h-[44px] w-full cursor-pointer rounded-xl border border-slate-200 bg-white px-3.5 text-sm text-slate-900 focus:border-amber-700 focus:outline-none sm:block dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8] dark:focus:border-[#E0B04B]"
              >
                <option value="">All subjects</option>
                {syllabus.subjects.map((s) => (
                  <option key={s.subject} value={s.subject}>
                    {s.subject}
                  </option>
                ))}
              </select>

              {(query || selectedSubject) && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('');
                    setSelectedSubject('');
                  }}
                  className="min-h-[44px] cursor-pointer whitespace-nowrap rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-amber-700 dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8] dark:hover:border-[#E0B04B]"
                >
                  Clear filters
                </button>
              )}
            </div>

            {/* Mobile & Tablet Horizontal Subject Tabs */}
            <div
              role="tablist"
              aria-label="Filter by subject"
              className="no-scrollbar mb-4 flex gap-2 overflow-x-auto pb-1 lg:hidden"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedSubject === ''}
                onClick={() => setSelectedSubject('')}
                className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                  selectedSubject === ''
                    ? 'border-transparent bg-amber-700 text-white dark:bg-[#E0B04B] dark:text-[#140E02]'
                    : 'border-slate-200 bg-white text-slate-600 dark:border-[#243656] dark:bg-[#132038] dark:text-[#9AA8C2]'
                }`}
              >
                All Subjects
              </button>
              {syllabus.subjects.map((s) => {
                const active = selectedSubject === s.subject;
                return (
                  <button
                    key={s.subject}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedSubject(active ? '' : s.subject)}
                    className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg border px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-transparent bg-amber-700 text-white dark:bg-[#E0B04B] dark:text-[#140E02]'
                        : 'border-slate-200 bg-white text-slate-600 dark:border-[#243656] dark:bg-[#132038] dark:text-[#9AA8C2]'
                    }`}
                  >
                    {s.subject}
                  </button>
                );
              })}
            </div>

            <div className="no-print mb-3 text-xs text-slate-500 sm:text-sm dark:text-[#9AA8C2]">
              <span className="font-mono-num">{shownLessonCount}</span> of{' '}
              <span className="font-mono-num">{syllabus.stats.lessons}</span> lessons shown
            </div>

            {/* Subject Accordions */}
            {filteredSubjects.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-[#243656]">
                <p className="text-sm text-slate-600 dark:text-[#9AA8C2]">
                  {syllabus.stats.lessons > 0
                    ? 'No lessons match your search or selected subject.'
                    : 'No syllabus entries found for this class.'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredSubjects.map((subj) => {
                  const isOpen = openSubjects[subj.subject] !== false;
                  return (
                    <div
                      key={subj.subject}
                      className="print-surface overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-[#243656] dark:bg-[#132038]"
                    >
                      <button
                        type="button"
                        onClick={() => toggleOne(subj.subject)}
                        aria-expanded={isOpen}
                        className="print-heading flex min-h-[60px] w-full cursor-pointer items-center justify-between gap-4 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 sm:px-5 sm:py-4 dark:hover:bg-[#192946]"
                      >
                        <div className="min-w-0">
                          <h2 className="font-display text-lg font-bold text-slate-900 sm:text-xl dark:text-[#F2F4F8]">
                            {subj.subject}
                          </h2>
                          <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 sm:text-sm dark:text-[#9AA8C2]">
                            {subj.teacher && (
                              <>
                                <span>{subj.teacher}</span>
                                <span aria-hidden="true">·</span>
                              </>
                            )}
                            <span>
                              <span className="font-mono-num">{subj.lessons.length}</span>{' '}
                              {subj.lessons.length === 1 ? 'lesson' : 'lessons'}
                            </span>
                          </div>
                        </div>

                        <ChevronDown
                          className={`no-print h-5 w-5 shrink-0 text-slate-400 transition-transform duration-150 dark:text-[#9AA8C2] ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      {isOpen && (
                        <div className="border-t border-slate-200 dark:border-[#243656]">
                          <div className="grid grid-cols-[84px_minmax(0,1fr)] gap-3 border-b border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold text-slate-500 sm:grid-cols-[108px_minmax(0,1fr)] sm:gap-4 sm:px-5 dark:border-[#243656] dark:bg-[#192946]/60 dark:text-[#9AA8C2]">
                            <span>Lesson No.</span>
                            <span>Lesson Details</span>
                          </div>

                          <div className="divide-y divide-slate-200 dark:divide-[#243656]">
                            {subj.lessons.map((lesson, idx) => (
                              <div
                                key={`${subj.subject}-${lesson.no}-${idx}`}
                                className="print-row grid grid-cols-[84px_minmax(0,1fr)] items-baseline gap-3 px-4 py-3 text-sm sm:grid-cols-[108px_minmax(0,1fr)] sm:gap-4 sm:px-5 sm:py-3.5"
                              >
                                <span className="font-mono-num text-xs font-semibold text-amber-800 sm:text-sm dark:text-[#E0B04B]">
                                  {lesson.no || '—'}
                                </span>
                                <span className="break-words leading-relaxed text-slate-800 dark:text-[#F2F4F8]">
                                  {lesson.detail}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Mobile Bottom Back Button */}
            <div className="no-print mt-6 lg:hidden">
              <button
                type="button"
                onClick={onBack}
                className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-amber-700 dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8]"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to All Classes</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

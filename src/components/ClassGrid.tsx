import { useMemo, useState, type RefObject } from 'react';
import { ArrowRight, Code2, Moon, Search, Sun, X } from 'lucide-react';
import type { ClassItem, SchoolLevel } from '../types/syllabus';
import { SCHOOL_INFO, searchAcrossAllClasses } from '../data/syllabusData';

interface ClassGridProps {
  classes: ClassItem[];
  isDark: boolean;
  onToggleTheme: () => void;
  onSelectClass: (className: string, prefillQuery?: string) => void;
  onOpenAppsScript: () => void;
  searchInputRef: RefObject<HTMLInputElement | null>;
  isUsingLiveSource: boolean;
}

const LEVEL_OPTIONS: SchoolLevel[] = ['All', 'Primary', 'Middle', 'Secondary', 'Senior Secondary'];

function formatClassHeading(name: string) {
  return /^(nursery|lkg|ukg)$/i.test(name) ? name : `Class ${name}`;
}

export function ClassGrid({
  classes,
  isDark,
  onToggleTheme,
  onSelectClass,
  onOpenAppsScript,
  searchInputRef,
  isUsingLiveSource,
}: ClassGridProps) {
  const [levelFilter, setLevelFilter] = useState<SchoolLevel>('All');
  const [globalQuery, setGlobalQuery] = useState('');

  const filteredClasses = useMemo(() => {
    if (levelFilter === 'All') return classes;
    return classes.filter((c) => c.level === levelFilter);
  }, [classes, levelFilter]);

  const globalHits = useMemo(() => {
    if (!globalQuery.trim()) return [];
    return searchAcrossAllClasses(globalQuery).slice(0, 24);
  }, [globalQuery]);

  const showLevelTabs = classes.some((c) => Boolean(c.level));

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
      {/* Hero + Workspace Controls */}
      <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end dark:border-[#243656]">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-amber-800 sm:text-sm dark:text-[#E0B04B]">
            {SCHOOL_INFO.name}
            <span aria-hidden="true"> · </span>
            Academic Year 2026
          </p>
          <h1 className="font-display text-balance mt-2.5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl dark:text-[#F2F4F8]">
            Explore the Final Examination Syllabus
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-[#9AA8C2]">
            Select your class to view examination subjects, teacher assignments, and lesson breakdowns on mobile, tablet, or desktop.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleTheme}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-700 sm:text-sm dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8] dark:hover:border-[#E0B04B]"
          >
            {isDark ? (
              <>
                <Sun className="h-4 w-4 text-[#E0B04B]" aria-hidden="true" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-amber-700" aria-hidden="true" />
                <span>Dark Mode</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenAppsScript}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-amber-700 sm:text-sm dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8] dark:hover:border-[#E0B04B]"
          >
            <Code2 className="h-4 w-4 text-amber-700 dark:text-[#E0B04B]" aria-hidden="true" />
            <span>Apps Script HTML</span>
          </button>
        </div>
      </div>

      {/* Search & Level Filter Bar */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-md">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-[#9AA8C2]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            type="search"
            value={globalQuery}
            onChange={(e) => setGlobalQuery(e.target.value)}
            placeholder="Search any lesson, topic, or subject across classes…"
            aria-label="Search across all classes"
            className="min-h-[44px] w-full rounded-xl border border-slate-200 bg-white py-2.5 pr-10 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-700 focus:outline-none dark:border-[#243656] dark:bg-[#132038] dark:text-[#F2F4F8] dark:placeholder:text-[#9AA8C2]/70 dark:focus:border-[#E0B04B]"
          />
          {globalQuery && (
            <button
              type="button"
              onClick={() => setGlobalQuery('')}
              aria-label="Clear search"
              className="absolute top-1/2 right-1.5 inline-flex min-h-[36px] min-w-[36px] -translate-y-1/2 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:text-slate-900 dark:text-[#9AA8C2] dark:hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {showLevelTabs && !globalQuery.trim() && (
          <div
            role="tablist"
            aria-label="Filter classes by school level"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-xl border border-slate-200 bg-slate-100/80 p-1 dark:border-[#243656] dark:bg-[#132038]"
          >
            {LEVEL_OPTIONS.map((lvl) => {
              const active = levelFilter === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setLevelFilter(lvl)}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                    active
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-[#E0B04B] dark:text-[#140E02]'
                      : 'text-slate-600 hover:text-slate-900 dark:text-[#9AA8C2] dark:hover:text-white'
                  }`}
                >
                  {lvl}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Global Search Results Mode */}
      {globalQuery.trim() ? (
        <div className="mt-6">
          <div className="mb-3 flex items-center justify-between text-xs text-slate-500 sm:text-sm dark:text-[#9AA8C2]">
            <span>
              {globalHits.length === 0
                ? 'No matching lessons found across classes.'
                : `Showing ${globalHits.length}${globalHits.length === 24 ? '+' : ''} matching syllabus entries`}
            </span>
            {isUsingLiveSource && (
              <span>Searching cached class directory</span>
            )}
          </div>

          {globalHits.length > 0 ? (
            <div className="divide-y divide-slate-200 overflow-hidden rounded-2xl border border-slate-200 bg-white dark:divide-[#243656] dark:border-[#243656] dark:bg-[#132038]">
              {globalHits.map((hit, idx) => (
                <button
                  key={`${hit.className}-${hit.subject}-${hit.lessonNo}-${idx}`}
                  type="button"
                  onClick={() => onSelectClass(hit.className, globalQuery)}
                  className="flex min-h-[56px] w-full cursor-pointer flex-col gap-1.5 px-4 py-3.5 text-left transition-colors hover:bg-slate-50 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 dark:hover:bg-[#192946]"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-[#9AA8C2]">
                      <span className="font-semibold text-amber-800 dark:text-[#E0B04B]">
                        {formatClassHeading(hit.className)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{hit.subject}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{hit.lessonNo}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-slate-900 dark:text-[#F2F4F8]">
                      {hit.detail}
                    </p>
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-amber-800 dark:text-[#E0B04B]">
                    Open Class
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center dark:border-[#243656]">
              <p className="text-sm text-slate-600 dark:text-[#9AA8C2]">
                No syllabus entries matched “{globalQuery}”. Try another topic or select a class below.
              </p>
            </div>
          )}
        </div>
      ) : (
        /* Responsive Class Grid: 2 cols mobile, 3-4 cols tablet, 5 cols desktop */
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 md:grid-cols-4 lg:grid-cols-5">
          {filteredClasses.map((c) => {
            const hasCounts = typeof c.subjectCount === 'number' && typeof c.lessonCount === 'number';
            return (
              <button
                key={c.name}
                type="button"
                onClick={() => onSelectClass(c.name)}
                className="group flex min-h-[136px] cursor-pointer flex-col items-start justify-between rounded-2xl border border-slate-200 bg-white p-4 text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:min-h-[152px] sm:p-5 dark:border-[#243656] dark:bg-[#132038] dark:hover:border-[#E0B04B]"
              >
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-display flex h-11 min-w-[52px] items-center justify-center rounded-xl bg-amber-500/12 px-2.5 text-sm font-bold text-amber-800 sm:text-base dark:bg-[#E0B04B]/15 dark:text-[#F3D58A]">
                    {c.name}
                  </span>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-slate-400 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:text-amber-700 dark:text-[#9AA8C2] dark:group-hover:text-[#E0B04B]"
                    aria-hidden="true"
                  />
                </div>

                <div className="mt-4 w-full">
                  <div className="font-display text-base font-bold text-slate-900 sm:text-lg dark:text-[#F2F4F8]">
                    {formatClassHeading(c.name)}
                  </div>
                  <div className="mt-1 text-xs text-slate-500 dark:text-[#9AA8C2]">
                    {hasCounts ? (
                      <>
                        <span className="font-mono-num">{c.subjectCount}</span> Subjects
                        <span aria-hidden="true"> · </span>
                        <span className="font-mono-num">{c.lessonCount}</span> Lessons
                      </>
                    ) : (
                      'View Syllabus'
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { ClassGrid } from './components/ClassGrid';
import { SyllabusDetail } from './components/SyllabusDetail';
import {
  SCHOOL_INFO,
  fetchLiveAppData,
  fetchLiveClassSyllabus,
} from './data/syllabusData';
import type { AppConfig, ClassItem, ClassSyllabusResponse } from './types/syllabus';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [classes, setClasses] = useState<ClassItem[]>([]);
  const [config, setConfig] = useState<AppConfig | undefined>(undefined);
  const [loadingHome, setLoadingHome] = useState(true);
  const [refreshingHome, setRefreshingHome] = useState(false);
  const [homeError, setHomeError] = useState<string | null>(null);

  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [prefillQuery, setPrefillQuery] = useState('');
  const [syllabusData, setSyllabusData] = useState<ClassSyllabusResponse | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);
  const [refreshingDetail, setRefreshingDetail] = useState(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const requestTokenRef = useRef(0);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const loadClasses = useCallback(async (refresh = false) => {
    if (refresh) {
      setRefreshingHome(true);
    } else {
      setLoadingHome(true);
    }
    setHomeError(null);

    try {
      const data = await fetchLiveAppData({ refresh });
      if (!data.ok || !Array.isArray(data.classes)) {
        throw new Error(data.error || 'Could not load class list.');
      }
      setClasses(data.classes);
      setConfig(data.config);
    } catch (err) {
      setHomeError(err instanceof Error ? err.message : 'Unable to load classes.');
    } finally {
      setLoadingHome(false);
      setRefreshingHome(false);
    }
  }, []);

  useEffect(() => {
    void loadClasses(false);
  }, [loadClasses]);

  const loadClassSyllabus = useCallback(async (className: string, refresh = false) => {
    const token = ++requestTokenRef.current;
    if (refresh) {
      setRefreshingDetail(true);
    } else {
      setLoadingDetail(true);
      setSyllabusData(null);
    }

    try {
      const data = await fetchLiveClassSyllabus(className, { refresh });
      if (token !== requestTokenRef.current) return;
      setSyllabusData(data);
    } catch (err) {
      if (token !== requestTokenRef.current) return;
      setSyllabusData({
        ok: false,
        error: err instanceof Error ? err.message : 'Unable to load syllabus.',
        stats: { subjects: 0, lessons: 0 },
        subjects: [],
      });
    } finally {
      if (token === requestTokenRef.current) {
        setLoadingDetail(false);
        setRefreshingDetail(false);
      }
    }
  }, []);

  const handleSelectClass = useCallback(
    (className: string, queryFromGlobal = '') => {
      setSelectedClass(className);
      setPrefillQuery(queryFromGlobal);
      window.scrollTo({ top: 0, behavior: 'auto' });
      void loadClassSyllabus(className, false);
    },
    [loadClassSyllabus]
  );

  const handleGoHome = useCallback(() => {
    requestTokenRef.current++;
    setSelectedClass(null);
    setPrefillQuery('');
    setSyllabusData(null);
    setLoadingDetail(false);
    setRefreshingDetail(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleFocusSearch = useCallback(() => {
    if (selectedClass !== null) {
      handleGoHome();
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 60);
    } else {
      searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      searchInputRef.current?.focus();
    }
  }, [selectedClass, handleGoHome]);

  const handlePrint = useCallback(() => {
    setTimeout(() => {
      window.print();
    }, 50);
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900 dark:bg-[#0B1426] dark:text-[#F2F4F8]">
      <TopBar
        isDetailView={selectedClass !== null}
        onGoHome={handleGoHome}
        onFocusSearch={handleFocusSearch}
        onPrint={handlePrint}
      />

      <main className="flex-1">
        {selectedClass === null ? (
          <ClassGrid
            classes={classes}
            config={config}
            loading={loadingHome}
            refreshing={refreshingHome}
            error={homeError}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onRefresh={() => void loadClasses(true)}
            onSelectClass={handleSelectClass}
            searchInputRef={searchInputRef}
          />
        ) : (
          <SyllabusDetail
            className={selectedClass}
            config={config}
            syllabus={syllabusData}
            loading={loadingDetail}
            refreshing={refreshingDetail}
            initialQuery={prefillQuery}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onRefresh={() => void loadClassSyllabus(selectedClass, true)}
            onBack={handleGoHome}
            onPrint={handlePrint}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 py-6 text-center text-xs text-slate-500 sm:text-sm dark:border-[#243656] dark:text-[#9AA8C2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          &copy; {config?.year || '2026'} {config?.school || SCHOOL_INFO.name}
          <span aria-hidden="true"> · </span>
          {config?.subtitle || 'Final Examination Syllabus Portal'}
        </div>
      </footer>
    </div>
  );
}

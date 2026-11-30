/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { TopBar } from './components/TopBar';
import { ClassGrid } from './components/ClassGrid';
import { SyllabusDetail } from './components/SyllabusDetail';
import { AppsScriptModal } from './components/AppsScriptModal';
import {
  SCHOOL_INFO,
  getBuiltInClassSyllabus,
  getBuiltInClasses,
} from './data/syllabusData';
import type { AppDataResponse, ClassItem, ClassSyllabusResponse } from './types/syllabus';

export default function App() {
  const [isDark, setIsDark] = useState(true);
  const [classes, setClasses] = useState<ClassItem[]>(() => getBuiltInClasses());
  const [selectedClass, setSelectedClass] = useState<string | null>(null);
  const [prefillQuery, setPrefillQuery] = useState('');
  const [syllabusData, setSyllabusData] = useState<ClassSyllabusResponse | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const [appsScriptModalOpen, setAppsScriptModalOpen] = useState(false);
  const [liveEndpointUrl, setLiveEndpointUrl] = useState('');
  const [endpointError, setEndpointError] = useState<string | null>(null);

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

  const loadLiveClasses = useCallback(async (endpoint: string) => {
    setEndpointError(null);
    try {
      const separator = endpoint.includes('?') ? '&' : '?';
      const res = await fetch(`${endpoint}${separator}format=json`);
      const contentType = res.headers.get('content-type') || '';
      if (!res.ok || !contentType.includes('application/json')) {
        throw new Error(
          'This endpoint returned HTML instead of JSON. Add the Code.gs JSON bridge first or use the built-in syllabus view.'
        );
      }
      const data = (await res.json()) as AppDataResponse;
      if (!data.ok || !Array.isArray(data.classes)) {
        throw new Error(data.error || 'Invalid class data returned by Apps Script.');
      }
      setClasses(data.classes);
      setLiveEndpointUrl(endpoint);
      setAppsScriptModalOpen(false);
    } catch (err) {
      setEndpointError(err instanceof Error ? err.message : 'Unable to reach Apps Script endpoint.');
    }
  }, []);

  const handleSaveEndpointUrl = (url: string) => {
    if (!url) {
      setLiveEndpointUrl('');
      setEndpointError(null);
      setClasses(getBuiltInClasses());
      setAppsScriptModalOpen(false);
      return;
    }
    void loadLiveClasses(url);
  };

  const handleSelectClass = useCallback(
    async (className: string, queryFromGlobal = '') => {
      const token = ++requestTokenRef.current;
      setSelectedClass(className);
      setPrefillQuery(queryFromGlobal);
      window.scrollTo({ top: 0, behavior: 'auto' });

      if (!liveEndpointUrl) {
        setLoadingDetail(false);
        setSyllabusData(getBuiltInClassSyllabus(className));
        return;
      }

      setLoadingDetail(true);
      setSyllabusData(null);
      try {
        const separator = liveEndpointUrl.includes('?') ? '&' : '?';
        const res = await fetch(
          `${liveEndpointUrl}${separator}format=json&className=${encodeURIComponent(className)}`
        );
        const data = (await res.json()) as ClassSyllabusResponse;
        if (token !== requestTokenRef.current) return;
        setSyllabusData(data);
      } catch {
        if (token !== requestTokenRef.current) return;
        setSyllabusData({
          ok: false,
          error: 'Network error while fetching syllabus from Apps Script.',
          stats: { subjects: 0, lessons: 0 },
          subjects: [],
        });
      } finally {
        if (token === requestTokenRef.current) {
          setLoadingDetail(false);
        }
      }
    },
    [liveEndpointUrl]
  );

  const handleGoHome = useCallback(() => {
    requestTokenRef.current++;
    setSelectedClass(null);
    setPrefillQuery('');
    setSyllabusData(null);
    setLoadingDetail(false);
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
        onOpenAppsScript={() => setAppsScriptModalOpen(true)}
        onPrint={handlePrint}
      />

      <main className="flex-1">
        {selectedClass === null ? (
          <ClassGrid
            classes={classes}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onSelectClass={handleSelectClass}
            onOpenAppsScript={() => setAppsScriptModalOpen(true)}
            searchInputRef={searchInputRef}
            isUsingLiveSource={Boolean(liveEndpointUrl)}
          />
        ) : (
          <SyllabusDetail
            className={selectedClass}
            syllabus={syllabusData}
            loading={loadingDetail}
            initialQuery={prefillQuery}
            isDark={isDark}
            onToggleTheme={() => setIsDark((prev) => !prev)}
            onBack={handleGoHome}
            onPrint={handlePrint}
          />
        )}
      </main>

      <footer className="no-print border-t border-slate-200 py-6 text-center text-xs text-slate-500 sm:text-sm dark:border-[#243656] dark:text-[#9AA8C2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          &copy; 2026 {SCHOOL_INFO.name}
          <span aria-hidden="true"> · </span>
          Final Examination Syllabus Portal
        </div>
      </footer>

      <AppsScriptModal
        open={appsScriptModalOpen}
        onClose={() => setAppsScriptModalOpen(false)}
        liveEndpointUrl={liveEndpointUrl}
        onSaveEndpointUrl={handleSaveEndpointUrl}
        endpointError={endpointError}
      />
    </div>
  );
}

import { useState } from 'react';
import { Menu, Printer, Search, X } from 'lucide-react';

interface TopBarProps {
  isDetailView: boolean;
  onGoHome: () => void;
  onFocusSearch: () => void;
  onOpenAppsScript: () => void;
  onPrint: () => void;
}

export function TopBar({
  isDetailView,
  onGoHome,
  onFocusSearch,
  onOpenAppsScript,
  onPrint,
}: TopBarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="no-print sticky top-0 z-30 border-b border-slate-200/90 bg-slate-50/90 backdrop-blur-md dark:border-[#243656] dark:bg-[#0B1426]/90">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={onGoHome}
          className="font-display min-h-[44px] shrink-0 cursor-pointer whitespace-nowrap text-left text-base font-bold tracking-tight text-slate-900 transition-colors hover:text-amber-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:text-lg dark:text-[#F2F4F8] dark:hover:text-[#E0B04B]"
        >
          OMEGA SYLLABUS 2026
        </button>

        {/* Zone 2: Concise single-line desktop/tablet links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          <button
            type="button"
            onClick={onGoHome}
            className="min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-slate-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:text-[#9AA8C2] dark:hover:text-white"
          >
            Classes
          </button>
          <button
            type="button"
            onClick={onFocusSearch}
            className="min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-slate-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:text-[#9AA8C2] dark:hover:text-white"
          >
            Search
          </button>
          <button
            type="button"
            onClick={onOpenAppsScript}
            className="min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap text-sm font-medium text-slate-600 underline-offset-4 transition-colors hover:text-slate-950 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 dark:text-[#9AA8C2] dark:hover:text-white"
          >
            Apps Script
          </button>
        </nav>

        {/* Zone 3: Single Primary Action + Mobile Menu Trigger */}
        <div className="flex shrink-0 items-center gap-2">
          {isDetailView ? (
            <button
              type="button"
              onClick={onPrint}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-amber-700 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-amber-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:text-sm dark:bg-[#E0B04B] dark:text-[#140E02] dark:hover:bg-[#F3D58A]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              <span>Print Syllabus</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onFocusSearch}
              className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 sm:text-sm dark:bg-[#E0B04B] dark:text-[#140E02] dark:hover:bg-[#F3D58A]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span>Find Lesson</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:border-slate-300 md:hidden dark:border-[#243656] dark:text-[#F2F4F8]"
          >
            {mobileMenuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-slate-50 px-4 py-3 md:hidden dark:border-[#243656] dark:bg-[#0B1426]">
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleNavClick(onGoHome)}
              className="flex min-h-[44px] w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-[#F2F4F8] dark:hover:bg-[#192946]"
            >
              All Classes
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onFocusSearch)}
              className="flex min-h-[44px] w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-[#F2F4F8] dark:hover:bg-[#192946]"
            >
              Search Lessons
            </button>
            <button
              type="button"
              onClick={() => handleNavClick(onOpenAppsScript)}
              className="flex min-h-[44px] w-full cursor-pointer items-center rounded-lg px-3 text-left text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-[#F2F4F8] dark:hover:bg-[#192946]"
            >
              Apps Script Responsive Code
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

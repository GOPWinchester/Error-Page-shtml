import { useEffect, useMemo, useState } from 'react';
import { Archive, List, X } from 'lucide-react';
import {
  DEFAULT_STUDIO_CONFIG,
  ERROR_PAGES,
  PageCopyOverride,
  StudioConfig,
} from './data/errorPages';
import {
  generateCpanelReadme,
  generateErrorPageHtml,
  generateHtaccessSnippet,
} from './utils/htmlGenerator';
import { createZipBlob } from './utils/zipBuilder';
import { CategoryFilter, ErrorSidebar } from './components/ErrorSidebar';
import { PreviewStage, StageMode, ViewportMode } from './components/PreviewStage';
import { CustomizePanel } from './components/CustomizePanel';
import { CpanelGuideModal } from './components/CpanelGuideModal';

const STORAGE_CONFIG_KEY = 'cpanel_error_studio_config_v1';
const STORAGE_OVERRIDES_KEY = 'cpanel_error_studio_overrides_v1';

function loadStoredConfig(): StudioConfig {
  try {
    const raw = localStorage.getItem(STORAGE_CONFIG_KEY);
    if (!raw) return DEFAULT_STUDIO_CONFIG;
    const parsed = JSON.parse(raw) as Partial<StudioConfig>;
    return {
      ...DEFAULT_STUDIO_CONFIG,
      ...parsed,
      enabledSsi: {
        ...DEFAULT_STUDIO_CONFIG.enabledSsi,
        ...(parsed.enabledSsi ?? {}),
      },
    };
  } catch {
    return DEFAULT_STUDIO_CONFIG;
  }
}

function loadStoredOverrides(): Record<number, PageCopyOverride> {
  try {
    const raw = localStorage.getItem(STORAGE_OVERRIDES_KEY);
    if (!raw) return {};
    return JSON.parse(raw) as Record<number, PageCopyOverride>;
  } catch {
    return {};
  }
}

function triggerFileDownload(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export default function App() {
  const [selectedCode, setSelectedCode] = useState<number>(404);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('all');
  const [stageMode, setStageMode] = useState<StageMode>('preview');
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');
  const [simulateSsi, setSimulateSsi] = useState<boolean>(true);
  const [isCustomizeOpen, setIsCustomizeOpen] = useState<boolean>(false);
  const [isMobileListOpen, setIsMobileListOpen] = useState<boolean>(false);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [zipFeedback, setZipFeedback] = useState<boolean>(false);

  const [config, setConfig] = useState<StudioConfig>(loadStoredConfig);
  const [overrides, setOverrides] =
    useState<Record<number, PageCopyOverride>>(loadStoredOverrides);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CONFIG_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors
    }
  }, [config]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_OVERRIDES_KEY, JSON.stringify(overrides));
    } catch {
      // Ignore storage quota errors
    }
  }, [overrides]);

  const count4xx = useMemo(
    () => ERROR_PAGES.filter((p) => p.category === '4xx').length,
    []
  );
  const count5xx = useMemo(
    () => ERROR_PAGES.filter((p) => p.category === '5xx').length,
    []
  );

  const filteredPages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ERROR_PAGES.filter((page) => {
      if (categoryFilter !== 'all' && page.category !== categoryFilter) {
        return false;
      }
      if (!q) return true;
      return (
        String(page.code).includes(q) ||
        page.persianTitle.toLowerCase().includes(q) ||
        page.englishName.toLowerCase().includes(q) ||
        page.slogan.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, categoryFilter]);

  const currentPage = useMemo(
    () => ERROR_PAGES.find((p) => p.code === selectedCode) ?? ERROR_PAGES[4],
    [selectedCode]
  );

  const currentOverride = overrides[currentPage.code] ?? {};

  const editedCodes = useMemo(() => {
    const set = new Set<number>();
    for (const [key, val] of Object.entries(overrides)) {
      if (
        val &&
        (val.persianTitle || val.slogan || val.description || val.primaryCtaLabel)
      ) {
        set.add(Number(key));
      }
    }
    return set;
  }, [overrides]);

  const exportHtml = useMemo(
    () =>
      generateErrorPageHtml(currentPage, config, {
        simulateSsi: false,
        override: currentOverride,
      }),
    [currentPage, config, currentOverride]
  );

  const previewHtml = useMemo(
    () =>
      generateErrorPageHtml(currentPage, config, {
        simulateSsi,
        override: currentOverride,
      }),
    [currentPage, config, simulateSsi, currentOverride]
  );

  const activeSsiCount = useMemo(
    () => Object.values(config.enabledSsi).filter(Boolean).length,
    [config.enabledSsi]
  );

  const handleCopyHtml = async () => {
    try {
      await navigator.clipboard.writeText(exportHtml);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback for restricted clipboard contexts
      const area = document.createElement('textarea');
      area.value = exportHtml;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleDownloadSingle = () => {
    const blob = new Blob([exportHtml], { type: 'text/html;charset=utf-8' });
    triggerFileDownload(blob, `${currentPage.code}.shtml`);
  };

  const handleDownloadAllZip = () => {
    const entries = [
      ...ERROR_PAGES.map((page) => ({
        name: `${page.code}.shtml`,
        content: generateErrorPageHtml(page, config, {
          simulateSsi: false,
          override: overrides[page.code],
        }),
      })),
      {
        name: 'htaccess-error-pages.txt',
        content: generateHtaccessSnippet('shtml'),
      },
      {
        name: 'README-cPanel.txt',
        content: generateCpanelReadme('shtml'),
      },
    ];
    const zipBlob = createZipBlob(entries);
    triggerFileDownload(zipBlob, 'cpanel-error-pages-30-fa.zip');
    setZipFeedback(true);
    setTimeout(() => setZipFeedback(false), 2400);
  };

  const handleUpdateOverride = (code: number, patch: PageCopyOverride) => {
    setOverrides((prev) => ({ ...prev, [code]: patch }));
  };

  const handleResetOverride = (code: number) => {
    setOverrides((prev) => {
      const next = { ...prev };
      delete next[code];
      return next;
    });
  };

  const handleResetAllConfig = () => {
    setConfig(DEFAULT_STUDIO_CONFIG);
    setOverrides({});
  };

  return (
    <div className="h-screen flex flex-col bg-[#F8F7FA] text-[#1E162B] overflow-hidden">
      {/* Top Bar Contract: 3 clean zones (Brand — Nav Links — 1 Primary Action) */}
      <header className="h-14 px-3 sm:px-4 lg:px-6 bg-white border-b border-[#E8E2EE] flex items-center justify-between gap-3 md:gap-8 shrink-0 z-20">
        {/* Zone 1: Single-element Brand Wordmark */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0 shrink-0">
          <button
            type="button"
            onClick={() => setIsMobileListOpen(true)}
            aria-label="باز کردن فهرست ۳۰ صفحه خطا"
            className="lg:hidden p-2 -mr-1 rounded-lg text-[#4A3B5E] hover:bg-[#F3EFF7] transition-colors"
          >
            <List className="w-5 h-5" aria-hidden="true" />
          </button>
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setSelectedCode(404);
              setStageMode('preview');
            }}
            className="text-sm sm:text-base font-extrabold tracking-tight text-[#6E247C] whitespace-nowrap shrink-0"
          >
            صفحات خطای سی‌پنل
          </a>
        </div>

        {/* Zone 2: Clean Single-Line Nav Links */}
        <nav
          aria-label="ناوبری اصلی"
          className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5A4B70]"
        >
          <button
            type="button"
            onClick={() => setStageMode('preview')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              stageMode === 'preview'
                ? 'border-[#6E247C] text-[#6E247C] font-bold'
                : 'border-transparent hover:text-[#1E162B]'
            }`}
          >
            پیش‌نمایش زنده
          </button>
          <button
            type="button"
            onClick={() => setStageMode('code')}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              stageMode === 'code'
                ? 'border-[#6E247C] text-[#6E247C] font-bold'
                : 'border-transparent hover:text-[#1E162B]'
            }`}
          >
            کد تک‌فایل HTML
          </button>
          <button
            type="button"
            onClick={() => setIsCustomizeOpen((v) => !v)}
            className={`py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 ${
              isCustomizeOpen
                ? 'border-[#6E247C] text-[#6E247C] font-bold'
                : 'border-transparent hover:text-[#1E162B]'
            }`}
          >
            شخصی‌سازی
          </button>
          <button
            type="button"
            onClick={() => setIsGuideOpen(true)}
            className="py-1 whitespace-nowrap shrink-0 transition-colors border-b-2 border-transparent hover:text-[#1E162B]"
          >
            راهنمای سی‌پنل
          </button>
        </nav>

        {/* Zone 3: 1 Primary Action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={handleDownloadAllZip}
            className="inline-flex items-center gap-1.5 sm:gap-2 h-9 px-3 sm:px-4 rounded-lg bg-[#6E247C] hover:bg-[#581B64] text-white text-xs font-bold transition-colors whitespace-nowrap shrink-0"
          >
            <Archive className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="sm:hidden">
              {zipFeedback ? 'آماده شد ✓' : 'دانلود ZIP (۳۰)'}
            </span>
            <span className="hidden sm:inline">
              {zipFeedback ? 'فایل ZIP آماده شد ✓' : 'دانلود همه ۳۰ صفحه (ZIP)'}
            </span>
          </button>
        </div>
      </header>

      {/* Main Studio Body */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        {/* Desktop Sidebar (30 Error Pages) */}
        <div className="hidden lg:block w-[276px] shrink-0 h-full">
          <ErrorSidebar
            pages={filteredPages}
            totalCount={ERROR_PAGES.length}
            count4xx={count4xx}
            count5xx={count5xx}
            selectedCode={currentPage.code}
            searchQuery={searchQuery}
            categoryFilter={categoryFilter}
            editedCodes={editedCodes}
            onSelectCode={(code) => {
              setSelectedCode(code);
              setCopied(false);
            }}
            onSearchChange={setSearchQuery}
            onCategoryChange={setCategoryFilter}
          />
        </div>

        {/* Mobile Drawer for 30 Error Pages */}
        {isMobileListOpen && (
          <div
            className="lg:hidden fixed inset-0 z-40 flex bg-[#190E2E]/50"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsMobileListOpen(false);
            }}
          >
            <div className="w-[300px] max-w-[85vw] h-full bg-white shadow-xl flex flex-col">
              <div className="h-12 px-4 border-b border-[#EFEAF4] flex items-center justify-between">
                <span className="text-sm font-bold text-[#1E162B]">
                  انتخاب کد خطا (۳۰ صفحه)
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileListOpen(false)}
                  aria-label="بستن فهرست خطاها"
                  className="p-1.5 rounded-md text-[#6D5F80] hover:bg-[#F3EFF7]"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex-1 min-h-0">
                <ErrorSidebar
                  pages={filteredPages}
                  totalCount={ERROR_PAGES.length}
                  count4xx={count4xx}
                  count5xx={count5xx}
                  selectedCode={currentPage.code}
                  searchQuery={searchQuery}
                  categoryFilter={categoryFilter}
                  editedCodes={editedCodes}
                  onSelectCode={(code) => {
                    setSelectedCode(code);
                    setCopied(false);
                    setIsMobileListOpen(false);
                  }}
                  onSearchChange={setSearchQuery}
                  onCategoryChange={setCategoryFilter}
                />
              </div>
            </div>
          </div>
        )}

        {/* Center Preview & Code Stage */}
        <PreviewStage
          page={currentPage}
          previewHtml={previewHtml}
          exportHtml={exportHtml}
          stageMode={stageMode}
          viewportMode={viewportMode}
          simulateSsi={simulateSsi}
          copied={copied}
          isCustomizeOpen={isCustomizeOpen}
          activeSsiCount={activeSsiCount}
          onStageModeChange={setStageMode}
          onViewportModeChange={setViewportMode}
          onSimulateSsiChange={setSimulateSsi}
          onCopyHtml={handleCopyHtml}
          onDownloadSingle={handleDownloadSingle}
          onToggleCustomize={() => setIsCustomizeOpen((v) => !v)}
        />

        {/* Customize Panel (Desktop Side Column / Mobile Overlay) */}
        {isCustomizeOpen && (
          <>
            <div className="hidden xl:block w-[330px] shrink-0 h-full">
              <CustomizePanel
                config={config}
                currentPage={currentPage}
                currentOverride={currentOverride}
                onUpdateConfig={setConfig}
                onUpdateOverride={handleUpdateOverride}
                onResetOverride={handleResetOverride}
                onResetAllConfig={handleResetAllConfig}
                onClose={() => setIsCustomizeOpen(false)}
              />
            </div>
            <div
              className="xl:hidden fixed inset-0 z-40 flex justify-end bg-[#190E2E]/45"
              onClick={(e) => {
                if (e.target === e.currentTarget) setIsCustomizeOpen(false);
              }}
            >
              <div className="w-[340px] max-w-[90vw] h-full shadow-xl">
                <CustomizePanel
                  config={config}
                  currentPage={currentPage}
                  currentOverride={currentOverride}
                  onUpdateConfig={setConfig}
                  onUpdateOverride={handleUpdateOverride}
                  onResetOverride={handleResetOverride}
                  onResetAllConfig={handleResetAllConfig}
                  onClose={() => setIsCustomizeOpen(false)}
                />
              </div>
            </div>
          </>
        )}
      </div>

      {/* cPanel Installation Guide Modal */}
      <CpanelGuideModal open={isGuideOpen} onClose={() => setIsGuideOpen(false)} />
    </div>
  );
}

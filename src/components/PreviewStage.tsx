import {
  Check,
  Code2,
  Copy,
  Download,
  Eye,
  Monitor,
  SlidersHorizontal,
  Smartphone,
} from 'lucide-react';
import { ErrorPageSpec } from '../data/errorPages';
import { formatBytesKb } from '../utils/htmlGenerator';

export type StageMode = 'preview' | 'code';
export type ViewportMode = 'desktop' | 'mobile';

interface PreviewStageProps {
  page: ErrorPageSpec;
  previewHtml: string;
  exportHtml: string;
  stageMode: StageMode;
  viewportMode: ViewportMode;
  simulateSsi: boolean;
  copied: boolean;
  isCustomizeOpen: boolean;
  activeSsiCount: number;
  onStageModeChange: (mode: StageMode) => void;
  onViewportModeChange: (mode: ViewportMode) => void;
  onSimulateSsiChange: (val: boolean) => void;
  onCopyHtml: () => void;
  onDownloadSingle: () => void;
  onToggleCustomize: () => void;
}

export function PreviewStage({
  page,
  previewHtml,
  exportHtml,
  stageMode,
  viewportMode,
  simulateSsi,
  copied,
  isCustomizeOpen,
  activeSsiCount,
  onStageModeChange,
  onViewportModeChange,
  onSimulateSsiChange,
  onCopyHtml,
  onDownloadSingle,
  onToggleCustomize,
}: PreviewStageProps) {
  const fileSize = formatBytesKb(exportHtml);
  const lineCount = exportHtml.split('\n').length;

  return (
    <main className="flex-1 flex flex-col min-w-0 bg-[#F4F1F8] overflow-hidden">
      {/* Studio Workspace Toolbar */}
      <div className="bg-white border-b border-[#E8E2EE] px-4 lg:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 flex-wrap">
          {/* Mode Segmented Switch */}
          <div
            role="tablist"
            aria-label="حالت نمایش"
            className="inline-flex items-center p-1 bg-[#F2EEF7] rounded-lg"
          >
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === 'preview'}
              onClick={() => onStageModeChange('preview')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageMode === 'preview'
                  ? 'bg-white text-[#6E247C] shadow-xs'
                  : 'text-[#5C4E70] hover:text-[#1E162B]'
              }`}
            >
              <Eye className="w-3.5 h-3.5" aria-hidden="true" />
              پیش‌نمایش زنده
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={stageMode === 'code'}
              onClick={() => onStageModeChange('code')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 ${
                stageMode === 'code'
                  ? 'bg-white text-[#6E247C] shadow-xs'
                  : 'text-[#5C4E70] hover:text-[#1E162B]'
              }`}
            >
              <Code2 className="w-3.5 h-3.5" aria-hidden="true" />
              کد HTML سی‌پنل
            </button>
          </div>

          {stageMode === 'preview' && (
            <>
              <div
                className="hidden sm:inline-flex items-center p-1 bg-[#F2EEF7] rounded-lg"
                role="group"
                aria-label="اندازه نمایشگر"
              >
                <button
                  type="button"
                  onClick={() => onViewportModeChange('desktop')}
                  aria-label="نمایش دسکتاپ"
                  aria-pressed={viewportMode === 'desktop'}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewportMode === 'desktop'
                      ? 'bg-white text-[#6E247C] shadow-xs'
                      : 'text-[#6D5F80] hover:text-[#1E162B]'
                  }`}
                >
                  <Monitor className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onViewportModeChange('mobile')}
                  aria-label="نمایش موبایل"
                  aria-pressed={viewportMode === 'mobile'}
                  className={`p-1.5 rounded-md transition-colors ${
                    viewportMode === 'mobile'
                      ? 'bg-white text-[#6E247C] shadow-xs'
                      : 'text-[#6D5F80] hover:text-[#1E162B]'
                  }`}
                >
                  <Smartphone className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <label className="hidden lg:inline-flex items-center gap-1.5 text-xs text-[#5A4B70] cursor-pointer pr-1 whitespace-nowrap shrink-0">
                <input
                  type="checkbox"
                  checked={simulateSsi}
                  onChange={(e) => onSimulateSsiChange(e.target.checked)}
                  className="accent-[#6E247C] w-3.5 h-3.5 rounded"
                />
                <span>شبیه‌سازی SSI</span>
              </label>
            </>
          )}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleCustomize}
            aria-expanded={isCustomizeOpen}
            className={`md:hidden inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 ${
              isCustomizeOpen
                ? 'border-[#6E247C] bg-[#FAF4FC] text-[#6E247C]'
                : 'border-[#DFD8E8] bg-white text-[#3F3154] hover:border-[#BFAFD0]'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" aria-hidden="true" />
            شخصی‌سازی
          </button>

          <button
            type="button"
            onClick={onDownloadSingle}
            className="inline-flex items-center gap-1.5 h-9 px-3 text-xs font-semibold rounded-lg border border-[#DFD8E8] bg-white text-[#3F3154] hover:border-[#BFAFD0] transition-colors whitespace-nowrap shrink-0"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span dir="ltr" className="font-mono">
              {page.code}.shtml
            </span>
          </button>

          <button
            type="button"
            onClick={onCopyHtml}
            className="inline-flex items-center gap-1.5 h-9 px-4 text-xs font-bold rounded-lg bg-[#6E247C] hover:bg-[#581B64] text-white transition-colors whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                کپی شد
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                کپی کد HTML
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quiet Unboxed Metadata Strip */}
      <div className="px-4 lg:px-6 py-2 bg-[#FAF8FC] border-b border-[#EDE7F3] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6B5D7E]">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono font-bold text-[#6E247C] tabular-nums" dir="ltr">
            HTTP {page.code}
          </span>
          <span aria-hidden="true">·</span>
          <span className="font-semibold text-[#2A1E3B]">{page.persianTitle}</span>
          <span aria-hidden="true">·</span>
          <span dir="ltr">{page.englishName}</span>
        </div>
        <div className="flex items-center gap-2 tabular-nums">
          <span>تک‌فایل آماده سی‌پنل</span>
          <span aria-hidden="true">·</span>
          <span>{activeSsiCount} متغیر SSI</span>
          <span aria-hidden="true">·</span>
          <span dir="ltr">{fileSize}</span>
          <span aria-hidden="true">·</span>
          <span>{lineCount} خط</span>
        </div>
      </div>

      {/* Main Viewport Canvas */}
      <div className="flex-1 overflow-auto p-4 lg:p-6 flex justify-center">
        {stageMode === 'preview' ? (
          <div
            className={`transition-all duration-200 flex flex-col bg-white rounded-xl border border-[#DFD8E8] shadow-sm overflow-hidden ${
              viewportMode === 'mobile'
                ? 'w-[390px] max-w-full h-[760px] shrink-0'
                : 'w-full h-full min-h-[600px]'
            }`}
          >
            {/* Minimal Browser Address Bar */}
            <div className="h-9 px-3.5 bg-[#F6F3FA] border-b border-[#E8E2EE] flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D8CFE3]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#D8CFE3]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#D8CFE3]" />
              </div>
              <div
                dir="ltr"
                className="flex-1 max-w-md mx-auto px-3 py-1 rounded bg-white border border-[#E7E1EE] text-[11px] font-mono text-[#6B5D7E] truncate text-center"
              >
                https://yourwebsite.ir{page.sampleUri}
              </div>
              <span
                dir="ltr"
                className="font-mono text-[11px] font-semibold text-[#7A6B8F] tabular-nums"
              >
                {page.code}.shtml
              </span>
            </div>

            <iframe
              key={`${page.code}-${viewportMode}`}
              title={`پیش‌نمایش صفحه خطای ${page.code}`}
              srcDoc={previewHtml}
              sandbox="allow-scripts"
              className="w-full flex-1 border-0 bg-[#190E2E]"
            />
          </div>
        ) : (
          <div className="w-full h-full min-h-[560px] flex flex-col bg-[#161122] rounded-xl border border-[#2C2340] overflow-hidden">
            <div className="px-4 py-2.5 bg-[#1E182D] border-b border-[#2F2545] flex items-center justify-between gap-3 text-xs text-[#C7B9D9]">
              <div className="flex items-center gap-2">
                <span dir="ltr" className="font-mono font-semibold text-white">
                  {page.code}.shtml
                </span>
                <span aria-hidden="true">·</span>
                <span>آماده الصاق مستقیم در Error Pages سی‌پنل</span>
              </div>
              <button
                type="button"
                onClick={onCopyHtml}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition-colors"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    کپی شد
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    کپی کل کد
                  </>
                )}
              </button>
            </div>
            <pre
              dir="ltr"
              className="flex-1 overflow-auto p-4 lg:p-5 text-[12.5px] leading-relaxed font-mono text-[#EAE2F5] text-left select-all"
            >
              <code>{exportHtml}</code>
            </pre>
          </div>
        )}
      </div>
    </main>
  );
}

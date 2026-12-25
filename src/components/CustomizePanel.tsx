import { RotateCcw, X } from 'lucide-react';
import {
  ErrorPageSpec,
  PALETTE_PRESETS,
  PageCopyOverride,
  PalettePresetId,
  SSI_VARIABLES,
  SsiVariableKey,
  StudioConfig,
} from '../data/errorPages';

interface CustomizePanelProps {
  config: StudioConfig;
  currentPage: ErrorPageSpec;
  currentOverride: PageCopyOverride;
  onUpdateConfig: (updater: (prev: StudioConfig) => StudioConfig) => void;
  onUpdateOverride: (code: number, patch: PageCopyOverride) => void;
  onResetOverride: (code: number) => void;
  onResetAllConfig: () => void;
  onClose?: () => void;
}

export function CustomizePanel({
  config,
  currentPage,
  currentOverride,
  onUpdateConfig,
  onUpdateOverride,
  onResetOverride,
  onResetAllConfig,
  onClose,
}: CustomizePanelProps) {
  const hasPageOverride = Boolean(
    currentOverride.persianTitle ||
      currentOverride.slogan ||
      currentOverride.description ||
      currentOverride.primaryCtaLabel
  );

  const toggleSsi = (key: SsiVariableKey) => {
    onUpdateConfig((prev) => ({
      ...prev,
      enabledSsi: {
        ...prev.enabledSsi,
        [key]: !prev.enabledSsi[key],
      },
    }));
  };

  return (
    <aside
      aria-label="تنظیمات و شخصی‌سازی صفحات خطا"
      className="flex flex-col h-full bg-white border-r border-[#E8E2EE] overflow-hidden"
    >
      <div className="px-5 py-3.5 border-b border-[#EFEAF4] flex items-center justify-between gap-3 shrink-0">
        <h2 className="text-sm font-bold text-[#1E162B]">شخصی‌سازی و متغیرها</h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onResetAllConfig}
            className="text-xs font-medium text-[#6D5F80] hover:text-[#6E247C] transition-colors whitespace-nowrap"
          >
            بازنشانی کل
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن پنل شخصی‌سازی"
              className="p-1.5 rounded-md text-[#6D5F80] hover:bg-[#F3EFF7] hover:text-[#1E162B] transition-colors"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto px-5 py-5 space-y-6">
        {/* 1. Theme Palette */}
        <section className="space-y-3">
          <h3 className="text-xs font-bold text-[#4B3D5E]">پالت رنگی پس‌زمینه</h3>
          <div className="space-y-2">
            {(Object.keys(PALETTE_PRESETS) as PalettePresetId[]).map((id) => {
              const preset = PALETTE_PRESETS[id];
              const active = config.palette === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() =>
                    onUpdateConfig((prev) => ({ ...prev, palette: id }))
                  }
                  className={`w-full text-right p-3 rounded-lg border transition-colors flex items-center justify-between gap-3 ${
                    active
                      ? 'border-[#6E247C] bg-[#FAF4FC]'
                      : 'border-[#E6E0EC] bg-white hover:border-[#C7B7D6]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#1E162B]">
                      {preset.name}
                    </div>
                    <div className="text-[11px] text-[#736486] mt-0.5">
                      {preset.subtitle}
                    </div>
                  </div>
                  <div className="flex items-center shrink-0 overflow-hidden rounded-md border border-black/10">
                    {preset.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="w-4 h-6 block"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <hr className="border-[#EFEAF4]" />

        {/* 2. Global Site Branding */}
        <section className="space-y-3.5">
          <h3 className="text-xs font-bold text-[#4B3D5E]">اطلاعات سایت (اعمال روی همه ۳۰ صفحه)</h3>

          <div className="space-y-1.5">
            <label
              htmlFor="cfg-site-name"
              className="block text-xs font-medium text-[#5A4B70]"
            >
              نام سایت یا برند (خالی = نمایش خودکار دامنه از SSI)
            </label>
            <input
              id="cfg-site-name"
              type="text"
              value={config.siteName}
              onChange={(e) =>
                onUpdateConfig((prev) => ({ ...prev, siteName: e.target.value }))
              }
              placeholder="مثلاً: فروشگاه آسمان وب"
              className="w-full h-9 px-3 rounded-lg bg-[#F8F6FB] border border-[#E3DCEB] text-sm text-[#1E162B] placeholder:text-[#9689A6] focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cfg-home-url"
              className="block text-xs font-medium text-[#5A4B70]"
            >
              نشانی دکمه بازگشت به صفحه اصلی
            </label>
            <input
              id="cfg-home-url"
              type="text"
              dir="ltr"
              value={config.homeUrl}
              onChange={(e) =>
                onUpdateConfig((prev) => ({ ...prev, homeUrl: e.target.value }))
              }
              placeholder="/"
              className="w-full h-9 px-3 rounded-lg bg-[#F8F6FB] border border-[#E3DCEB] font-mono text-xs text-[#1E162B] placeholder:text-[#9689A6] focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="cfg-support-email"
              className="block text-xs font-medium text-[#5A4B70]"
            >
              ایمیل پشتیبانی (اختیاری)
            </label>
            <input
              id="cfg-support-email"
              type="email"
              dir="ltr"
              value={config.supportEmail}
              onChange={(e) =>
                onUpdateConfig((prev) => ({
                  ...prev,
                  supportEmail: e.target.value,
                }))
              }
              placeholder="support@example.ir"
              className="w-full h-9 px-3 rounded-lg bg-[#F8F6FB] border border-[#E3DCEB] font-mono text-xs text-[#1E162B] placeholder:text-[#9689A6] focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors"
            />
          </div>

          <div className="space-y-2 pt-1">
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={config.includeGoogleFont}
                onChange={(e) =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    includeGoogleFont: e.target.checked,
                  }))
                }
                className="mt-0.5 accent-[#6E247C] w-4 h-4 rounded"
              />
              <span className="text-xs text-[#3C2E4F] leading-relaxed">
                لینک فونت فارسی Vazirmatn (در صورت خاموش بودن، ۱۰۰٪ آفلاین و بدون هیچ درخواست خارجی)
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showEnglishSubtitle}
                onChange={(e) =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    showEnglishSubtitle: e.target.checked,
                  }))
                }
                className="mt-0.5 accent-[#6E247C] w-4 h-4 rounded"
              />
              <span className="text-xs text-[#3C2E4F]">
                نمایش عنوان انگلیسی کوتاه زیر تیتر فارسی
              </span>
            </label>

            <label className="flex items-start gap-2.5 cursor-pointer">
              <input
                type="checkbox"
                checked={config.showTechnicalPanel}
                onChange={(e) =>
                  onUpdateConfig((prev) => ({
                    ...prev,
                    showTechnicalPanel: e.target.checked,
                  }))
                }
                className="mt-0.5 accent-[#6E247C] w-4 h-4 rounded"
              />
              <span className="text-xs text-[#3C2E4F]">
                نمایش باکس بازشونده جزئیات فنی سی‌پنل در پایین صفحه
              </span>
            </label>
          </div>
        </section>

        <hr className="border-[#EFEAF4]" />

        {/* 3. cPanel SSI Variables */}
        <section className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-[#4B3D5E]">متغیرهای SSI سی‌پنل</h3>
            <span className="text-[11px] text-[#7D6E8F] tabular-nums">
              {Object.values(config.enabledSsi).filter(Boolean).length} از ۶ فعال
            </span>
          </div>
          <div className="space-y-2">
            {SSI_VARIABLES.map((v) => (
              <label
                key={v.key}
                className="flex items-start gap-2.5 py-1.5 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={config.enabledSsi[v.key]}
                  onChange={() => toggleSsi(v.key)}
                  className="mt-0.5 accent-[#6E247C] w-4 h-4 rounded shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[#2A1E3B]">
                      {v.label}
                    </span>
                    <span
                      dir="ltr"
                      className="font-mono text-[10px] text-[#7D6E8F]"
                    >
                      {v.englishLabel}
                    </span>
                  </div>
                  <p className="text-[11px] text-[#7D6E8F] mt-0.5">
                    {v.description}
                  </p>
                </div>
              </label>
            ))}
          </div>
        </section>

        <hr className="border-[#EFEAF4]" />

        {/* 4. Per-Page Copy Editor */}
        <section className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-xs font-bold text-[#4B3D5E]">
              ویرایش متن صفحه خطای {currentPage.code}
            </h3>
            {hasPageOverride && (
              <button
                type="button"
                onClick={() => onResetOverride(currentPage.code)}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#6E247C] hover:underline"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                بازنشانی
              </button>
            )}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="edit-title"
              className="block text-xs font-medium text-[#5A4B70]"
            >
              عنوان اصلی
            </label>
            <input
              id="edit-title"
              type="text"
              value={currentOverride.persianTitle ?? currentPage.persianTitle}
              onChange={(e) =>
                onUpdateOverride(currentPage.code, {
                  ...currentOverride,
                  persianTitle: e.target.value,
                })
              }
              className="w-full h-9 px-3 rounded-lg bg-[#F8F6FB] border border-[#E3DCEB] text-sm text-[#1E162B] focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="edit-slogan"
              className="block text-xs font-medium text-[#5A4B70]"
            >
              شعار یا تیکه کلام فارسی
            </label>
            <input
              id="edit-slogan"
              type="text"
              value={currentOverride.slogan ?? currentPage.slogan}
              onChange={(e) =>
                onUpdateOverride(currentPage.code, {
                  ...currentOverride,
                  slogan: e.target.value,
                })
              }
              className="w-full h-9 px-3 rounded-lg bg-[#F8F6FB] border border-[#E3DCEB] text-sm text-[#1E162B] focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="edit-desc"
              className="block text-xs font-medium text-[#5A4B70]"
            >
              توضیح کوتاه برای کاربر
            </label>
            <textarea
              id="edit-desc"
              rows={3}
              value={currentOverride.description ?? currentPage.description}
              onChange={(e) =>
                onUpdateOverride(currentPage.code, {
                  ...currentOverride,
                  description: e.target.value,
                })
              }
              className="w-full p-3 rounded-lg bg-[#F8F6FB] border border-[#E3DCEB] text-sm text-[#1E162B] leading-relaxed focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors resize-y"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="edit-cta"
              className="block text-xs font-medium text-[#5A4B70]"
            >
              متن دکمه اصلی
            </label>
            <input
              id="edit-cta"
              type="text"
              value={currentOverride.primaryCtaLabel ?? currentPage.primaryCtaLabel}
              onChange={(e) =>
                onUpdateOverride(currentPage.code, {
                  ...currentOverride,
                  primaryCtaLabel: e.target.value,
                })
              }
              className="w-full h-9 px-3 rounded-lg bg-[#F8F6FB] border border-[#E3DCEB] text-sm text-[#1E162B] focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors"
            />
          </div>
        </section>
      </div>
    </aside>
  );
}

import { useState } from 'react';
import { Check, Copy, X } from 'lucide-react';
import { generateHtaccessSnippet } from '../utils/htmlGenerator';

interface CpanelGuideModalProps {
  open: boolean;
  onClose: () => void;
}

export function CpanelGuideModal({ open, onClose }: CpanelGuideModalProps) {
  const [copiedHtaccess, setCopiedHtaccess] = useState(false);

  if (!open) return null;

  const htaccessCode = generateHtaccessSnippet('shtml');

  const handleCopyHtaccess = async () => {
    try {
      await navigator.clipboard.writeText(htaccessCode);
      setCopiedHtaccess(true);
      setTimeout(() => setCopiedHtaccess(false), 2200);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cpanel-guide-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#190E2E]/55 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[88vh] bg-white rounded-xl border border-[#E5DFEC] shadow-xl flex flex-col overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EFEAF4] flex items-center justify-between gap-4">
          <h2 id="cpanel-guide-title" className="text-base font-bold text-[#1E162B]">
            راهنمای نصب صفحات خطا در سی‌پنل (cPanel)
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن راهنما"
            className="p-1.5 rounded-lg text-[#6D5F80] hover:bg-[#F3EFF7] hover:text-[#1E162B] transition-colors"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6 text-sm text-[#352946] leading-relaxed">
          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#6E247C]">
              روش ۱: کپی مستقیم داخل بخش Error Pages سی‌پنل (بدون نیاز به فایل جانبی)
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-[13.5px]">
              <li>وارد کنترل‌پنل سی‌پنل هاست خود شوید و در بخش <strong>Advanced</strong> روی <strong>Error Pages</strong> کلیک کنید.</li>
              <li>دامنه مورد نظر را از بالای صفحه انتخاب کنید و روی نام کد خطا (مثلاً <span dir="ltr" className="font-mono">404 (Not found)</span>) کلیک کنید.</li>
              <li>در همین استودیو روی دکمه <strong>«کپی کد HTML»</strong> بزنید و کد را داخل ویرایشگر سی‌پنل پیست کرده و <strong>Save</strong> را بزنید.</li>
            </ol>
            <p className="text-xs text-[#6B5D7E]">
              سی‌پنل به صورت خودکار فایل را با پسوند <span dir="ltr" className="font-mono">.shtml</span> ذخیره می‌کند و هر ۶ متغیر SSI (مثل آی‌پی، دامنه، مسیر درخواستی و کد خطا) بلافاصله فعال می‌شوند.
            </p>
          </section>

          <hr className="border-[#EFEAF4]" />

          <section className="space-y-2.5">
            <h3 className="text-sm font-bold text-[#6E247C]">
              روش ۲: نصب یکجا هر ۳۰ صفحه در کمتر از یک دقیقه (فایل ZIP)
            </h3>
            <ol className="list-decimal list-inside space-y-1.5 text-[13.5px]">
              <li>دکمه <strong>«دانلود یکجا ۳۰ صفحه (ZIP)»</strong> را از نوار بالا بزنید.</li>
              <li>فایل فشرده را داخل پوشه <span dir="ltr" className="font-mono">public_html</span> در File Manager سی‌پنل آپلود و Extract کنید تا فایل‌های <span dir="ltr" className="font-mono">400.shtml</span> تا <span dir="ltr" className="font-mono">510.shtml</span> در ریشه سایت قرار بگیرند.</li>
              <li>خطوط زیر را به انتهای فایل <span dir="ltr" className="font-mono">.htaccess</span> اضافه کنید تا تمام ۳۰ خطا به این صفحات متصل شوند:</li>
            </ol>

            <div className="rounded-lg bg-[#161122] border border-[#2C2340] overflow-hidden mt-3">
              <div className="px-3.5 py-2 bg-[#1F1830] border-b border-[#2F2545] flex items-center justify-between text-xs text-[#C7B9D9]">
                <span dir="ltr" className="font-mono">.htaccess</span>
                <button
                  type="button"
                  onClick={handleCopyHtaccess}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                >
                  {copiedHtaccess ? (
                    <>
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                      کپی شد
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      کپی کد .htaccess
                    </>
                  )}
                </button>
              </div>
              <pre
                dir="ltr"
                className="p-3.5 max-h-48 overflow-y-auto text-xs font-mono text-[#EAE2F5] text-left leading-relaxed"
              >
                <code>{htaccessCode}</code>
              </pre>
            </div>
          </section>
        </div>

        <div className="px-6 py-3.5 border-t border-[#EFEAF4] bg-[#FAF8FC] flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-5 rounded-lg bg-[#6E247C] hover:bg-[#581B64] text-white text-xs font-bold transition-colors"
          >
            متوجه شدم
          </button>
        </div>
      </div>
    </div>
  );
}

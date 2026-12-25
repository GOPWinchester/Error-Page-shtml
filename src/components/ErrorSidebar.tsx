import { Search, X } from 'lucide-react';
import { ErrorCategory, ErrorPageSpec } from '../data/errorPages';

export type CategoryFilter = 'all' | ErrorCategory;

interface ErrorSidebarProps {
  pages: ErrorPageSpec[];
  totalCount: number;
  count4xx: number;
  count5xx: number;
  selectedCode: number;
  searchQuery: string;
  categoryFilter: CategoryFilter;
  editedCodes: Set<number>;
  onSelectCode: (code: number) => void;
  onSearchChange: (value: string) => void;
  onCategoryChange: (cat: CategoryFilter) => void;
}

export function ErrorSidebar({
  pages,
  totalCount,
  count4xx,
  count5xx,
  selectedCode,
  searchQuery,
  categoryFilter,
  editedCodes,
  onSelectCode,
  onSearchChange,
  onCategoryChange,
}: ErrorSidebarProps) {
  return (
    <aside
      aria-label="فهرست ۳۰ صفحه خطا"
      className="flex flex-col h-full bg-white border-l border-[#E8E2EE] select-none"
    >
      <div className="p-4 border-b border-[#EFEAF4] space-y-3">
        <div className="relative">
          <Search
            className="w-4 h-4 text-[#7D6E8F] absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <label htmlFor="error-search" className="sr-only">
            جستجوی کد خطا یا عنوان فارسی
          </label>
          <input
            id="error-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="جستجوی کد یا عنوان (مثلاً 404)"
            className="w-full h-10 pr-9 pl-8 rounded-lg bg-[#F7F5FA] border border-[#E5DFEC] text-sm text-[#1E162B] placeholder:text-[#8B7D9C] focus:outline-none focus:border-[#6E247C] focus:bg-white transition-colors"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange('')}
              aria-label="پاک کردن جستجو"
              className="absolute left-2.5 top-1/2 -translate-y-1/2 p-1 text-[#7D6E8F] hover:text-[#1E162B] transition-colors"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="فیلتر دسته خطاها"
          className="grid grid-cols-3 gap-1 p-1 bg-[#F3EFF7] rounded-lg"
        >
          <button
            type="button"
            role="tab"
            aria-selected={categoryFilter === 'all'}
            onClick={() => onCategoryChange('all')}
            className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              categoryFilter === 'all'
                ? 'bg-white text-[#6E247C] shadow-xs'
                : 'text-[#625474] hover:text-[#1E162B]'
            }`}
          >
            همه ({totalCount})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={categoryFilter === '4xx'}
            onClick={() => onCategoryChange('4xx')}
            className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              categoryFilter === '4xx'
                ? 'bg-white text-[#6E247C] shadow-xs'
                : 'text-[#625474] hover:text-[#1E162B]'
            }`}
          >
            4xx ({count4xx})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={categoryFilter === '5xx'}
            onClick={() => onCategoryChange('5xx')}
            className={`py-1.5 px-2 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums ${
              categoryFilter === '5xx'
                ? 'bg-white text-[#6E247C] shadow-xs'
                : 'text-[#625474] hover:text-[#1E162B]'
            }`}
          >
            5xx ({count5xx})
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-[#F4F0F8]">
        {pages.length === 0 ? (
          <div className="px-5 py-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[#3C2E4F]">
              صفحه خطایی با این عبارت پیدا نشد
            </p>
            <p className="text-xs text-[#7D6E8F] leading-relaxed">
              کد عددی مثل 404 یا 503 یا کلمه‌ای مثل «دسترسی» را امتحان کنید.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('');
                onCategoryChange('all');
              }}
              className="px-3.5 py-2 text-xs font-semibold text-[#6E247C] bg-[#F5EDF8] hover:bg-[#EBDCF1] rounded-lg transition-colors"
            >
              نمایش همه ۳۰ صفحه
            </button>
          </div>
        ) : (
          pages.map((page) => {
            const isSelected = page.code === selectedCode;
            const isEdited = editedCodes.has(page.code);
            return (
              <button
                key={page.code}
                type="button"
                onClick={() => onSelectCode(page.code)}
                aria-current={isSelected ? 'page' : undefined}
                className={`w-full text-right px-4 py-3 flex items-center justify-between gap-3 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#6E247C] ${
                  isSelected
                    ? 'bg-[#F7EEF9] text-[#4A1756]'
                    : 'bg-white hover:bg-[#FAF8FC] text-[#281E38]'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-sm truncate ${
                        isSelected ? 'font-bold text-[#5E1D6B]' : 'font-semibold'
                      }`}
                    >
                      {page.persianTitle}
                    </span>
                    {isEdited && (
                      <span className="text-[11px] font-medium text-[#6E247C] shrink-0">
                        (ویرایش‌شده)
                      </span>
                    )}
                  </div>
                  <p
                    dir="ltr"
                    className="text-[11px] text-[#7D6E8F] truncate text-right mt-0.5"
                  >
                    {page.englishName}
                  </p>
                </div>
                <span
                  dir="ltr"
                  className={`font-mono text-sm font-bold tabular-nums shrink-0 ${
                    isSelected
                      ? 'text-[#6E247C]'
                      : page.category === '5xx'
                        ? 'text-[#9A3448]'
                        : 'text-[#5A4B70]'
                  }`}
                >
                  {page.code}
                </span>
              </button>
            );
          })
        )}
      </div>
    </aside>
  );
}

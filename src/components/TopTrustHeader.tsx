import { ShoppingBag, ShieldCheck, Ruler, PackageCheck } from 'lucide-react';

interface TopTrustHeaderProps {
  cartCount: number;
  hasLastOrder: boolean;
  onOpenCart: () => void;
  onOpenPolicy: () => void;
  onOpenFootGuide: () => void;
  onOpenLastOrder: () => void;
}

export function TopTrustHeader({
  cartCount,
  hasLastOrder,
  onOpenCart,
  onOpenPolicy,
  onOpenFootGuide,
  onOpenLastOrder,
}: TopTrustHeaderProps) {
  return (
    <>
      {/* Slim Top Announcement Bar */}
      <div className="bg-slate-900 text-white text-xs sm:text-sm py-2 px-4 text-center">
        <p className="max-w-6xl mx-auto font-medium leading-snug">
          توصيل لجميع المدن الليبية 🇱🇾 <span className="mx-1.5 text-slate-400" aria-hidden="true">|</span>{' '}
          <span className="text-emerald-300">ضمان استرداد نقدي فوري خلال 24 ساعة من الاستلام</span>
        </p>
      </div>

      {/* Minimal 3-Zone Sticky Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-4 sm:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <a
            href="#top"
            className="font-display text-lg sm:text-2xl font-extrabold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 rounded-md"
          >
            خُطوة <span className="text-teal-700 font-semibold text-sm sm:text-lg">| Khotwa</span>
          </a>

          {/* Zone 2: Concise Navigation & Trust Triggers */}
          <nav
            aria-label="التنقل الرئيسي"
            className="flex items-center gap-2.5 sm:gap-6 text-xs sm:text-sm font-medium text-slate-600"
          >
            <a
              href="#catalog"
              className="hidden md:inline-block hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1"
            >
              الأحذية
            </a>
            <button
              type="button"
              onClick={onOpenPolicy}
              className="inline-flex items-center gap-1 sm:gap-1.5 text-slate-700 hover:text-teal-700 transition-colors whitespace-nowrap shrink-0 py-1.5 px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
            >
              <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
              <span className="hidden sm:inline">سياسة الاسترداد 24 ساعة</span>
              <span className="sm:hidden">استرداد 24س</span>
            </button>
            <button
              type="button"
              onClick={onOpenFootGuide}
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors whitespace-nowrap shrink-0 py-1.5 px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
            >
              <Ruler className="w-4 h-4 text-slate-500 shrink-0" />
              <span>دليل المقاسات</span>
            </button>
            {hasLastOrder && (
              <button
                type="button"
                onClick={onOpenLastOrder}
                className="inline-flex items-center gap-1 text-teal-700 font-semibold hover:text-teal-800 transition-colors whitespace-nowrap shrink-0 py-1.5 px-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
              >
                <PackageCheck className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">تتبع طلبي</span>
                <span className="sm:hidden">طلبي</span>
              </button>
            )}
          </nav>

          {/* Zone 3: Cart Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`فتح سلة التسوق (${cartCount} منتجات)`}
              className="relative inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white px-3.5 sm:px-4 py-2 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
            >
              <ShoppingBag className="w-4 h-4 shrink-0" />
              <span>السلة</span>
              <span
                data-testid="cart-count"
                className="tabular-nums inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-white text-teal-800 text-xs font-bold"
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
}

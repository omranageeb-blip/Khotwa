import { RotateCcw, SearchX } from 'lucide-react';
import { ShoeColorName, ShoeProduct, ShoeSize } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductGridProps {
  shoes: ShoeProduct[];
  preferredColor: ShoeColorName | null;
  preferredSize: ShoeSize | null;
  onSelectProduct: (product: ShoeProduct, colorName: ShoeColorName) => void;
  onResetFilters: () => void;
}

export function ProductGrid({
  shoes,
  preferredColor,
  preferredSize,
  onSelectProduct,
  onResetFilters,
}: ProductGridProps) {
  return (
    <section id="catalog" className="py-10 sm:py-14 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4 mb-6 sm:mb-8">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              تشكيلة خُطوة المتوفرة للتوصيل الفوري
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              اضغط على أي حذاء لمعاينة مرونة النعل واختيار المقاس بالسنتيمتر
            </p>
          </div>
        </div>

        {shoes.length === 0 ? (
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-12 text-center max-w-xl mx-auto">
            <SearchX className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1.5">
              لا توجد أحذية مطابقة لجميع الفلاتر المختارة
            </h3>
            <p className="text-sm text-slate-600 mb-5">
              جرّب إزالة فلتر اللون أو اختيار مقاس آخر لعرض الموديلات المتوفرة في المخزون.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center gap-2 bg-teal-700 hover:bg-teal-800 text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors"
            >
              <RotateCcw className="w-4 h-4" />
              <span>عرض جميع الأحذية</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {shoes.map((shoe) => (
              <ProductCard
                key={shoe.id}
                product={shoe}
                preferredColor={preferredColor}
                preferredSize={preferredSize}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

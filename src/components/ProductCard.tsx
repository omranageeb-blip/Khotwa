import { useState, useEffect } from 'react';
import { ArrowLeft } from 'lucide-react';
import { ShoeColorName, ShoeProduct, ShoeSize } from '../types/store';
import { ShoeImage } from './ShoeImage';

interface ProductCardProps {
  product: ShoeProduct;
  preferredColor: ShoeColorName | null;
  preferredSize: ShoeSize | null;
  onSelectProduct: (product: ShoeProduct, colorName: ShoeColorName) => void;
}

export function ProductCard({
  product,
  preferredColor,
  preferredSize,
  onSelectProduct,
}: ProductCardProps) {
  const [selectedColor, setSelectedColor] = useState<ShoeColorName>(product.colors[0].name);

  useEffect(() => {
    if (preferredColor && product.colors.some((c) => c.name === preferredColor)) {
      setSelectedColor(preferredColor);
    } else {
      setSelectedColor(product.colors[0].name);
    }
  }, [preferredColor, product]);

  const activeVariant =
    product.colors.find((c) => c.name === selectedColor) ?? product.colors[0];

  const minSize = product.availableSizes[0];
  const maxSize = product.availableSizes[product.availableSizes.length - 1];

  return (
    <article
      data-testid={`product-card-${product.id}`}
      className="group bg-slate-50 border border-slate-200/80 rounded-2xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-slate-300"
    >
      {/* Clean Studio Image Frame */}
      <div
        onClick={() => onSelectProduct(product, activeVariant.name)}
        className="relative aspect-[4/3] bg-slate-50 overflow-hidden cursor-pointer border-b border-slate-100"
      >
        <ShoeImage
          src={activeVariant.image}
          alt={`${product.name} - ${activeVariant.name}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 bg-white">
        <div>
          {/* Zero-pill unboxed metadata */}
          <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="font-semibold text-teal-700 shrink-0">{product.shortTag}</span>
              <span aria-hidden="true">·</span>
              <span className="truncate">{product.fitProfile}</span>
            </div>
            <span className="tabular-nums text-slate-500 shrink-0">
              {preferredSize
                ? `متوفر بمقاس ${preferredSize}`
                : `${minSize}–${maxSize}`}
            </span>
          </div>

          <h3 className="font-display text-base sm:text-lg font-bold text-slate-900 leading-snug">
            {product.name}
          </h3>

          {/* Interactive Color Swatches */}
          <div className="flex items-center justify-between gap-2 mt-3">
            <div className="flex items-center gap-2" role="group" aria-label={`ألوان ${product.name}`}>
              {product.colors.map((variant) => {
                const isActive = variant.name === activeVariant.name;
                const isLight = variant.name === 'أبيض';
                return (
                  <button
                    key={variant.name}
                    type="button"
                    onClick={() => setSelectedColor(variant.name)}
                    aria-label={`اختر اللون ${variant.name} لحذاء ${product.name}`}
                    aria-pressed={isActive}
                    className={`w-6 h-6 rounded-full transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 ${
                      isLight ? 'border border-slate-300' : ''
                    } ${
                      isActive
                        ? 'ring-2 ring-teal-700 ring-offset-2 scale-110'
                        : 'hover:scale-105 opacity-85 hover:opacity-100'
                    }`}
                    style={{ backgroundColor: variant.hex }}
                    title={variant.name}
                  />
                );
              })}
            </div>
            <span className="text-xs text-slate-500 font-medium">
              {activeVariant.name}
            </span>
          </div>
        </div>

        {/* Price & Action Footer */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
          <div>
            <p className="text-base sm:text-lg font-extrabold text-slate-900 tabular-nums">
              {product.priceLyd} <span className="text-xs font-semibold text-slate-600">د.ل</span>
            </p>
            <p className="text-[11px] text-slate-500 tabular-nums">
              المقاسات: {product.availableSizes.join('، ')}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onSelectProduct(product, activeVariant.name)}
            className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-teal-700 text-white text-xs sm:text-sm font-semibold px-3.5 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
          >
            <span>عرض واختيار المقاس</span>
            <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          </button>
        </div>
      </div>
    </article>
  );
}

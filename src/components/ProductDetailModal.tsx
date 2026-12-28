import { useState, useEffect } from 'react';
import {
  X,
  Play,
  Pause,
  Ruler,
  ShieldCheck,
  ChevronDown,
  ShoppingBag,
  Zap,
  Check,
  Info,
} from 'lucide-react';
import { ALL_SIZES } from '../data/catalog';
import { ShoeColorName, ShoeProduct, ShoeSize } from '../types/store';
import { getSizeCm } from '../utils/storeLogic';
import { ShoeImage } from './ShoeImage';

interface ProductDetailModalProps {
  product: ShoeProduct | null;
  initialColorName: ShoeColorName | null;
  initialSize: ShoeSize | null;
  onClose: () => void;
  onOpenFootGuide: () => void;
  onAddToCart: (
    product: ShoeProduct,
    colorName: ShoeColorName,
    size: ShoeSize,
    buyNow: boolean,
  ) => void;
}

export function ProductDetailModal({
  product,
  initialColorName,
  initialSize,
  onClose,
  onOpenFootGuide,
  onAddToCart,
}: ProductDetailModalProps) {
  const [selectedColor, setSelectedColor] = useState<ShoeColorName>('أسود');
  const [selectedSize, setSelectedSize] = useState<ShoeSize | null>(null);
  const [sizeError, setSizeError] = useState(false);
  const [showFlexPreview, setShowFlexPreview] = useState(false);
  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [openAccordion, setOpenAccordion] = useState<'specs' | 'delivery' | null>('specs');

  useEffect(() => {
    if (!product) return;
    const defaultColor =
      initialColorName && product.colors.some((c) => c.name === initialColorName)
        ? initialColorName
        : product.colors[0].name;
    setSelectedColor(defaultColor);

    const defaultSize =
      initialSize && product.availableSizes.includes(initialSize)
        ? initialSize
        : product.availableSizes[Math.min(2, product.availableSizes.length - 1)] ??
          product.availableSizes[0];
    setSelectedSize(defaultSize);
    setSizeError(false);
    setShowFlexPreview(false);
    setActiveGalleryIdx(0);
    setOpenAccordion('specs');
  }, [product, initialColorName, initialSize]);

  if (!product) return null;

  const activeVariant =
    product.colors.find((c) => c.name === selectedColor) ?? product.colors[0];

  const galleryImages = [
    { label: `اللون ${activeVariant.name}`, src: activeVariant.image },
    ...product.colors
      .filter((c) => c.name !== activeVariant.name)
      .map((c) => ({ label: `لون بديل: ${c.name}`, src: c.image })),
  ];

  const displayedImage = galleryImages[activeGalleryIdx]?.src ?? activeVariant.image;

  const handleAction = (buyNow: boolean) => {
    if (!selectedSize) {
      setSizeError(true);
      return;
    }
    onAddToCart(product, activeVariant.name, selectedSize, buyNow);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full sm:max-w-4xl max-h-[92vh] sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Top Modal Bar */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 border-b border-slate-100 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span className="font-semibold text-teal-700">{product.category}</span>
            <span aria-hidden="true">·</span>
            <span>{product.genders.join(' / ')}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق تفاصيل الحذاء"
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-4 sm:p-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
            {/* Gallery & Flexibility Preview Column */}
            <div className="lg:col-span-6 space-y-3">
              <div className="relative aspect-[4/3] rounded-2xl bg-slate-50 border border-slate-200/80 overflow-hidden flex items-center justify-center">
                <ShoeImage
                  src={displayedImage}
                  alt={`${product.name} - ${activeVariant.name}`}
                  className={`w-full h-full object-cover transition-transform duration-300 ${
                    showFlexPreview ? 'animate-sole-flex' : ''
                  }`}
                />

                {/* Interactive Sole Flexibility Preview Badge/Player */}
                <button
                  type="button"
                  onClick={() => setShowFlexPreview((prev) => !prev)}
                  className={`absolute bottom-3 right-3 inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold shadow-md transition-colors min-h-[38px] ${
                    showFlexPreview
                      ? 'bg-teal-700 text-white'
                      : 'bg-white/95 hover:bg-white text-slate-900 border border-slate-200'
                  }`}
                >
                  {showFlexPreview ? (
                    <>
                      <Pause className="w-3.5 h-3.5 shrink-0" />
                      <span>إيقاف معاينة المرونة</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 text-teal-700 fill-teal-700 shrink-0" />
                      <span>فيديو معاينة المرونة</span>
                    </>
                  )}
                </button>
              </div>

              {showFlexPreview && (
                <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-3 text-xs text-teal-950 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold">معاينة مرونة النعل (اختبار 45°)</p>
                    <p className="text-teal-800 mt-0.5 leading-relaxed">
                      {product.flexibilityNote}
                    </p>
                  </div>
                </div>
              )}

              {/* Gallery Thumbnails */}
              <div className="flex items-center gap-2.5 overflow-x-auto pb-1">
                {galleryImages.map((img, idx) => (
                  <button
                    key={`${img.label}-${idx}`}
                    type="button"
                    onClick={() => setActiveGalleryIdx(idx)}
                    aria-label={img.label}
                    className={`w-20 h-16 rounded-xl overflow-hidden border-2 shrink-0 bg-slate-50 transition-all ${
                      activeGalleryIdx === idx
                        ? 'border-teal-700'
                        : 'border-slate-200 opacity-75 hover:opacity-100'
                    }`}
                  >
                    <ShoeImage
                      src={img.src}
                      alt={img.label}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Contiguous Purchase Module */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                  <h2 id="pdp-title" className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
                    {product.name}
                  </h2>
                  <span className="text-xl sm:text-2xl font-extrabold text-teal-700 tabular-nums">
                    {product.priceLyd} <span className="text-sm font-semibold">د.ل</span>
                  </span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
              </div>

              {/* Color Selection */}
              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">
                  اللون المختار: <span className="text-slate-900 font-bold">{activeVariant.name}</span>
                </p>
                <div className="flex flex-wrap items-center gap-2.5">
                  {product.colors.map((variant) => {
                    const isActive = variant.name === activeVariant.name;
                    const isLight = variant.name === 'أبيض';
                    return (
                      <button
                        key={variant.name}
                        type="button"
                        onClick={() => {
                          setSelectedColor(variant.name);
                          setActiveGalleryIdx(0);
                        }}
                        aria-pressed={isActive}
                        className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors min-h-[40px] ${
                          isActive
                            ? 'border-teal-700 bg-teal-50/40 text-slate-900'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded-full flex items-center justify-center ${
                            isLight ? 'border border-slate-300' : ''
                          }`}
                          style={{ backgroundColor: variant.hex }}
                        >
                          {isActive && (
                            <Check
                              className={`w-2.5 h-2.5 ${isLight ? 'text-slate-900' : 'text-white'}`}
                              strokeWidth={3}
                            />
                          )}
                        </span>
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Smart Size Selector with CM & Fit Indicator */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-700">
                      اختر المقاس (الطول الداخلي بالسنتيمتر):
                    </span>
                    <span
                      className={`text-xs font-bold px-2 py-0.5 rounded-md ${
                        product.fitProfile === 'قالب صغير - خذ مقاس أكبر'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {product.fitProfile}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={onOpenFootGuide}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline py-1"
                  >
                    <Ruler className="w-3.5 h-3.5" />
                    <span>دليل قياس القدم في المنزل</span>
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {ALL_SIZES.map((size) => {
                    const inStock = product.availableSizes.includes(size);
                    const isSelected = selectedSize === size;
                    const cm = getSizeCm(size);
                    return (
                      <button
                        key={size}
                        type="button"
                        disabled={!inStock}
                        onClick={() => {
                          setSelectedSize(size);
                          setSizeError(false);
                        }}
                        aria-pressed={isSelected}
                        className={`tabular-nums py-2 px-2.5 rounded-xl border text-center transition-colors min-h-[46px] ${
                          !inStock
                            ? 'bg-slate-50 text-slate-300 border-slate-100 cursor-not-allowed line-through'
                            : isSelected
                              ? 'bg-slate-900 text-white border-slate-900'
                              : 'bg-white text-slate-800 border-slate-200 hover:border-teal-700'
                        }`}
                      >
                        <span className="block text-sm font-bold leading-tight">{size}</span>
                        <span
                          className={`block text-[11px] leading-tight mt-0.5 ${
                            !inStock
                              ? 'text-slate-300'
                              : isSelected
                                ? 'text-slate-300'
                                : 'text-slate-500'
                          }`}
                        >
                          ({cm} سم)
                        </span>
                      </button>
                    );
                  })}
                </div>
                {sizeError && (
                  <p className="text-xs text-red-600 font-semibold mt-1.5">
                    يرجى اختيار المقاس المناسب قبل الإضافة للسلة.
                  </p>
                )}
              </div>

              {/* Primary CTAs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => handleAction(false)}
                  className="inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors min-h-[48px]"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>أضف إلى السلة</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleAction(true)}
                  className="inline-flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm px-5 py-3.5 rounded-xl transition-colors min-h-[48px]"
                >
                  <Zap className="w-4 h-4 shrink-0" />
                  <span>اشتري الآن</span>
                </button>
              </div>

              {/* Clear 24-Hour Refund Guarantee Box */}
              <div className="bg-green-50/70 border border-green-200 rounded-xl p-3.5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  <p className="font-bold text-slate-900">ضمان استرداد 24 ساعة من الاستلام</p>
                  <p className="text-slate-600 mt-0.5">
                    جرّب الحذاء في المنزل على أرضية نظيفة؛ لو المقاس غير مناسب أو لم تشعر بالراحة، نستبدله مجاناً أو نعيد لك كامل المبلغ فوراً عبر LYPay.
                  </p>
                </div>
              </div>

              {/* Collapsible Specifications & Delivery Sections */}
              <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
                <div>
                  <button
                    type="button"
                    aria-expanded={openAccordion === 'specs'}
                    onClick={() =>
                      setOpenAccordion((prev) => (prev === 'specs' ? null : 'specs'))
                    }
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-slate-900 bg-slate-50/60 hover:bg-slate-50 transition-colors"
                  >
                    <span>المواصفات الطبية والنعل</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        openAccordion === 'specs' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'specs' && (
                    <div className="px-4 py-3 text-xs text-slate-600 space-y-2 bg-white leading-relaxed">
                      <p>
                        <strong className="text-slate-800">الفرش الداخلي:</strong>{' '}
                        {product.medicalSpecs.insole}
                      </p>
                      <p>
                        <strong className="text-slate-800">النعل الأوسط:</strong>{' '}
                        {product.medicalSpecs.midsole}
                      </p>
                      <p>
                        <strong className="text-slate-800">الخامة العلوية:</strong>{' '}
                        {product.medicalSpecs.upper}
                      </p>
                      <p>
                        <strong className="text-slate-800">دعم القوس:</strong>{' '}
                        {product.medicalSpecs.archSupport}
                      </p>
                      <p className="tabular-nums">
                        <strong className="text-slate-800">الوزن التقريبي:</strong>{' '}
                        {product.medicalSpecs.weightGrams} غرام للفردة الواحدة
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <button
                    type="button"
                    aria-expanded={openAccordion === 'delivery'}
                    onClick={() =>
                      setOpenAccordion((prev) => (prev === 'delivery' ? null : 'delivery'))
                    }
                    className="w-full flex items-center justify-between px-4 py-3 text-sm font-bold text-slate-900 bg-slate-50/60 hover:bg-slate-50 transition-colors"
                  >
                    <span>التوصيل والاسترداد</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-500 transition-transform ${
                        openAccordion === 'delivery' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {openAccordion === 'delivery' && (
                    <div className="px-4 py-3 text-xs text-slate-600 space-y-1.5 bg-white leading-relaxed">
                      <p>{product.deliveryHighlight}</p>
                      <p>التوصيل داخل طرابلس 10 د.ل، ولباقي المدن الليبية 25 د.ل — ومجاناً تماماً عند الدفع الإلكتروني المحلي.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

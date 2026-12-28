import { RotateCcw, Check, ShieldCheck, Truck, Wallet } from 'lucide-react';
import {
  ALL_SIZES,
  CATEGORY_OPTIONS,
  COLOR_OPTIONS,
  GENDER_OPTIONS,
  HERO_IMAGE,
} from '../data/catalog';
import {
  CategoryOption,
  FilterState,
  GenderOption,
  ShoeColorName,
  ShoeSize,
} from '../types/store';
import { countActiveFilters } from '../utils/storeLogic';
import { ShoeImage } from './ShoeImage';

interface HeroAndFinderProps {
  filters: FilterState;
  matchingCount: number;
  totalCount: number;
  onChangeFilters: (next: FilterState) => void;
  onResetFilters: () => void;
  onOpenFootGuide: () => void;
}

export function HeroAndFinder({
  filters,
  matchingCount,
  totalCount,
  onChangeFilters,
  onResetFilters,
  onOpenFootGuide,
}: HeroAndFinderProps) {
  const activeCount = countActiveFilters(filters);

  const setGender = (gender: GenderOption) => onChangeFilters({ ...filters, gender });
  const setCategory = (category: CategoryOption) => onChangeFilters({ ...filters, category });
  const toggleSize = (size: ShoeSize) =>
    onChangeFilters({ ...filters, size: filters.size === size ? null : size });
  const toggleColor = (color: ShoeColorName) =>
    onChangeFilters({ ...filters, color: filters.color === color ? null : color });

  return (
    <section id="top" className="bg-white border-b border-slate-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-8 sm:pt-10 sm:pb-12">
        {/* Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch mb-8 sm:mb-10">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-semibold text-teal-700 mb-2.5">
              متجر خُطوة للأحذية الطبية والرياضية في ليبيا
            </p>
            <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.5rem] font-extrabold text-slate-900 leading-[1.35] text-balance mb-4">
              حذاؤك الطبي والرياضي المريح... اختر مقاسك، ادفع محلياً، واسترد أموالك خلال 24 ساعة لو ما عجبكش.
            </h1>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mb-6">
              أحذية مصممة للوقوف الطويل والمشي اليومي بمقاسات دقيقة بالسنتيمتر، وتوصيل سريع من طرابلس إلى كافة المدن الليبية عبر سداد وLYPay والبطاقات المحلية.
            </p>

            {/* Concise Trust Trio (unboxed, clean) */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-5 pt-4 border-t border-slate-100 text-xs sm:text-sm text-slate-700">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                <span>استرجاع فوري خلال 24 ساعة</span>
              </div>
              <div className="flex items-center gap-2">
                <Wallet className="w-4 h-4 text-teal-700 shrink-0" />
                <span>توصيل مجاني عند الدفع الإلكتروني</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-slate-600 shrink-0" />
                <span>شحن لكافة المدن الليبية</span>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-56 sm:h-72 lg:h-full min-h-[240px] rounded-2xl overflow-hidden bg-slate-50 border border-slate-200/70">
              <ShoeImage
                src={HERO_IMAGE}
                alt="حذاء خُطوة الطبي الرياضي على قاعدة حجرية"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent p-4 text-white flex items-end justify-between">
                <div>
                  <p className="text-xs text-slate-200">ضمان الراحة من أول لبسة</p>
                  <p className="text-sm font-bold">نعل طبي مرن · قياس دقيق بالسنتيمتر</p>
                </div>
                <button
                  type="button"
                  onClick={onOpenFootGuide}
                  className="bg-white/95 hover:bg-white text-slate-900 text-xs font-semibold px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  اعرف مقاسك
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 4-Step Shoe Finder */}
        <div
          aria-label="أداة البحث الذكي عن الحذاء"
          className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4 sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-slate-200/70">
            <div>
              <h2 className="font-display text-base sm:text-lg font-bold text-slate-900">
                اختر حذاءك المناسب في 4 خطوات فورية
              </h2>
              <p className="text-xs text-slate-600 mt-0.5">
                تُحدَّث النتائج فوراً لعرض المقاسات المتوفرة فقط في المخزون
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                data-testid="matching-count"
                className="text-xs sm:text-sm font-semibold text-slate-700 tabular-nums"
              >
                عرض {matchingCount} من أصل {totalCount} أحذية
              </span>
              {activeCount > 0 && (
                <button
                  type="button"
                  onClick={onResetFilters}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-700 hover:text-teal-800 bg-white border border-slate-200 px-3 py-1.5 rounded-lg transition-colors whitespace-nowrap shrink-0 min-h-[36px]"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة تعيين ({activeCount})</span>
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-4 sm:gap-5">
            {/* Step 1: Gender */}
            <div className="lg:col-span-3">
              <p className="text-xs font-semibold text-slate-600 mb-2">1. الفئة</p>
              <div className="flex items-center gap-1.5 p-1 bg-white border border-slate-200 rounded-xl">
                {GENDER_OPTIONS.map((gender) => {
                  const active = filters.gender === gender;
                  return (
                    <button
                      key={gender}
                      type="button"
                      onClick={() => setGender(gender)}
                      aria-pressed={active}
                      className={`flex-1 py-2 px-2.5 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap min-h-[40px] ${
                        active
                          ? 'bg-teal-700 text-white'
                          : 'text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {gender}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Category */}
            <div className="lg:col-span-9">
              <p className="text-xs font-semibold text-slate-600 mb-2">2. نوع الاستخدام</p>
              <div className="flex flex-wrap items-center gap-2">
                {CATEGORY_OPTIONS.map((category) => {
                  const active = filters.category === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setCategory(category)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-colors whitespace-nowrap min-h-[40px] ${
                        active
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300 hover:bg-slate-100/70'
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Smart Size Filter */}
            <div className="md:col-span-1 lg:col-span-7">
              <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-semibold text-slate-600">
                  3. المقاس المتوفر حالياً (EU)
                </p>
                <button
                  type="button"
                  onClick={onOpenFootGuide}
                  className="text-xs font-medium text-teal-700 hover:underline"
                >
                  لست متأكداً من مقاسك؟
                </button>
              </div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                {ALL_SIZES.map((size) => {
                  const active = filters.size === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => toggleSize(size)}
                      aria-pressed={active}
                      aria-label={`تصفية حسب مقاس ${size}`}
                      className={`tabular-nums min-w-[44px] h-[42px] px-2.5 rounded-xl text-sm font-bold border transition-colors ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-teal-600'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Color Swatches */}
            <div className="md:col-span-1 lg:col-span-5">
              <p className="text-xs font-semibold text-slate-600 mb-2">
                4. اللون المفضل {filters.color ? `(${filters.color})` : ''}
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                {COLOR_OPTIONS.map((color) => {
                  const active = filters.color === color.name;
                  const isLight = color.name === 'أبيض';
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => toggleColor(color.name)}
                      aria-pressed={active}
                      aria-label={`تصفية حسب اللون ${color.name}`}
                      className={`inline-flex items-center gap-2 px-3 py-2 rounded-xl border text-xs font-semibold transition-colors min-h-[42px] ${
                        active
                          ? 'bg-white border-teal-700 ring-2 ring-teal-700/20 text-slate-900'
                          : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                      }`}
                    >
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 ${
                          isLight ? 'border border-slate-300' : ''
                        }`}
                        style={{ backgroundColor: color.hex }}
                      >
                        {active && (
                          <Check
                            className={`w-2.5 h-2.5 ${isLight ? 'text-slate-900' : 'text-white'}`}
                            strokeWidth={3}
                          />
                        )}
                      </span>
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

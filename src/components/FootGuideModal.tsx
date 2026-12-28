import { useState } from 'react';
import { X, Ruler, CheckCircle2 } from 'lucide-react';
import { EU_SIZE_TO_CM } from '../data/catalog';
import { recommendSizeFromCm } from '../utils/storeLogic';
import { ShoeSize } from '../types/store';

interface FootGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyRecommendedSize?: (size: ShoeSize) => void;
}

export function FootGuideModal({
  isOpen,
  onClose,
  onApplyRecommendedSize,
}: FootGuideModalProps) {
  const [cmInput, setCmInput] = useState<string>('26.0');

  if (!isOpen) return null;

  const parsedCm = parseFloat(cmInput);
  const validCm = !Number.isNaN(parsedCm) && parsedCm >= 21 && parsedCm <= 31;
  const recommendedEu = validCm ? recommendSizeFromCm(parsedCm) : null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="foot-guide-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Ruler className="w-5 h-5 text-teal-700" />
            <h2 id="foot-guide-title" className="font-display text-lg font-extrabold text-slate-900">
              دليل قياس القدم في المنزل (30 ثانية)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق دليل قياس القدم"
            className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-5">
          {/* 3-Step Visual Guide */}
          <ol className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-3 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5">
              <span className="w-7 h-7 rounded-lg bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                1
              </span>
              <div>
                <p className="font-bold text-slate-900">ضع ورقة A4 ملاصقة للحائط</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  قف حافياً بحيث يلامس كعبك الحائط برفق على أرضية مستوية.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5">
              <span className="w-7 h-7 rounded-lg bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                2
              </span>
              <div>
                <p className="font-bold text-slate-900">حدّد طرف أطول إصبع بالقلم</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  ارسم علامة بسيطة أمام أطول إصبع في القدم الأكبر حجماً.
                </p>
              </div>
            </li>
            <li className="flex items-start gap-3 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5">
              <span className="w-7 h-7 rounded-lg bg-teal-700 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                3
              </span>
              <div>
                <p className="font-bold text-slate-900">قس المسافة بالمسطرة (بالسنتيمتر)</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  نضيف تلقائياً 0.5 سم للراحة عند الحركة والوقوف الطويل.
                </p>
              </div>
            </li>
          </ol>

          {/* Interactive CM -> EU Calculator */}
          <div className="bg-teal-50/70 border border-teal-200 rounded-xl p-4">
            <label
              htmlFor="foot-cm-input"
              className="block text-xs font-bold text-slate-900 mb-2"
            >
              حاسبة المقاس الفورية — أدخل طول قدمك (سم):
            </label>
            <div className="flex items-center gap-3">
              <input
                id="foot-cm-input"
                type="number"
                step="0.1"
                min="21"
                max="31"
                value={cmInput}
                onChange={(e) => setCmInput(e.target.value)}
                className="w-28 px-3 py-2 rounded-xl border border-slate-300 bg-white text-sm font-bold text-slate-900 tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
              />
              {recommendedEu ? (
                <div className="flex-1 flex items-center justify-between gap-2 bg-white border border-teal-200 rounded-xl px-3 py-2">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600 shrink-0" />
                    <span className="text-xs sm:text-sm font-bold text-slate-900 tabular-nums">
                      المقاس المقترح: EU {recommendedEu}
                    </span>
                  </div>
                  {onApplyRecommendedSize && (
                    <button
                      type="button"
                      onClick={() => {
                        onApplyRecommendedSize(recommendedEu);
                        onClose();
                      }}
                      className="text-xs font-bold text-teal-700 hover:underline whitespace-nowrap"
                    >
                      تطبيق في الفلتر
                    </button>
                  )}
                </div>
              ) : (
                <span className="text-xs text-slate-600">أدخل طولاً بين 21 و 31 سم</span>
              )}
            </div>
          </div>

          {/* Reference Size Table */}
          <div>
            <p className="text-xs font-bold text-slate-700 mb-2">جدول المقاسات المعتمد في خُطوة:</p>
            <div className="grid grid-cols-4 gap-2 text-center text-xs tabular-nums">
              {(Object.entries(EU_SIZE_TO_CM) as Array<[string, number]>).map(([eu, cm]) => (
                <div
                  key={eu}
                  className="bg-slate-50 border border-slate-200 rounded-lg py-2 px-1"
                >
                  <span className="block font-bold text-slate-900">EU {eu}</span>
                  <span className="text-slate-500">{cm} سم</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

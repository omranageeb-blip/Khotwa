import { X, ShieldCheck, RefreshCw, Banknote, Clock } from 'lucide-react';

interface RefundPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function RefundPolicyModal({ isOpen, onClose }: RefundPolicyModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/50 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="refund-policy-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-green-600" />
            <h2 id="refund-policy-title" className="font-display text-lg font-extrabold text-slate-900">
              ضمان الاسترداد الفوري خلال 24 ساعة
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق سياسة الاسترداد"
            className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4 text-sm text-slate-700 leading-relaxed">
          <p className="text-slate-600">
            نثق تماماً في راحة وجودة أحذية خُطوة، لذلك نمنحك حرية التجربة في المنزل بدون أي مخاطرة مالية.
          </p>

          <div className="space-y-3">
            <div className="flex items-start gap-3 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5">
              <Clock className="w-5 h-5 text-teal-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">مهلة 24 ساعة كاملة بعد الاستلام</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  جرّب الحذاء داخل المنزل على أرضية نظيفة للتأكد من المقاس ومستوى الراحة.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5">
              <Banknote className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">استرداد نقدي فوري عبر LYPay أو نقداً</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  إذا لم يعجبك الحذاء لأي سبب، نعيد لك كامل المبلغ فوراً دون خصومات أو تعقيدات.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 bg-slate-50 border border-slate-200/70 rounded-xl p-3.5">
              <RefreshCw className="w-5 h-5 text-slate-700 shrink-0 mt-0.5" />
              <div>
                <p className="font-bold text-slate-900">استبدال مجاني للمقاس</p>
                <p className="text-xs text-slate-600 mt-0.5">
                  لو احتجت مقاساً أكبر أو أصغر، نصلك بالمقاس البديل مجاناً في أقرب رحلة توصيل.
                </p>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-3 rounded-xl transition-colors"
          >
            فهمت، العودة للتسوق
          </button>
        </div>
      </div>
    </div>
  );
}

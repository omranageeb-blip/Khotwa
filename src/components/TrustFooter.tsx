import { ShieldCheck, Ruler, Wallet } from 'lucide-react';

interface TrustFooterProps {
  onOpenPolicy: () => void;
  onOpenFootGuide: () => void;
}

export function TrustFooter({ onOpenPolicy, onOpenFootGuide }: TrustFooterProps) {
  return (
    <>
      {/* Concise Craft & Guarantee Proof Section */}
      <section className="bg-slate-50 border-t border-slate-200/70 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-8">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-slate-900">
              لماذا يثق المتسوقون في ليبيا بمتجر خُطوة؟
            </h2>
            <p className="text-sm text-slate-600 mt-1.5">
              حللنا أكبر ثلاث مخاوف عند شراء الأحذية أونلاين: المقاس، الدفع، والاسترجاع.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white border border-slate-200/80 rounded-2xl p-5">
              <Ruler className="w-6 h-6 text-teal-700 mb-3" />
              <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">
                مقاسات بالسنتيمتر لا بالتخمين
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                كل مقاس أوروبي مرفق بطول النعل الداخلي الدقيق بالـ سم مع توضيح شكل القالب لتطلب وأنت مطمئن.
              </p>
              <button
                type="button"
                onClick={onOpenFootGuide}
                className="text-xs font-bold text-teal-700 hover:underline"
              >
                افتح دليل القياس المنزلي
              </button>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-5">
              <Wallet className="w-6 h-6 text-teal-700 mb-3" />
              <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">
                ادفع محلياً واحصل على توصيل مجاني
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                ندعم سداد، إدفع لي، موبي كاش، التحويل الفوري عبر LYPay، وبطاقات نمو ومعاملات مع إلغاء رسوم التوصيل.
              </p>
            </div>

            <div className="bg-white border border-slate-200/80 rounded-2xl p-5">
              <ShieldCheck className="w-6 h-6 text-green-600 mb-3" />
              <h3 className="font-display text-base font-bold text-slate-900 mb-1.5">
                استرداد نقدي خلال 24 ساعة
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-3">
                إذا لم يناسبك الحذاء بعد الاستلام، نعيد لك أموالك عبر LYPay أو نستبدل مقاسك مجاناً خلال 24 ساعة.
              </p>
              <button
                type="button"
                onClick={onOpenPolicy}
                className="text-xs font-bold text-green-700 hover:underline"
              >
                اقرأ شروط الضمان الكاملة
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Footer */}
      <footer className="bg-white border-t border-slate-200 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="font-semibold text-slate-700">
            خُطوة | Khotwa — متجر الأحذية الطبية والرياضية في ليبيا
          </p>
          <div className="flex items-center gap-5">
            <button type="button" onClick={onOpenFootGuide} className="hover:text-slate-900">
              دليل المقاسات
            </button>
            <button type="button" onClick={onOpenPolicy} className="hover:text-slate-900">
              ضمان الاسترداد 24 ساعة
            </button>
            <span>© 2026 خُطوة ليبيا</span>
          </div>
        </div>
      </footer>
    </>
  );
}

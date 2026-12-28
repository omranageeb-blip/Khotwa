import { useState } from 'react';
import {
  X,
  CheckCircle2,
  Package,
  Truck,
  Home,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import {
  OrderRecord,
  OrderTrackingStage,
  ReturnReason,
  ReturnResolution,
} from '../types/store';

interface OrderSuccessModalProps {
  order: OrderRecord | null;
  onClose: () => void;
  onAdvanceTrackingStage: (stage: OrderTrackingStage) => void;
  onSubmitReturn: (reason: ReturnReason, resolution: ReturnResolution) => void;
}

const TRACKING_STEPS: Array<{ label: string; icon: typeof CheckCircle2 }> = [
  { label: 'تم التأكيد', icon: CheckCircle2 },
  { label: 'قيد التجهيز', icon: Package },
  { label: 'مع المندوب', icon: Truck },
  { label: 'تم التسليم', icon: Home },
];

const RETURN_REASONS: ReturnReason[] = [
  'المقاس غير مناسب',
  'اللون مختلف',
  'الراحة غير مناسبة',
];

const RETURN_RESOLUTIONS: ReturnResolution[] = [
  'استرداد فوري عبر LYPay',
  'استبدال مجاني للمقاس',
];

export function OrderSuccessModal({
  order,
  onClose,
  onAdvanceTrackingStage,
  onSubmitReturn,
}: OrderSuccessModalProps) {
  const [showReturnForm, setShowReturnForm] = useState(false);
  const [selectedReason, setSelectedReason] = useState<ReturnReason>('المقاس غير مناسب');
  const [selectedResolution, setSelectedResolution] =
    useState<ReturnResolution>('استرداد فوري عبر LYPay');

  if (!order) return null;

  const handleConfirmReturn = () => {
    onSubmitReturn(selectedReason, selectedResolution);
    setShowReturnForm(false);
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="order-success-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-xl rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100">
          <div className="flex items-center gap-2.5">
            <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
            <div>
              <h2 id="order-success-title" className="font-display text-lg font-extrabold text-slate-900">
                تم تأكيد طلبك بنجاح
              </h2>
              <p className="text-xs text-slate-500 tabular-nums">
                رقم الطلب: <strong className="text-slate-900">{order.orderId}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق نافذة تأكيد الطلب"
            className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 space-y-5">
          {/* Tracking Status Timeline */}
          <div className="bg-slate-50 border border-slate-200/80 rounded-2xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-xs font-bold text-slate-700">حالة تتبع الطلب المباشرة</h3>
              {order.stage < 3 && (
                <button
                  type="button"
                  onClick={() =>
                    onAdvanceTrackingStage(Math.min(3, order.stage + 1) as OrderTrackingStage)
                  }
                  className="text-[11px] font-semibold text-teal-700 hover:underline"
                >
                  تحديث المرحلة التالية (محاكاة)
                </button>
              )}
            </div>

            <div className="grid grid-cols-4 gap-2">
              {TRACKING_STEPS.map((step, idx) => {
                const Icon = step.icon;
                const active = idx <= order.stage;
                const current = idx === order.stage;
                return (
                  <div
                    key={step.label}
                    className={`flex flex-col items-center text-center p-2 rounded-xl border transition-colors ${
                      current
                        ? 'bg-teal-700 text-white border-teal-700'
                        : active
                          ? 'bg-white text-teal-800 border-teal-200'
                          : 'bg-white/60 text-slate-400 border-slate-200/70'
                    }`}
                  >
                    <Icon className="w-4 h-4 mb-1 shrink-0" />
                    <span className="text-[11px] font-bold leading-tight">{step.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Details Summary */}
          <div className="border border-slate-200 rounded-2xl p-4 text-xs sm:text-sm space-y-2">
            <div className="flex justify-between text-slate-600">
              <span>المستلم</span>
              <span className="font-bold text-slate-900">{order.customerName}</span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>المدينة والعنوان</span>
              <span className="font-semibold text-slate-900">
                {order.cityName} — {order.areaStreet}
              </span>
            </div>
            <div className="flex justify-between text-slate-600">
              <span>طريقة الدفع</span>
              <span className="font-semibold text-slate-900">{order.paymentMethodTitle}</span>
            </div>
            <div className="flex justify-between text-slate-900 font-extrabold pt-2 border-t border-slate-100">
              <span>الإجمالي المدفوع</span>
              <span className="text-teal-700 tabular-nums">{order.totalLyd} د.ل</span>
            </div>
          </div>

          {/* 24-Hour Instant Return / Exchange Flow */}
          {order.returnRequest ? (
            <div
              data-testid="return-confirmation"
              className="bg-green-50 border border-green-200 rounded-2xl p-4 space-y-1.5"
            >
              <div className="flex items-center gap-2 text-green-800 font-bold text-sm">
                <ShieldCheck className="w-5 h-5 text-green-600 shrink-0" />
                <span>تم استلام طلب {order.returnRequest.resolution} بنجاح</span>
              </div>
              <p className="text-xs text-green-900 tabular-nums">
                رقم التذكرة: <strong>{order.returnRequest.returnId}</strong> · السبب:{' '}
                {order.returnRequest.reason}
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                {order.returnRequest.resolution === 'استرداد فوري عبر LYPay'
                  ? `سيتم تحويل مبلغ ${order.returnRequest.refundAmountLyd} د.ل فوراً إلى حسابك فور استلام المندوب للحذاء.`
                  : 'تم حجز المقاس البديل وسيتواصل معك المندوب لتسليمه واستلام القطعة الأولى مجاناً.'}
              </p>
            </div>
          ) : !showReturnForm ? (
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-xs">
                <p className="font-bold text-slate-900">حماية المشتري لمدة 24 ساعة بعد الاستلام</p>
                <p className="text-slate-600 mt-0.5">
                  المقاس غير مضبوط أو غيرت رأيك؟ قدّم طلباً في خطوتين.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowReturnForm(true)}
                className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-100 text-slate-900 border border-slate-300 text-xs font-bold px-4 py-2.5 rounded-xl transition-colors whitespace-nowrap shrink-0 min-h-[42px]"
              >
                <RotateCcw className="w-3.5 h-3.5 text-teal-700" />
                <span>طلب استرجاع أو استبدال خلال 24 ساعة</span>
              </button>
            </div>
          ) : (
            /* Simple 2-Click Return Form */
            <div className="border border-teal-200 bg-teal-50/40 rounded-2xl p-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  طلب استرجاع أو استبدال فوري (خطوتان)
                </h3>
                <button
                  type="button"
                  onClick={() => setShowReturnForm(false)}
                  className="text-xs text-slate-500 hover:text-slate-800"
                >
                  إلغاء
                </button>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-700 mb-2">1. اختر السبب:</p>
                <div className="flex flex-wrap gap-2">
                  {RETURN_REASONS.map((reason) => (
                    <button
                      key={reason}
                      type="button"
                      onClick={() => setSelectedReason(reason)}
                      aria-pressed={selectedReason === reason}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                        selectedReason === reason
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      {reason}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-bold text-slate-700 mb-2">2. الإجراء المطلوب:</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {RETURN_RESOLUTIONS.map((res) => (
                    <button
                      key={res}
                      type="button"
                      onClick={() => setSelectedResolution(res)}
                      aria-pressed={selectedResolution === res}
                      className={`px-3.5 py-2.5 rounded-xl text-xs font-bold border text-center transition-colors ${
                        selectedResolution === res
                          ? 'bg-teal-700 text-white border-teal-700'
                          : 'bg-white text-slate-800 border-slate-200 hover:border-teal-600'
                      }`}
                    >
                      {res}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={handleConfirmReturn}
                className="w-full bg-teal-700 hover:bg-teal-800 text-white text-xs sm:text-sm font-bold py-3 rounded-xl transition-colors"
              >
                تأكيد طلب الاسترجاع / الاستبدال الفوري
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm py-3 rounded-xl transition-colors"
          >
            متابعة التسوق
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  MapPin,
  MessageCircle,
  Copy,
  Check,
  Lock,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { LIBYAN_CITIES, PAYMENT_METHODS } from '../data/catalog';
import {
  CartItem,
  CheckoutFormData,
  CheckoutValidationErrors,
  LibyanCityId,
  PaymentMethodId,
} from '../types/store';
import { calculateOrderTotals, validateCheckoutForm } from '../utils/storeLogic';
import { ShoeImage } from './ShoeImage';

interface CartCheckoutDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onCompleteOrder: (form: CheckoutFormData) => void;
}

const INITIAL_FORM: CheckoutFormData = {
  fullName: '',
  phone: '',
  whatsappAlerts: true,
  cityId: 'tripoli',
  areaStreet: '',
  googleMapsUrl: '',
  paymentMethodId: 'sadad_mobicash',
};

export function CartCheckoutDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onCompleteOrder,
}: CartCheckoutDrawerProps) {
  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<CheckoutValidationErrors>({});
  const [paymentGatewayStep, setPaymentGatewayStep] = useState<PaymentMethodId | null>(null);
  const [otpCode, setOtpCode] = useState('4829');
  const [cardLast4, setCardLast4] = useState('5412');
  const [gatewayError, setGatewayError] = useState('');
  const [copiedField, setCopiedField] = useState<'iban' | 'alias' | null>(null);

  if (!isOpen) return null;

  const totals = calculateOrderTotals(items, form.cityId, form.paymentMethodId);

  const handleFieldChange = <K extends keyof CheckoutFormData>(
    field: K,
    value: CheckoutFormData[K],
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (field === 'fullName' || field === 'phone' || field === 'areaStreet') {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmitCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) return;

    const validationErrors = validateCheckoutForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (form.paymentMethodId === 'cod') {
      onCompleteOrder(form);
      setForm(INITIAL_FORM);
      return;
    }

    setGatewayError('');
    setPaymentGatewayStep(form.paymentMethodId);
  };

  const handleConfirmGateway = () => {
    if (paymentGatewayStep === 'sadad_mobicash') {
      if (otpCode.trim().length < 4) {
        setGatewayError('يرجى إدخال رمز التحقق المكوّن من 4 أرقام');
        return;
      }
    }
    if (paymentGatewayStep === 'local_card') {
      if (cardLast4.trim().length < 4) {
        setGatewayError('يرجى إدخال آخر 4 أرقام من البطاقة المحلية');
        return;
      }
    }
    setPaymentGatewayStep(null);
    onCompleteOrder(form);
    setForm(INITIAL_FORM);
  };

  const handleCopy = (field: 'iban' | 'alias', value: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white w-full max-w-xl h-full shadow-2xl flex flex-col overflow-hidden">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between shrink-0 bg-white">
          <div className="flex items-center gap-2.5">
            {paymentGatewayStep ? (
              <button
                type="button"
                onClick={() => setPaymentGatewayStep(null)}
                aria-label="العودة لنموذج الطلب"
                className="w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-100"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <ShoppingBag className="w-5 h-5 text-teal-700" />
            )}
            <div>
              <h2 id="drawer-title" className="font-display text-lg font-extrabold text-slate-900">
                {paymentGatewayStep ? 'إتمام الدفع المحلي الآمن' : 'سلة التسوق وإتمام الطلب'}
              </h2>
              {!paymentGatewayStep && (
                <p className="text-xs text-slate-500 tabular-nums">
                  {totals.itemCount} {totals.itemCount === 1 ? 'حذاء' : 'أحذية'} في السلة
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق سلة التسوق"
            className="w-10 h-10 rounded-xl border border-slate-200 flex items-center justify-center text-slate-600 hover:bg-slate-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 mb-4">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900 mb-1">
              سلة التسوق فارغة حالياً
            </h3>
            <p className="text-sm text-slate-500 mb-6 max-w-xs">
              اختر حذاءك المريح وحدد مقاسك بالسنتيمتر لإتمام الطلب في دقيقة واحدة.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="bg-teal-700 hover:bg-teal-800 text-white text-sm font-bold px-6 py-3 rounded-xl transition-colors"
            >
              تصفح الأحذية
            </button>
          </div>
        ) : paymentGatewayStep ? (
          /* Simulated Local Libyan Payment Gateway Modal Step */
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
            <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-700">المبلغ المطلوب دفعه:</span>
              <span className="text-xl font-extrabold text-teal-700 tabular-nums">
                {totals.totalLyd} د.ل
              </span>
            </div>

            {paymentGatewayStep === 'sadad_mobicash' && (
              <div className="space-y-4 border border-slate-200 rounded-2xl p-5 bg-white">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    التحقق عبر سداد / إدفع لي / موبي كاش
                  </h3>
                  <Lock className="w-4 h-4 text-teal-700" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed">
                  تم إرسال رمز تأكيد (OTP) تجريبي إلى الرقم{' '}
                  <span className="font-bold text-slate-900 tabular-nums" dir="ltr">
                    {form.phone}
                  </span>
                  . أدخل الرمز لإتمام الخصم الفوري مع شحن مجاني.
                </p>
                <div>
                  <label
                    htmlFor="otp-input"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    رمز التحقق (OTP)
                  </label>
                  <input
                    id="otp-input"
                    type="text"
                    inputMode="numeric"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => {
                      setOtpCode(e.target.value);
                      setGatewayError('');
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-center text-lg font-bold tracking-widest tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                    placeholder="4829"
                  />
                </div>
                {gatewayError && (
                  <p className="text-xs font-semibold text-red-600">{gatewayError}</p>
                )}
                <button
                  type="button"
                  onClick={handleConfirmGateway}
                  className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm py-3.5 rounded-xl transition-colors"
                >
                  تأكيد الدفع ({totals.totalLyd} د.ل)
                </button>
              </div>
            )}

            {paymentGatewayStep === 'lypay_onepay' && (
              <div className="space-y-4 border border-slate-200 rounded-2xl p-5 bg-white">
                <h3 className="font-display text-base font-extrabold text-slate-900">
                  التحويل الفوري عبر LYPay / OnePay
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  امسح رمز QR من تطبيق مصرفك أو انسخ المعرّف الفوري لإتمام التحويل بدون رسوم توصيل:
                </p>

                {/* Crisp Inline SVG QR Placeholder */}
                <div className="flex flex-col items-center justify-center bg-slate-50 border border-slate-200 rounded-xl p-4">
                  <svg
                    viewBox="0 0 100 100"
                    className="w-32 h-32 text-slate-900"
                    role="img"
                    aria-label="رمز الاستجابة السريعة LYPay"
                  >
                    <rect width="100" height="100" fill="white" rx="6" />
                    <path
                      fill="currentColor"
                      d="M10 10h24v24H10zm6 6v12h12V16zm50-6h24v24H66zm6 6v12h12V16zM10 66h24v24H10zm6 6v12h12V72zm26-56h8v8h-8zm12 0h6v14h-6zm-12 16h10v6H42zm14 10h8v8h-8zm-40 8h8v8H16zm14 0h10v10H30zm18 0h12v6H48zm18 0h8v12h-8zm12 4h12v8H78zM42 54h8v10h-8zm14 4h10v8H56zm14 8h10v8H70zm14 0h6v12h-6zM42 72h8v18h-8zm14 4h10v14H56zm14 8h10v6H70zm14-4h6v10h-6z"
                    />
                  </svg>
                  <span className="text-[11px] font-semibold text-slate-500 mt-2">
                    متجر خُطوة للأحذية — طرابلس
                  </span>
                </div>

                {/* Copyable Alias & IBAN */}
                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                    <div>
                      <span className="block text-slate-500">معرّف LYPay / OnePay</span>
                      <span className="font-bold text-slate-900 text-sm" dir="ltr">
                        KHOTWA.LY
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('alias', 'KHOTWA.LY')}
                      className="inline-flex items-center gap-1 text-teal-700 font-bold px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                    >
                      {copiedField === 'alias' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" />
                          <span>تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center justify-between bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5">
                    <div>
                      <span className="block text-slate-500">رقم الآيبان (IBAN)</span>
                      <span className="font-bold text-slate-900 tabular-nums" dir="ltr">
                        LY48 0010 0041 9283 0012
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy('iban', 'LY480010004192830012')}
                      className="inline-flex items-center gap-1 text-teal-700 font-bold px-2.5 py-1.5 rounded-lg bg-white border border-slate-200"
                    >
                      {copiedField === 'iban' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" />
                          <span>تم النسخ</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>نسخ</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleConfirmGateway}
                  className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm py-3.5 rounded-xl transition-colors"
                >
                  تم التحويل — تأكيد فوري للطلب
                </button>
              </div>
            )}

            {paymentGatewayStep === 'local_card' && (
              <div className="space-y-4 border border-slate-200 rounded-2xl p-5 bg-white">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-base font-extrabold text-slate-900">
                    بوابة البطاقة المحلية (نمو / معاملات)
                  </h3>
                  <Lock className="w-4 h-4 text-teal-700" />
                </div>
                <p className="text-xs text-slate-600">
                  أدخل آخر 4 أرقام من بطاقتك المصرفية المحلية لتأكيد عملية الدفع المشفرة:
                </p>
                <div>
                  <label
                    htmlFor="card-last4"
                    className="block text-xs font-bold text-slate-700 mb-1.5"
                  >
                    آخر 4 أرقام من البطاقة
                  </label>
                  <input
                    id="card-last4"
                    type="text"
                    inputMode="numeric"
                    maxLength={4}
                    value={cardLast4}
                    onChange={(e) => {
                      setCardLast4(e.target.value);
                      setGatewayError('');
                    }}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-center text-lg font-bold tracking-widest tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700"
                  />
                </div>
                {gatewayError && (
                  <p className="text-xs font-semibold text-red-600">{gatewayError}</p>
                )}
                <button
                  type="button"
                  onClick={handleConfirmGateway}
                  className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm py-3.5 rounded-xl transition-colors"
                >
                  إتمام الدفع الآمن ({totals.totalLyd} د.ل)
                </button>
              </div>
            )}

            <div className="flex items-center gap-2 text-xs text-slate-600 justify-center">
              <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
              <span>دفع آمن 100% — محمي بضمان الاسترداد الفوري خلال 24 ساعة</span>
            </div>
          </div>
        ) : (
          /* Cart Items + Frictionless 1-Page Checkout Form */
          <form onSubmit={handleSubmitCheckout} className="flex-1 min-h-0 flex flex-col overflow-hidden">
            <div className="p-4 sm:p-5 space-y-6 flex-1 overflow-y-auto">
              {/* Itemized Cart */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={item.key}
                    className="flex items-center gap-3 bg-slate-50 border border-slate-200/80 rounded-xl p-3"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden bg-white border border-slate-100 shrink-0">
                      <ShoeImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-bold text-slate-900 truncate">{item.name}</h3>
                      <p className="text-xs text-slate-500 mt-0.5 tabular-nums">
                        اللون: {item.colorName} <span aria-hidden="true">·</span> المقاس: {item.size} ({item.sizeCm} سم)
                      </p>
                      <p className="text-sm font-extrabold text-teal-700 mt-1 tabular-nums">
                        {item.priceLyd * item.quantity} د.ل
                      </p>
                    </div>

                    <div className="flex flex-col items-end gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.key)}
                        aria-label={`حذف ${item.name} من السلة`}
                        className="text-slate-400 hover:text-red-600 transition-colors p-1"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <div className="inline-flex items-center border border-slate-200 bg-white rounded-lg">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, 1)}
                          aria-label={`زيادة كمية ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-r-lg"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.key, -1)}
                          aria-label={`إنقاص كمية ${item.name}`}
                          className="w-7 h-7 flex items-center justify-center text-slate-700 hover:bg-slate-100 rounded-l-lg"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Section 1: Customer Info */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  1. بيانات المستلم
                </h3>
                <div>
                  <label htmlFor="checkout-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    الاسم الكامل *
                  </label>
                  <input
                    id="checkout-name"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="مثال: محمد سالم الزنتاني"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                      errors.fullName ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-600 font-semibold mt-1">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    رقم الهاتف الليبي *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    dir="ltr"
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="091xxxxxxx"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm text-right tabular-nums focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                      errors.phone ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-600 font-semibold mt-1">{errors.phone}</p>
                  )}

                  <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-700 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={form.whatsappAlerts}
                      onChange={(e) => handleFieldChange('whatsappAlerts', e.target.checked)}
                      className="w-4 h-4 rounded border-slate-300 text-teal-700 focus:ring-teal-700"
                    />
                    <MessageCircle className="w-3.5 h-3.5 text-green-600" />
                    <span>تفعيل تنبيهات حالة الطلب عبر واتساب</span>
                  </label>
                </div>
              </div>

              {/* Section 2: Libyan Location Selector */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <h3 className="font-display text-sm font-extrabold text-slate-900">
                  2. عنوان التوصيل في ليبيا
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label htmlFor="checkout-city" className="block text-xs font-semibold text-slate-700 mb-1">
                      المدينة *
                    </label>
                    <select
                      id="checkout-city"
                      value={form.cityId}
                      onChange={(e) =>
                        handleFieldChange('cityId', e.target.value as LibyanCityId)
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-white text-sm font-semibold text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-700"
                    >
                      {LIBYAN_CITIES.map((city) => (
                        <option key={city.id} value={city.id}>
                          {city.nameAr} ({city.baseDeliveryFeeLyd} د.ل)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 flex flex-col justify-center">
                    <span className="text-[11px] text-slate-500">رسوم التوصيل لمدينة {totals.cityNameAr}</span>
                    {totals.isFreeOnlineDelivery ? (
                      <div className="flex items-center gap-2 mt-0.5">
                        <span className="text-xs font-bold text-green-700">
                          مجاني (0 د.ل)
                        </span>
                        <span className="text-[11px] text-slate-500 line-through tabular-nums">
                          {totals.baseCityFeeLyd} د.ل
                        </span>
                      </div>
                    ) : (
                      <span className="text-xs font-bold text-slate-900 tabular-nums mt-0.5">
                        {totals.finalFeeLyd} د.ل · {totals.estimatedDays}
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="checkout-area" className="block text-xs font-semibold text-slate-700 mb-1">
                    المنطقة والشارع / أقرب نقطة دالة *
                  </label>
                  <input
                    id="checkout-area"
                    type="text"
                    value={form.areaStreet}
                    onChange={(e) => handleFieldChange('areaStreet', e.target.value)}
                    placeholder="مثال: حي الأندلس، قرب جزيرة الغيران"
                    className={`w-full px-3.5 py-2.5 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-teal-700 ${
                      errors.areaStreet ? 'border-red-500 bg-red-50/40' : 'border-slate-300 bg-white'
                    }`}
                  />
                  {errors.areaStreet && (
                    <p className="text-xs text-red-600 font-semibold mt-1">{errors.areaStreet}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="checkout-maps" className="block text-xs font-semibold text-slate-700 mb-1">
                    رابط الموقع على الخريطة (Google Maps — اختياري)
                  </label>
                  <div className="relative">
                    <MapPin className="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="checkout-maps"
                      type="url"
                      dir="ltr"
                      value={form.googleMapsUrl}
                      onChange={(e) => handleFieldChange('googleMapsUrl', e.target.value)}
                      placeholder="https://maps.google.com/..."
                      className="w-full pr-9 pl-3.5 py-2 rounded-xl border border-slate-300 bg-white text-xs text-right focus:outline-none focus:ring-2 focus:ring-teal-700"
                    />
                  </div>
                </div>
              </div>

              {/* Section 3: Libyan Local Payment Selector */}
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-extrabold text-slate-900">
                    3. طريقة الدفع المحلية
                  </h3>
                  <span className="text-[11px] font-bold text-green-700">
                    توصيل مجاني عند الدفع الإلكتروني!
                  </span>
                </div>

                <div className="space-y-2">
                  {PAYMENT_METHODS.map((method, index) => {
                    const selected = form.paymentMethodId === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors ${
                          selected
                            ? 'border-teal-700 bg-teal-50/40'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <input
                          type="radio"
                          name="paymentMethod"
                          value={method.id}
                          checked={selected}
                          onChange={() => handleFieldChange('paymentMethodId', method.id)}
                          className="mt-1 text-teal-700 focus:ring-teal-700"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-bold text-slate-900">
                            {index < 3 ? `${index + 1}. ` : ''}
                            {method.title}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">{method.subtitle}</p>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sticky Checkout Footer */}
            <div className="border-t border-slate-200 bg-slate-50 p-4 sm:p-5 space-y-3 shrink-0">
              <div className="space-y-1.5 text-xs sm:text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>قيمة الأحذية</span>
                  <span className="font-bold tabular-nums">{totals.subtotalLyd} د.ل</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>التوصيل إلى {totals.cityNameAr}</span>
                  {totals.isFreeOnlineDelivery ? (
                    <span className="font-bold text-green-700">
                      توصيل مجاني عند الدفع الإلكتروني! (0 د.ل)
                    </span>
                  ) : (
                    <span className="font-bold tabular-nums">{totals.finalFeeLyd} د.ل</span>
                  )}
                </div>
                <div className="flex justify-between text-base font-extrabold text-slate-900 pt-1.5 border-t border-slate-200">
                  <span>الإجمالي النهائي</span>
                  <span data-testid="checkout-total" className="tabular-nums text-teal-700">
                    {totals.totalLyd} د.ل
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm sm:text-base py-3.5 rounded-xl transition-colors min-h-[48px]"
              >
                تأكيد والدفع ({totals.totalLyd} د.ل)
              </button>

              <div className="flex items-center justify-center gap-2 text-xs text-slate-700">
                <ShieldCheck className="w-4 h-4 text-green-600 shrink-0" />
                <span className="font-semibold">
                  دفع آمن 100% — محمي بضمان الاسترداد الفوري خلال 24 ساعة
                </span>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

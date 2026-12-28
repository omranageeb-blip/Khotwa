import { EU_SIZE_TO_CM, LIBYAN_CITIES, PAYMENT_METHODS } from '../data/catalog';
import {
  CartItem,
  CheckoutFormData,
  CheckoutValidationErrors,
  FilterState,
  LibyanCityId,
  OrderRecord,
  PaymentMethodId,
  ReturnReason,
  ReturnRequest,
  ReturnResolution,
  ShoeProduct,
  ShoeSize,
} from '../types/store';

export const DEFAULT_FILTERS: FilterState = {
  gender: 'الكل',
  category: 'الكل',
  size: null,
  color: null,
};

export function filterShoes(shoes: ShoeProduct[], filters: FilterState): ShoeProduct[] {
  return shoes.filter((shoe) => {
    if (filters.gender !== 'الكل' && !shoe.genders.includes(filters.gender)) {
      return false;
    }
    if (filters.category !== 'الكل' && shoe.category !== filters.category) {
      return false;
    }
    if (filters.size !== null && !shoe.availableSizes.includes(filters.size)) {
      return false;
    }
    if (filters.color !== null && !shoe.colors.some((c) => c.name === filters.color)) {
      return false;
    }
    return true;
  });
}

export function countActiveFilters(filters: FilterState): number {
  let count = 0;
  if (filters.gender !== 'الكل') count += 1;
  if (filters.category !== 'الكل') count += 1;
  if (filters.size !== null) count += 1;
  if (filters.color !== null) count += 1;
  return count;
}

export function getSizeCm(size: ShoeSize): number {
  return EU_SIZE_TO_CM[size];
}

export function recommendSizeFromCm(footLengthCm: number): ShoeSize {
  const targetWithComfortAllowance = footLengthCm + 0.5;
  const entries = (Object.entries(EU_SIZE_TO_CM) as Array<[string, number]>).map(
    ([size, cm]) => [Number(size) as ShoeSize, cm] as const,
  );
  for (const [size, cm] of entries) {
    if (cm >= targetWithComfortAllowance) {
      return size;
    }
  }
  return 45;
}

export function getCityById(cityId: LibyanCityId) {
  return LIBYAN_CITIES.find((c) => c.id === cityId) ?? LIBYAN_CITIES[0];
}

export function getPaymentMethodById(paymentMethodId: PaymentMethodId) {
  return PAYMENT_METHODS.find((p) => p.id === paymentMethodId) ?? PAYMENT_METHODS[0];
}

export function calculateShippingDetails(
  cityId: LibyanCityId,
  paymentMethodId: PaymentMethodId,
  subtotalLyd: number,
): {
  baseCityFeeLyd: number;
  finalFeeLyd: number;
  isFreeOnlineDelivery: boolean;
  cityNameAr: string;
  estimatedDays: string;
} {
  const city = getCityById(cityId);
  const method = getPaymentMethodById(paymentMethodId);

  if (subtotalLyd <= 0) {
    return {
      baseCityFeeLyd: city.baseDeliveryFeeLyd,
      finalFeeLyd: 0,
      isFreeOnlineDelivery: false,
      cityNameAr: city.nameAr,
      estimatedDays: city.estimatedDays,
    };
  }

  const isFreeOnlineDelivery = method.isOnline;
  return {
    baseCityFeeLyd: city.baseDeliveryFeeLyd,
    finalFeeLyd: isFreeOnlineDelivery ? 0 : city.baseDeliveryFeeLyd,
    isFreeOnlineDelivery,
    cityNameAr: city.nameAr,
    estimatedDays: city.estimatedDays,
  };
}

export function calculateOrderTotals(
  items: CartItem[],
  cityId: LibyanCityId,
  paymentMethodId: PaymentMethodId,
) {
  const subtotalLyd = items.reduce((sum, item) => sum + item.priceLyd * item.quantity, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = calculateShippingDetails(cityId, paymentMethodId, subtotalLyd);
  const totalLyd = subtotalLyd + shipping.finalFeeLyd;

  return {
    itemCount,
    subtotalLyd,
    ...shipping,
    totalLyd,
  };
}

export function normalizeLibyanPhone(raw: string): string {
  return raw.replace(/[\s\-()]/g, '').trim();
}

export function validateCheckoutForm(form: CheckoutFormData): CheckoutValidationErrors {
  const errors: CheckoutValidationErrors = {};
  const trimmedName = form.fullName.trim();
  const normalizedPhone = normalizeLibyanPhone(form.phone);
  const trimmedArea = form.areaStreet.trim();

  if (trimmedName.length < 3) {
    errors.fullName = 'يرجى إدخال الاسم الكامل (3 أحرف على الأقل)';
  }

  // Accepts standard Libyan mobile formats like 091xxxxxxx, 092xxxxxxx, 094xxxxxxx, +21891xxxxxxx
  const libyanPhoneRegex = /^(?:\+?218|0)?9[1-6]\d{7}$/;
  if (!libyanPhoneRegex.test(normalizedPhone)) {
    errors.phone = 'يرجى إدخال رقم هاتف ليبي صحيح (مثال: 0912345678)';
  }

  if (trimmedArea.length < 4) {
    errors.areaStreet = 'يرجى كتابة اسم المنطقة أو الشارع لتسهيل التوصيل';
  }

  return errors;
}

export function createOrderRecord(
  items: CartItem[],
  form: CheckoutFormData,
  seedNumber?: number,
): OrderRecord {
  const totals = calculateOrderTotals(items, form.cityId, form.paymentMethodId);
  const paymentMethod = getPaymentMethodById(form.paymentMethodId);
  const numericSuffix = seedNumber ?? Math.floor(1000 + Math.random() * 9000);

  return {
    orderId: `KHT-${numericSuffix}`,
    createdAt: new Date().toISOString(),
    customerName: form.fullName.trim(),
    phone: normalizeLibyanPhone(form.phone),
    whatsappAlerts: form.whatsappAlerts,
    cityName: totals.cityNameAr,
    areaStreet: form.areaStreet.trim(),
    googleMapsUrl: form.googleMapsUrl.trim() || undefined,
    paymentMethodTitle: paymentMethod.title,
    isOnlinePayment: paymentMethod.isOnline,
    items: items.map((item) => ({ ...item })),
    subtotalLyd: totals.subtotalLyd,
    deliveryFeeLyd: totals.finalFeeLyd,
    totalLyd: totals.totalLyd,
    stage: 0,
  };
}

export function createReturnRequest(
  order: OrderRecord,
  reason: ReturnReason,
  resolution: ReturnResolution,
  seedNumber?: number,
): ReturnRequest {
  const suffix = seedNumber ?? Math.floor(100 + Math.random() * 900);
  return {
    returnId: `RET-${suffix}`,
    reason,
    resolution,
    createdAt: new Date().toISOString(),
    refundAmountLyd: order.totalLyd,
  };
}

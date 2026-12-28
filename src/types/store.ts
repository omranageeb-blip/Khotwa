export type GenderOption = 'الكل' | 'رجالي' | 'نسائي';

export type CategoryOption =
  | 'الكل'
  | 'طبي للوقوف الطويل'
  | 'رياضي ومشي'
  | 'كاجوال يومي'
  | 'رسمي';

export type ShoeCategory = Exclude<CategoryOption, 'الكل'>;

export type ShoeSize = 38 | 39 | 40 | 41 | 42 | 43 | 44 | 45;

export type ShoeColorName = 'أسود' | 'أبيض' | 'كحلي' | 'بني' | 'رمادي';

export type FitProfile =
  | 'قالب مضبوط'
  | 'قالب صغير - خذ مقاس أكبر'
  | 'قالب مريح للقدم العريضة';

export interface ShoeColorVariant {
  name: ShoeColorName;
  hex: string;
  image: string;
  /** Subtle visual filter used when previewing secondary colorways on the studio shot */
  previewToneClass?: string;
}

export interface ShoeProduct {
  id: string;
  name: string;
  englishSubtitle: string;
  category: ShoeCategory;
  shortTag: 'طبي' | 'رياضي' | 'كاجوال' | 'رسمي';
  genders: Array<'رجالي' | 'نسائي'>;
  priceLyd: number;
  fitProfile: FitProfile;
  availableSizes: ShoeSize[];
  colors: ShoeColorVariant[];
  description: string;
  medicalSpecs: {
    insole: string;
    midsole: string;
    upper: string;
    weightGrams: number;
    archSupport: string;
  };
  flexibilityNote: string;
  deliveryHighlight: string;
}

export interface FilterState {
  gender: GenderOption;
  category: CategoryOption;
  size: ShoeSize | null;
  color: ShoeColorName | null;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  colorName: ShoeColorName;
  colorHex: string;
  size: ShoeSize;
  sizeCm: number;
  priceLyd: number;
  quantity: number;
}

export type LibyanCityId =
  | 'tripoli'
  | 'benghazi'
  | 'misrata'
  | 'zawiya'
  | 'bayda'
  | 'sabha'
  | 'zuwara'
  | 'ajdabiya'
  | 'khoms'
  | 'kufra';

export interface LibyanCity {
  id: LibyanCityId;
  nameAr: string;
  baseDeliveryFeeLyd: number;
  estimatedDays: string;
}

export type PaymentMethodId = 'sadad_mobicash' | 'lypay_onepay' | 'local_card' | 'cod';

export interface PaymentMethodOption {
  id: PaymentMethodId;
  title: string;
  subtitle: string;
  isOnline: boolean;
  gatewayProviderHint: string;
}

export interface CheckoutFormData {
  fullName: string;
  phone: string;
  whatsappAlerts: boolean;
  cityId: LibyanCityId;
  areaStreet: string;
  googleMapsUrl: string;
  paymentMethodId: PaymentMethodId;
}

export interface CheckoutValidationErrors {
  fullName?: string;
  phone?: string;
  areaStreet?: string;
}

export type OrderTrackingStage = 0 | 1 | 2 | 3;

export type ReturnReason = 'المقاس غير مناسب' | 'اللون مختلف' | 'الراحة غير مناسبة';
export type ReturnResolution = 'استرداد فوري عبر LYPay' | 'استبدال مجاني للمقاس';

export interface ReturnRequest {
  returnId: string;
  reason: ReturnReason;
  resolution: ReturnResolution;
  createdAt: string;
  refundAmountLyd: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  whatsappAlerts: boolean;
  cityName: string;
  areaStreet: string;
  googleMapsUrl?: string;
  paymentMethodTitle: string;
  isOnlinePayment: boolean;
  items: CartItem[];
  subtotalLyd: number;
  deliveryFeeLyd: number;
  totalLyd: number;
  stage: OrderTrackingStage;
  returnRequest?: ReturnRequest;
}

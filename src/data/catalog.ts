import {
  CategoryOption,
  GenderOption,
  LibyanCity,
  PaymentMethodOption,
  ShoeColorName,
  ShoeProduct,
  ShoeSize,
} from '../types/store';

export const HERO_IMAGE = '/src/assets/images/hero_khotwa_sneaker_1795309132182.jpg';

export const EU_SIZE_TO_CM: Record<ShoeSize, number> = {
  38: 24.0,
  39: 24.7,
  40: 25.3,
  41: 26.0,
  42: 26.5,
  43: 27.3,
  44: 28.0,
  45: 28.5,
};

export const ALL_SIZES: ShoeSize[] = [38, 39, 40, 41, 42, 43, 44, 45];

export const GENDER_OPTIONS: GenderOption[] = ['الكل', 'رجالي', 'نسائي'];

export const CATEGORY_OPTIONS: CategoryOption[] = [
  'الكل',
  'طبي للوقوف الطويل',
  'رياضي ومشي',
  'كاجوال يومي',
  'رسمي',
];

export const COLOR_OPTIONS: Array<{ name: ShoeColorName; hex: string }> = [
  { name: 'أسود', hex: '#111827' },
  { name: 'أبيض', hex: '#F1F5F9' },
  { name: 'كحلي', hex: '#1E3A5F' },
  { name: 'بني', hex: '#7C4A27' },
  { name: 'رمادي', hex: '#64748B' },
];

export const LIBYAN_CITIES: LibyanCity[] = [
  { id: 'tripoli', nameAr: 'طرابلس', baseDeliveryFeeLyd: 10, estimatedDays: 'خلال 24 ساعة' },
  { id: 'benghazi', nameAr: 'بنغازي', baseDeliveryFeeLyd: 25, estimatedDays: '2 - 3 أيام عمل' },
  { id: 'misrata', nameAr: 'مصراتة', baseDeliveryFeeLyd: 25, estimatedDays: '1 - 2 يوم عمل' },
  { id: 'zawiya', nameAr: 'الزاوية', baseDeliveryFeeLyd: 25, estimatedDays: '1 - 2 يوم عمل' },
  { id: 'bayda', nameAr: 'البيضاء', baseDeliveryFeeLyd: 25, estimatedDays: '2 - 4 أيام عمل' },
  { id: 'sabha', nameAr: 'سبها', baseDeliveryFeeLyd: 25, estimatedDays: '3 - 4 أيام عمل' },
  { id: 'zuwara', nameAr: 'زوارة', baseDeliveryFeeLyd: 25, estimatedDays: '1 - 2 يوم عمل' },
  { id: 'ajdabiya', nameAr: 'أجدابيا', baseDeliveryFeeLyd: 25, estimatedDays: '2 - 3 أيام عمل' },
  { id: 'khoms', nameAr: 'الخمس', baseDeliveryFeeLyd: 25, estimatedDays: '1 - 2 يوم عمل' },
  { id: 'kufra', nameAr: 'الكفرة', baseDeliveryFeeLyd: 25, estimatedDays: '3 - 5 أيام عمل' },
];

export const PAYMENT_METHODS: PaymentMethodOption[] = [
  {
    id: 'sadad_mobicash',
    title: 'سداد / إدفع لي / موبي كاش',
    subtitle: 'دفع فوري برمز التحقق (OTP) — توصيل مجاني 0 د.ل',
    isOnline: true,
    gatewayProviderHint: 'Plutu / Sadad / MobiCash',
  },
  {
    id: 'lypay_onepay',
    title: 'التحويل الفوري (LYPay / OnePay)',
    subtitle: 'تحويل مباشر عبر IBAN أو رمز QR — توصيل مجاني 0 د.ل',
    isOnline: true,
    gatewayProviderHint: 'LYPay / OnePay Instant',
  },
  {
    id: 'local_card',
    title: 'البطاقة المصرفية المحلية (نمو / معاملات)',
    subtitle: 'بطاقات المصارف الليبية المحلية — توصيل مجاني 0 د.ل',
    isOnline: true,
    gatewayProviderHint: 'Moamalat / Nomow / DPay',
  },
  {
    id: 'cod',
    title: 'الدفع نقداً عند الاستلام',
    subtitle: 'ادفع للمندوب بعد معاينة الحذاء (تُطبق رسوم المدينة)',
    isOnline: false,
    gatewayProviderHint: 'Cash on Delivery',
  },
];

export const SHOE_CATALOG: ShoeProduct[] = [
  {
    id: 'khotwa-comfort-cloud',
    name: 'سحابة الراحة الطبية',
    englishSubtitle: 'Comfort Cloud Ortho',
    category: 'طبي للوقوف الطويل',
    shortTag: 'طبي',
    genders: ['رجالي', 'نسائي'],
    priceLyd: 245,
    fitProfile: 'قالب مضبوط',
    availableSizes: [38, 39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'رمادي',
        hex: '#64748B',
        image: '/src/assets/images/shoe_comfort_cloud_ortho_1795309131939.jpg',
      },
      {
        name: 'أسود',
        hex: '#111827',
        image: '/src/assets/images/shoe_oasis_air_walk_1795309131844.jpg',
      },
      {
        name: 'كحلي',
        hex: '#1E3A5F',
        image: '/src/assets/images/shoe_tripoli_run_pro_1795309132191.jpg',
      },
    ],
    description:
      'مصمم خصيصاً للأطباء، المعلمين، وأصحاب العمل المكتبي والميداني ممن يقفون لأكثر من 8 ساعات يومياً، مع نعل داخلي يوزع ضغط الكعب ويخفف آلام باطن القدم.',
    medicalSpecs: {
      insole: 'نعل طبي ميموري فوم متعدد الكثافة قابل للإزالة والغسل',
      midsole: 'فوم EVA مزدوج الامتصاص للصدمات بسماكة 32 ملم عند الكعب',
      upper: 'شبك نسيجي ثلاثي الأبعاد يسمح بتهوية القدم في حرارة الصيف الليبي',
      weightGrams: 265,
      archSupport: 'دعم تشريحي متوسط إلى عالٍ لقوس القدم لتقليل إجهاد الظهر',
    },
    flexibilityNote: 'نعل مرن ينثني عند مقدمة المشط بزاوية طبيعية 45 درجة مع ثبات كامل للكعب.',
    deliveryHighlight: 'توصيل خلال 24 ساعة في طرابلس و48-72 ساعة لباقي المدن.',
  },
  {
    id: 'tripoli-run-pro',
    name: 'طرابلس رن برو',
    englishSubtitle: 'Tripoli Run Pro',
    category: 'رياضي ومشي',
    shortTag: 'رياضي',
    genders: ['رجالي'],
    priceLyd: 280,
    fitProfile: 'قالب مضبوط',
    availableSizes: [40, 41, 42, 43, 44, 45],
    colors: [
      {
        name: 'كحلي',
        hex: '#1E3A5F',
        image: '/src/assets/images/shoe_tripoli_run_pro_1795309132191.jpg',
      },
      {
        name: 'أسود',
        hex: '#111827',
        image: '/src/assets/images/shoe_oasis_air_walk_1795309131844.jpg',
      },
      {
        name: 'أبيض',
        hex: '#F1F5F9',
        image: '/src/assets/images/shoe_khotwa_soft_knit_1795309132343.jpg',
      },
    ],
    description:
      'حذاء جري ومشي يومي عالي الاستجابة يمنحك ارتداداً خفيفاً مع كل خطوة على الكورنيش أو في النادي، مع تثبيت ذكي حول الكاحل.',
    medicalSpecs: {
      insole: 'بطانة OrthoLite مسامية مقاومة للبكتيريا والروائح',
      midsole: 'نعل رغوي خفيف عالي الارتداد لامتصاص صدمات الأسفلت',
      upper: 'حياكة هندسية بدون خياطات داخلية لمنع الاحتكاك',
      weightGrams: 248,
      archSupport: 'ثبات متوازن للكعب وتقوس مريح للقدم الطبيعية',
    },
    flexibilityNote: 'أخاديد مرونة عرضية تحت المشط تمنحك انطلاقة سلسة دون إجهاد الساق.',
    deliveryHighlight: 'شحن فوري مع ضمان تجربة المقاس لمدة 24 ساعة.',
  },
  {
    id: 'khotwa-soft-knit',
    name: 'خطوة سوفت نسائي',
    englishSubtitle: 'Khotwa Soft Knit',
    category: 'طبي للوقوف الطويل',
    shortTag: 'طبي',
    genders: ['نسائي'],
    priceLyd: 215,
    fitProfile: 'قالب مريح للقدم العريضة',
    availableSizes: [38, 39, 40, 41],
    colors: [
      {
        name: 'أبيض',
        hex: '#F1F5F9',
        image: '/src/assets/images/shoe_khotwa_soft_knit_1795309132343.jpg',
      },
      {
        name: 'رمادي',
        hex: '#64748B',
        image: '/src/assets/images/shoe_comfort_cloud_ortho_1795309131939.jpg',
      },
      {
        name: 'كحلي',
        hex: '#1E3A5F',
        image: '/src/assets/images/shoe_madar_ultra_support_1795309131522.jpg',
      },
    ],
    description:
      'تصميم سهل الارتداء بدون أربطة بخامة محاكة ناعمة تتكيف مع شكل القدم وتخفف الضغط عن الأصابع، مثالي للعمل والجامعة والمشي اليومي.',
    medicalSpecs: {
      insole: 'وسادة كعب هلامية مع دعم ناعم لقوس القدم النسائي',
      midsole: 'نعل منحوت خفيف الوزن يقلل الإحساس بخشونة الأرض',
      upper: 'قماش محاك مرن يتمدد بلطف دون ضغط على عظمة المشط',
      weightGrams: 210,
      archSupport: 'دعم طبي مرن مناسب للوقوف الطويل والقدم الحساسة',
    },
    flexibilityNote: 'وزن ريشي مع مرونة كاملة في الجزء الأمامي لراحة فورية من أول يوم.',
    deliveryHighlight: 'استبدال مجاني للمقاس خلال 24 ساعة في حال عدم الملاءمة.',
  },
  {
    id: 'oasis-air-walk',
    name: 'واحة إير للمشي',
    englishSubtitle: 'Oasis Air Walk',
    category: 'رياضي ومشي',
    shortTag: 'رياضي',
    genders: ['رجالي', 'نسائي'],
    priceLyd: 195,
    fitProfile: 'قالب صغير - خذ مقاس أكبر',
    availableSizes: [38, 39, 40, 41, 42, 43],
    colors: [
      {
        name: 'أسود',
        hex: '#111827',
        image: '/src/assets/images/shoe_oasis_air_walk_1795309131844.jpg',
      },
      {
        name: 'رمادي',
        hex: '#64748B',
        image: '/src/assets/images/shoe_comfort_cloud_ortho_1795309131939.jpg',
      },
      {
        name: 'أبيض',
        hex: '#F1F5F9',
        image: '/src/assets/images/shoe_naseem_flex_slipon_1795309132255.jpg',
      },
    ],
    description:
      'حذاء مشي مزود بوحدات هوائية مدمجة في النعل لامتصاص الصدمات وتقليل الضغط على الركبتين والمفاصل أثناء المشي لمسافات طويلة.',
    medicalSpecs: {
      insole: 'فرش طبي مثقب للتهوية وامتصاص الرطوبة',
      midsole: 'كبسولات هوائية مرئية تحت الكعب والمشط لتوزيع الوزن',
      upper: 'شبك مقوى يتحمل الاستخدام اليومي المتكرر',
      weightGrams: 275,
      archSupport: 'تثبيت مريح للكعب مع تدرج متوازن بين الكعب والمقدمة',
    },
    flexibilityNote: 'مرونة متدرجة تحمي المفصل وتمنح ثباتاً عالياً على الأرصفة الملساء.',
    deliveryHighlight: 'توصيل لجميع المدن الليبية مع إمكانية الدفع الإلكتروني المجاني.',
  },
  {
    id: 'asala-leather-casual',
    name: 'أصالة كاجوال جلد',
    englishSubtitle: 'Asala Everyday Leather',
    category: 'كاجوال يومي',
    shortTag: 'كاجوال',
    genders: ['رجالي'],
    priceLyd: 260,
    fitProfile: 'قالب مضبوط',
    availableSizes: [40, 41, 42, 43, 44, 45],
    colors: [
      {
        name: 'بني',
        hex: '#7C4A27',
        image: '/src/assets/images/shoe_asala_leather_casual_1795309131616.jpg',
      },
      {
        name: 'أسود',
        hex: '#111827',
        image: '/src/assets/images/shoe_waqar_ortho_formal_1795309132153.jpg',
      },
      {
        name: 'كحلي',
        hex: '#1E3A5F',
        image: '/src/assets/images/shoe_tripoli_run_pro_1795309132191.jpg',
      },
    ],
    description:
      'أناقة الجلد الطبيعي الممزوجة براحة الحذاء الطبي؛ مناسب للعمل اليومي واللقاءات المسائية مع بطانة داخلية فائقة النعومة.',
    medicalSpecs: {
      insole: 'بطانة جلدية مبطنة بفوم لاتكس مريح لا ينضغط بمرور الوقت',
      midsole: 'نعل مطاطي مرن مخيط بالكامل لمتانة تدوم سنوات',
      upper: 'جلد طبيعي معالج مقاوم للتجعد وسهل التنظيف',
      weightGrams: 315,
      archSupport: 'قوس داعم مخفي داخل النعل يحافظ على استقامة القدم',
    },
    flexibilityNote: 'نعل Cupsole مرن يلين سريعاً ليتبع حركة قدمك من الارتداء الأول.',
    deliveryHighlight: 'مشمول بضمان الاسترداد النقدي الفوري خلال 24 ساعة.',
  },
  {
    id: 'naseem-flex-slipon',
    name: 'نسيم اليومي المرن',
    englishSubtitle: 'Naseem Flex Slip-On',
    category: 'كاجوال يومي',
    shortTag: 'كاجوال',
    genders: ['نسائي'],
    priceLyd: 165,
    fitProfile: 'قالب مضبوط',
    availableSizes: [38, 39, 40, 41, 42],
    colors: [
      {
        name: 'أبيض',
        hex: '#F1F5F9',
        image: '/src/assets/images/shoe_naseem_flex_slipon_1795309132255.jpg',
      },
      {
        name: 'بني',
        hex: '#7C4A27',
        image: '/src/assets/images/shoe_tawazun_classic_loafer_1795309131563.jpg',
      },
      {
        name: 'رمادي',
        hex: '#64748B',
        image: '/src/assets/images/shoe_comfort_cloud_ortho_1795309131939.jpg',
      },
    ],
    description:
      'خيارك الأسرع والأخف للمشاوير اليومية والسفر؛ خفيف جداً، يُغسل بسهولة، ويمنح تهوية ممتازة طوال اليوم.',
    medicalSpecs: {
      insole: 'وسادة قطنية مريحة قابلة للإزالة والغسل الآلي',
      midsole: 'نعل محزز من المطاط الطبيعي الخفيف المقاوم للانزلاق',
      upper: 'نسيج كانفاس وقماش محاك ناعم على الكاحل',
      weightGrams: 190,
      archSupport: 'دعم خفيف ومريح للاستخدام اليومي السريع',
    },
    flexibilityNote: 'نعل مقسم بأخاديد مرنة ينثني بسهولة مع كل خطوة.',
    deliveryHighlight: 'أفضل قيمة عملية بسعر 165 د.ل مع توصيل سريع لجميع المدن.',
  },
  {
    id: 'waqar-ortho-formal',
    name: 'وقار الطبي الرسمي',
    englishSubtitle: 'Waqar Ortho Formal',
    category: 'رسمي',
    shortTag: 'رسمي',
    genders: ['رجالي'],
    priceLyd: 340,
    fitProfile: 'قالب صغير - خذ مقاس أكبر',
    availableSizes: [41, 42, 43, 44, 45],
    colors: [
      {
        name: 'أسود',
        hex: '#111827',
        image: '/src/assets/images/shoe_waqar_ortho_formal_1795309132153.jpg',
      },
      {
        name: 'بني',
        hex: '#7C4A27',
        image: '/src/assets/images/shoe_tawazun_classic_loafer_1795309131563.jpg',
      },
    ],
    description:
      'حذاء رسمي كلاسيكي بمظهر فاخر للمناسبات والعمل الإداري، لكن بنعل طبي مخفي يغنيك عن آلام الأحذية الرسمية التقليدية.',
    medicalSpecs: {
      insole: 'فرش طبي مغلف بالجلد الطبيعي لتخفيف ضغط الكعب',
      midsole: 'طبقة امتصاص صدمات مدمجة داخل نعل خارجي مطاطي مرن',
      upper: 'جلد بقري كامل الحبيبات ناعم ومرن حول الأصابع',
      weightGrams: 340,
      archSupport: 'دعم تشريحي متكامل يقلل إرهاق الوقوف في المناسبات',
    },
    flexibilityNote: 'مقدمة مرنة تتفادى قسوة الأحذية الرسمية المعتادة مع ثبات أنيق.',
    deliveryHighlight: 'مرفق بتغليف أنيق واستبدال مجاني للمقاس خلال 24 ساعة.',
  },
  {
    id: 'madar-ultra-support',
    name: 'مدار ألترا الطبي',
    englishSubtitle: 'Madar Ultra Support',
    category: 'طبي للوقوف الطويل',
    shortTag: 'طبي',
    genders: ['رجالي', 'نسائي'],
    priceLyd: 310,
    fitProfile: 'قالب مريح للقدم العريضة',
    availableSizes: [39, 40, 41, 42, 43, 44],
    colors: [
      {
        name: 'كحلي',
        hex: '#1E3A5F',
        image: '/src/assets/images/shoe_madar_ultra_support_1795309131522.jpg',
      },
      {
        name: 'أسود',
        hex: '#111827',
        image: '/src/assets/images/shoe_oasis_air_walk_1795309131844.jpg',
      },
      {
        name: 'رمادي',
        hex: '#64748B',
        image: '/src/assets/images/shoe_comfort_cloud_ortho_1795309131939.jpg',
      },
    ],
    description:
      'أعلى درجات الدعم الطبي لدينا؛ مصمم للمناوبات الطويلة، حالات مسمار الكعب، والقدم المسطحة بفضل نعل Rocker المتوازن.',
    medicalSpecs: {
      insole: 'نعل طبي علاجي بعمق كعب عميق لتثبيت المحور',
      midsole: 'تقنية Rocker ثنائية الكثافة تسهل انتقال الوزن من الكعب للمقدمة',
      upper: 'دعامات جانبية ثابتة مع مقدمة واسعة تمنح الأصابع حرية كاملة',
      weightGrams: 295,
      archSupport: 'دعم قوس عالي الدقة يخفف ضغط اللفافة الأخمصية',
    },
    flexibilityNote: 'تصميم متوازن يجمع بين صلابة الدعم الوسطي ومرونة الانطلاق.',
    deliveryHighlight: 'الأكثر طلباً من الكوادر الطبية في طرابلس وبنغازي ومصراتة.',
  },
  {
    id: 'tawazun-classic-loafer',
    name: 'توازن كلاسيك مريح',
    englishSubtitle: 'Tawazun Classic Loafer',
    category: 'رسمي',
    shortTag: 'رسمي',
    genders: ['رجالي', 'نسائي'],
    priceLyd: 295,
    fitProfile: 'قالب مضبوط',
    availableSizes: [38, 39, 40, 42, 43, 44],
    colors: [
      {
        name: 'بني',
        hex: '#7C4A27',
        image: '/src/assets/images/shoe_tawazun_classic_loafer_1795309131563.jpg',
      },
      {
        name: 'أسود',
        hex: '#111827',
        image: '/src/assets/images/shoe_waqar_ortho_formal_1795309132153.jpg',
      },
      {
        name: 'رمادي',
        hex: '#64748B',
        image: '/src/assets/images/shoe_comfort_cloud_ortho_1795309131939.jpg',
      },
    ],
    description:
      'لوفر شمواه فاخر يجمع بين الإطلالة الكلاسيكية الراقية وراحة الأحذية الرياضية، بدون أربطة لسهولة الارتداء اليومي.',
    medicalSpecs: {
      insole: 'بطانة مبطنة بنظام دعم القوس المخفي وامتصاص الصدمات',
      midsole: 'نعل مطاطي مرن مانع للانزلاق بلون موحد أنيق',
      upper: 'شمواه طبيعي ناعم معالج ضد الغبار والبلل الخفيف',
      weightGrams: 285,
      archSupport: 'دعم متوسط يلائم الاجتماعات والمشاوير الرسمية الطويلة',
    },
    flexibilityNote: 'نعل مرن ينثني بسهولة مع انسيابية المشي دون صوت على الأرضيات.',
    deliveryHighlight: 'توصيل مجاني عند اختيار الدفع الإلكتروني المحلي.',
  },
];

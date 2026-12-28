import test from 'node:test';
import assert from 'node:assert/strict';
import { SHOE_CATALOG } from '../data/catalog';
import {
  calculateOrderTotals,
  calculateShippingDetails,
  countActiveFilters,
  createOrderRecord,
  createReturnRequest,
  DEFAULT_FILTERS,
  filterShoes,
  recommendSizeFromCm,
  validateCheckoutForm,
} from './storeLogic';
import { CartItem, CheckoutFormData } from '../types/store';

test('filterShoes returns all shoes when default filters are active', () => {
  const result = filterShoes(SHOE_CATALOG, DEFAULT_FILTERS);
  assert.equal(result.length, SHOE_CATALOG.length);
  assert.equal(countActiveFilters(DEFAULT_FILTERS), 0);
});

test('filterShoes filters by gender, category, in-stock size, and color accurately', () => {
  const womenMedical = filterShoes(SHOE_CATALOG, {
    gender: 'نسائي',
    category: 'طبي للوقوف الطويل',
    size: 39,
    color: 'رمادي',
  });
  assert.ok(womenMedical.length > 0);
  for (const shoe of womenMedical) {
    assert.ok(shoe.genders.includes('نسائي'));
    assert.equal(shoe.category, 'طبي للوقوف الطويل');
    assert.ok(shoe.availableSizes.includes(39));
    assert.ok(shoe.colors.some((c) => c.name === 'رمادي'));
  }

  const size45Women = filterShoes(SHOE_CATALOG, {
    gender: 'نسائي',
    category: 'الكل',
    size: 45,
    color: null,
  });
  assert.equal(size45Women.length, 0);
});

test('calculateShippingDetails applies 10 LYD Tripoli, 25 LYD outside, and 0 LYD on online payment', () => {
  const tripoliCod = calculateShippingDetails('tripoli', 'cod', 245);
  assert.equal(tripoliCod.baseCityFeeLyd, 10);
  assert.equal(tripoliCod.finalFeeLyd, 10);
  assert.equal(tripoliCod.isFreeOnlineDelivery, false);

  const benghaziCod = calculateShippingDetails('benghazi', 'cod', 245);
  assert.equal(benghaziCod.baseCityFeeLyd, 25);
  assert.equal(benghaziCod.finalFeeLyd, 25);
  assert.equal(benghaziCod.isFreeOnlineDelivery, false);

  const benghaziSadad = calculateShippingDetails('benghazi', 'sadad_mobicash', 245);
  assert.equal(benghaziSadad.baseCityFeeLyd, 25);
  assert.equal(benghaziSadad.finalFeeLyd, 0);
  assert.equal(benghaziSadad.isFreeOnlineDelivery, true);
});

test('calculateOrderTotals computes subtotal, item count, and total correctly', () => {
  const items: CartItem[] = [
    {
      key: 'a-42-أسود',
      productId: 'khotwa-comfort-cloud',
      name: 'سحابة الراحة الطبية',
      image: '/img.jpg',
      colorName: 'أسود',
      colorHex: '#111827',
      size: 42,
      sizeCm: 26.5,
      priceLyd: 245,
      quantity: 2,
    },
  ];

  const onlineTotals = calculateOrderTotals(items, 'misrata', 'lypay_onepay');
  assert.equal(onlineTotals.itemCount, 2);
  assert.equal(onlineTotals.subtotalLyd, 490);
  assert.equal(onlineTotals.finalFeeLyd, 0);
  assert.equal(onlineTotals.totalLyd, 490);

  const codTotals = calculateOrderTotals(items, 'misrata', 'cod');
  assert.equal(codTotals.finalFeeLyd, 25);
  assert.equal(codTotals.totalLyd, 515);
});

test('validateCheckoutForm enforces valid name, Libyan mobile phone, and street address', () => {
  const invalid: CheckoutFormData = {
    fullName: 'أ',
    phone: '12345',
    whatsappAlerts: true,
    cityId: 'tripoli',
    areaStreet: 'شارع',
    googleMapsUrl: '',
    paymentMethodId: 'sadad_mobicash',
  };
  const invalidErrors = validateCheckoutForm(invalid);
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.phone);
  assert.ok(!invalidErrors.areaStreet); // 4 chars is minimum

  const valid: CheckoutFormData = {
    fullName: 'أحمد الفيتوري',
    phone: '091 234 5678',
    whatsappAlerts: true,
    cityId: 'tripoli',
    areaStreet: 'حي الأندلس، قرب جزيرة الغيران',
    googleMapsUrl: '',
    paymentMethodId: 'sadad_mobicash',
  };
  const validErrors = validateCheckoutForm(valid);
  assert.deepEqual(validErrors, {});
});

test('recommendSizeFromCm maps foot length + 0.5 cm comfort allowance to EU size', () => {
  assert.equal(recommendSizeFromCm(26.0), 42); // 26.5 -> EU 42 (26.5 cm)
  assert.equal(recommendSizeFromCm(24.2), 39); // 24.7 -> EU 39 (24.7 cm)
  assert.equal(recommendSizeFromCm(29.0), 45);
});

test('createOrderRecord and createReturnRequest produce deterministic order and return objects', () => {
  const items: CartItem[] = [
    {
      key: 'khotwa-comfort-cloud-42-رمادي',
      productId: 'khotwa-comfort-cloud',
      name: 'سحابة الراحة الطبية',
      image: '/img.jpg',
      colorName: 'رمادي',
      colorHex: '#64748B',
      size: 42,
      sizeCm: 26.5,
      priceLyd: 245,
      quantity: 1,
    },
  ];
  const form: CheckoutFormData = {
    fullName: 'سالم بن علي',
    phone: '0924567890',
    whatsappAlerts: true,
    cityId: 'benghazi',
    areaStreet: 'الفويهات الغربية',
    googleMapsUrl: '',
    paymentMethodId: 'lypay_onepay',
  };
  const order = createOrderRecord(items, form, 4812);
  assert.equal(order.orderId, 'KHT-4812');
  assert.equal(order.cityName, 'بنغازي');
  assert.equal(order.totalLyd, 245);

  const ret = createReturnRequest(order, 'المقاس غير مناسب', 'استرداد فوري عبر LYPay', 901);
  assert.equal(ret.returnId, 'RET-901');
  assert.equal(ret.refundAmountLyd, 245);
});

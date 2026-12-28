import { useState, useEffect, useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { SHOE_CATALOG } from './data/catalog';
import {
  CartItem,
  CheckoutFormData,
  FilterState,
  OrderRecord,
  OrderTrackingStage,
  ReturnReason,
  ReturnResolution,
  ShoeColorName,
  ShoeProduct,
  ShoeSize,
} from './types/store';
import {
  createOrderRecord,
  createReturnRequest,
  DEFAULT_FILTERS,
  filterShoes,
  getSizeCm,
} from './utils/storeLogic';
import { TopTrustHeader } from './components/TopTrustHeader';
import { HeroAndFinder } from './components/HeroAndFinder';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailModal } from './components/ProductDetailModal';
import { FootGuideModal } from './components/FootGuideModal';
import { RefundPolicyModal } from './components/RefundPolicyModal';
import { CartCheckoutDrawer } from './components/CartCheckoutDrawer';
import { OrderSuccessModal } from './components/OrderSuccessModal';
import { TrustFooter } from './components/TrustFooter';

export default function App() {
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProductState, setSelectedProductState] = useState<{
    product: ShoeProduct;
    colorName: ShoeColorName;
  } | null>(null);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFootGuideOpen, setIsFootGuideOpen] = useState(false);
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);

  const [activeOrder, setActiveOrder] = useState<OrderRecord | null>(null);
  const [isOrderModalOpen, setIsOrderModalOpen] = useState(false);
  const [addedToastMessage, setAddedToastMessage] = useState<string | null>(null);

  const filteredShoes = useMemo(
    () => filterShoes(SHOE_CATALOG, filters),
    [filters],
  );

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  // Close topmost overlay on Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (isFootGuideOpen) {
        setIsFootGuideOpen(false);
      } else if (isPolicyOpen) {
        setIsPolicyOpen(false);
      } else if (isOrderModalOpen) {
        setIsOrderModalOpen(false);
      } else if (isCartOpen) {
        setIsCartOpen(false);
      } else if (selectedProductState) {
        setSelectedProductState(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFootGuideOpen, isPolicyOpen, isOrderModalOpen, isCartOpen, selectedProductState]);

  const handleAddToCart = (
    product: ShoeProduct,
    colorName: ShoeColorName,
    size: ShoeSize,
    buyNow: boolean,
  ) => {
    const variant =
      product.colors.find((c) => c.name === colorName) ?? product.colors[0];
    const key = `${product.id}-${size}-${variant.name}`;

    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      const nextItem: CartItem = {
        key,
        productId: product.id,
        name: product.name,
        image: variant.image,
        colorName: variant.name,
        colorHex: variant.hex,
        size,
        sizeCm: getSizeCm(size),
        priceLyd: product.priceLyd,
        quantity: 1,
      };
      return [...prev, nextItem];
    });

    setSelectedProductState(null);

    if (buyNow) {
      setIsCartOpen(true);
    } else {
      setAddedToastMessage(`تمت إضافة "${product.name}" (مقاس ${size}) إلى السلة`);
      setTimeout(() => {
        setAddedToastMessage((curr) =>
          curr?.includes(product.name) ? null : curr,
        );
      }, 3500);
    }
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleCompleteOrder = (form: CheckoutFormData) => {
    const order = createOrderRecord(cartItems, form);
    setActiveOrder(order);
    setCartItems([]);
    setIsCartOpen(false);
    setIsOrderModalOpen(true);
  };

  const handleAdvanceTrackingStage = (stage: OrderTrackingStage) => {
    setActiveOrder((prev) => (prev ? { ...prev, stage } : prev));
  };

  const handleSubmitReturn = (reason: ReturnReason, resolution: ReturnResolution) => {
    setActiveOrder((prev) => {
      if (!prev) return prev;
      return {
        ...prev,
        returnRequest: createReturnRequest(prev, reason, resolution),
      };
    });
  };

  return (
    <div dir="rtl" className="min-h-screen flex flex-col bg-white text-slate-900">
      <TopTrustHeader
        cartCount={cartCount}
        hasLastOrder={activeOrder !== null}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenPolicy={() => setIsPolicyOpen(true)}
        onOpenFootGuide={() => setIsFootGuideOpen(true)}
        onOpenLastOrder={() => setIsOrderModalOpen(true)}
      />

      <main className="flex-1">
        <HeroAndFinder
          filters={filters}
          matchingCount={filteredShoes.length}
          totalCount={SHOE_CATALOG.length}
          onChangeFilters={setFilters}
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onOpenFootGuide={() => setIsFootGuideOpen(true)}
        />

        <ProductGrid
          shoes={filteredShoes}
          preferredColor={filters.color}
          preferredSize={filters.size}
          onSelectProduct={(product, colorName) =>
            setSelectedProductState({ product, colorName })
          }
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
        />
      </main>

      <TrustFooter
        onOpenPolicy={() => setIsPolicyOpen(true)}
        onOpenFootGuide={() => setIsFootGuideOpen(true)}
      />

      {/* Non-intrusive Cart Feedback Banner */}
      {addedToastMessage && !isCartOpen && (
        <div
          role="status"
          className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-40 bg-slate-900 text-white rounded-2xl shadow-xl px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{addedToastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => {
              setAddedToastMessage(null);
              setIsCartOpen(true);
            }}
            className="text-xs font-bold text-emerald-300 hover:text-emerald-200 whitespace-nowrap shrink-0"
          >
            عرض السلة
          </button>
        </div>
      )}

      {/* Interactive Modals & Drawers */}
      <ProductDetailModal
        product={selectedProductState?.product ?? null}
        initialColorName={selectedProductState?.colorName ?? null}
        initialSize={filters.size}
        onClose={() => setSelectedProductState(null)}
        onOpenFootGuide={() => setIsFootGuideOpen(true)}
        onAddToCart={handleAddToCart}
      />

      <FootGuideModal
        isOpen={isFootGuideOpen}
        onClose={() => setIsFootGuideOpen(false)}
        onApplyRecommendedSize={(size) =>
          setFilters((prev) => ({ ...prev, size }))
        }
      />

      <RefundPolicyModal
        isOpen={isPolicyOpen}
        onClose={() => setIsPolicyOpen(false)}
      />

      <CartCheckoutDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCompleteOrder={handleCompleteOrder}
      />

      <OrderSuccessModal
        order={isOrderModalOpen ? activeOrder : null}
        onClose={() => setIsOrderModalOpen(false)}
        onAdvanceTrackingStage={handleAdvanceTrackingStage}
        onSubmitReturn={handleSubmitReturn}
      />
    </div>
  );
}

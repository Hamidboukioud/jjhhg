import { useCallback, useEffect, useState } from 'react';
import {
  FALLBACK_PRODUCT_IMAGE,
  type GarmentCategory,
  type ProductRecord,
} from './lib/seed-catalog.ts';
import { getStoredProducts } from './lib/local-store.ts';
import { Header } from './components/Header.tsx';
import { MainInfiniteRail } from './components/MainInfiniteRail.tsx';
import { LowerScrollRail } from './components/LowerScrollRail.tsx';
import { SneakersShelfRail } from './components/SneakersShelfRail.tsx';
import { CollectionTilesAndGrid } from './components/CollectionTilesAndGrid.tsx';
import { BrandStoryAndContact } from './components/BrandStoryAndContact.tsx';
import { QuickViewDrawer } from './components/QuickViewDrawer.tsx';
import { BagDrawer, type CartItem } from './components/BagDrawer.tsx';
import { SearchOverlay } from './components/SearchOverlay.tsx';
import { AdminAccessModal } from './components/AdminAccessModal.tsx';
import { AdminPage } from './components/AdminPage.tsx';
import { FormReceivedPage } from './components/FormReceivedPage.tsx';

const CART_STORAGE_KEY = 'rail_cart_v1';

export default function App() {
  const [pathname, setPathname] = useState<string>(() => window.location.pathname);
  const [products, setProducts] = useState<ProductRecord[]>(() => getStoredProducts());
  const [activeCategory, setActiveCategory] = useState<'All' | GarmentCategory>('All');
  const [quickViewProduct, setQuickViewProduct] = useState<ProductRecord | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [inquiryProductName, setInquiryProductName] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return (parsed as CartItem[]).map((item) => {
        if (item.image && !item.image.startsWith('/images/garments/')) {
          return item;
        }
        const matched = products.find(
          (p) => p.slug === item.slug || p.id === item.productId
        );
        return {
          ...item,
          image: matched?.frontImage || FALLBACK_PRODUCT_IMAGE,
        };
      });
    } catch {
      return [];
    }
  });

  const navigate = useCallback((to: string) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
      setPathname(to);
      window.scrollTo({ top: 0 });
    }
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const loadProducts = useCallback(() => {
    setProducts(getStoredProducts());
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  // Global keyboard shortcuts: Cmd/Ctrl+K -> Search, Ctrl+Shift+A -> Admin modal
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      } else if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        setIsAdminModalOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleAddToCart = (
    product: ProductRecord,
    colorName: string,
    colorHex: string,
    image: string,
    size: string
  ) => {
    const key = `${product.id}::${colorName}::${size}`;
    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          slug: product.slug,
          name: product.name,
          image,
          colorName,
          colorHex,
          size,
          priceCents: product.priceCents,
          quantity: 1,
        },
      ];
    });
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const bagCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  if (pathname === '/admin') {
    return (
      <AdminPage
        onNavigateHome={() => navigate('/')}
        onProductsChanged={loadProducts}
      />
    );
  }

  if (pathname === '/form-received') {
    return <FormReceivedPage onNavigateHome={() => navigate('/')} />;
  }

  return (
    <div id="hero-top" className="min-h-screen bg-[#f4efe5] text-[#332d25]">
      {/* 1. Sticky Header */}
      <Header
        bagCount={bagCount}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenBag={() => setIsBagOpen(true)}
        onNavigateHome={() => navigate('/')}
      />

      <main>
        {/* 2. Hero Title and Subtitle */}
        <section
          aria-label="RAIL Hero"
          className="mx-auto max-w-[1440px] px-4 pt-12 pb-8 text-center sm:px-8 md:px-12 md:pt-16 md:pb-10"
        >
          <p className="text-xs tracking-[0.2em] text-[#8a7350] uppercase">
            RAIL Studio · Archive Collection
          </p>
          <h1
            className="mx-auto mt-3 max-w-2xl font-serif-display text-4xl font-normal tracking-tight text-[#332d25] sm:text-5xl md:text-[3.5rem] md:leading-[1.08]"
            style={{ textWrap: 'balance' }}
          >
            Layers that hang right.
          </h1>
          <p className="mx-auto mt-3 max-w-md text-sm tracking-wide text-[#7d7263] sm:text-base">
            Everyday essentials. Carefully selected.
          </p>
        </section>

        {/* 3. Main Infinite Clothing Rail (Tops, Hoodies, Knits, Jackets) */}
        <MainInfiniteRail
          products={products}
          onQuickView={setQuickViewProduct}
        />

        {/* 4. Middle Native Horizontal Scrolling Rail (Trousers & Denim) */}
        <LowerScrollRail
          products={products}
          onQuickView={setQuickViewProduct}
        />

        {/* 5. Lower Footwear Display Ledge (Sneakers) */}
        <SneakersShelfRail
          products={products}
          onQuickView={setQuickViewProduct}
        />

        {/* 6. Category Collection Tiles + Product Grid with Filters */}
        <CollectionTilesAndGrid
          products={products}
          activeCategory={activeCategory}
          onChangeCategory={setActiveCategory}
          onQuickView={setQuickViewProduct}
        />

        {/* 7. Brand Story + 8. Contact Form + 9. Footer */}
        <BrandStoryAndContact
          products={products}
          preselectedProductName={inquiryProductName}
          onOpenAdminPrompt={() => setIsAdminModalOpen(true)}
        />
      </main>

      {/* Drawers & Overlays */}
      <QuickViewDrawer
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onOpenBag={() => setIsBagOpen(true)}
        onInquireProduct={(prod) => {
          setInquiryProductName(prod.name);
          setQuickViewProduct(null);
          document.getElementById('contact')?.scrollIntoView({
            behavior: 'smooth',
            block: 'start',
          });
        }}
      />

      <BagDrawer
        isOpen={isBagOpen}
        items={cart}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCart([])}
      />

      <SearchOverlay
        isOpen={isSearchOpen}
        products={products}
        onClose={() => setIsSearchOpen(false)}
        onQuickView={setQuickViewProduct}
        onSelectCategoryShortcut={(cat) => {
          setActiveCategory(cat);
          const el = document.getElementById('shop');
          el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }}
      />

      <AdminAccessModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onAuthenticated={() => navigate('/admin')}
      />
    </div>
  );
}

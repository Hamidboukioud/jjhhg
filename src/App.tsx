import { useCallback, useEffect, useMemo, useState } from 'react';
import { MENU_ITEMS, type MenuItem } from './data/bissaraData.ts';
import { Navbar } from './components/Navbar.tsx';
import { HeroCinematic } from './components/HeroCinematic.tsx';
import { MenuSection } from './components/MenuSection.tsx';
import { StorySection } from './components/StorySection.tsx';
import { WhyChooseUs } from './components/WhyChooseUs.tsx';
import { ReviewsSection } from './components/ReviewsSection.tsx';
import { ContactSection } from './components/ContactSection.tsx';
import { Footer } from './components/Footer.tsx';
import { CartDrawer, type CartEntry } from './components/CartDrawer.tsx';

const CART_STORAGE_KEY = 'bissara_cart_v1';

interface StoredCartRow {
  id: string;
  quantity: number;
}

export default function App() {
  const [entries, setEntries] = useState<CartEntry[]>(() => {
    try {
      const saved = window.localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const rows = JSON.parse(saved) as StoredCartRow[];
      if (!Array.isArray(rows)) return [];
      const itemMap = new Map(MENU_ITEMS.map((item) => [item.id, item]));
      return rows
        .map((row) => {
          const item = itemMap.get(row.id);
          if (!item || !Number.isInteger(row.quantity) || row.quantity < 1) {
            return null;
          }
          return { item, quantity: row.quantity };
        })
        .filter((entry): entry is CartEntry => entry !== null);
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      const compact: StoredCartRow[] = entries.map((e) => ({
        id: e.item.id,
        quantity: e.quantity,
      }));
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(compact));
    } catch {
      // Ignore storage quota errors
    }
  }, [entries]);

  const cartCount = useMemo(
    () => entries.reduce((sum, e) => sum + e.quantity, 0),
    [entries]
  );

  const cartQuantities = useMemo(() => {
    const map: Record<string, number> = {};
    for (const e of entries) {
      map[e.item.id] = e.quantity;
    }
    return map;
  }, [entries]);

  const handleAddToCart = useCallback((item: MenuItem) => {
    setEntries((prev) => {
      const existing = prev.find((e) => e.item.id === item.id);
      if (existing) {
        return prev.map((e) =>
          e.item.id === item.id ? { ...e, quantity: e.quantity + 1 } : e
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const handleUpdateQty = useCallback((itemId: string, delta: number) => {
    setEntries((prev) =>
      prev
        .map((e) =>
          e.item.id === itemId ? { ...e, quantity: e.quantity + delta } : e
        )
        .filter((e) => e.quantity > 0)
    );
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setEntries((prev) => prev.filter((e) => e.item.id !== itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setEntries([]);
  }, []);

  const scrollToMenu = useCallback(() => {
    document.getElementById('menu')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#FBF5E8] text-[#2A1C11]">
      <Navbar
        cartCount={cartCount}
        onOrderClick={() => setIsCartOpen(true)}
      />

      <main>
        <HeroCinematic
          onOpenMenu={scrollToMenu}
          onOrderNow={() => {
            if (cartCount > 0) {
              setIsCartOpen(true);
            } else {
              scrollToMenu();
            }
          }}
        />

        <div className="zellige-hairline" aria-hidden="true" />

        <MenuSection
          cartQuantities={cartQuantities}
          onAddToCart={handleAddToCart}
        />

        <StorySection />

        <WhyChooseUs />

        <ReviewsSection />

        <ContactSection />
      </main>

      <Footer />

      <CartDrawer
        isOpen={isCartOpen}
        entries={entries}
        onClose={() => setIsCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onBrowseMenu={scrollToMenu}
      />
    </div>
  );
}

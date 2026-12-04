import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { StoreProvider, useStore } from './context/StoreContext';
import { MainLayout } from './layouts/MainLayout';
import { IntroCurtain } from './components/IntroCurtain';
import { HomePage } from './pages/HomePage';
import { ProductDetailsPage } from './pages/ProductDetailsPage';
import { WishlistPage } from './pages/WishlistPage';
import { AccountPage } from './pages/AccountPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AdminPage } from './pages/AdminPage';

const StoreRouter: React.FC = () => {
  const { route } = useStore();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={route}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
      >
        {route === 'product' && <ProductDetailsPage />}
        {route === 'wishlist' && <WishlistPage />}
        {route === 'account' && <AccountPage />}
        {route === 'checkout' && <CheckoutPage />}
        {route === 'admin' && <AdminPage />}
        {(route === 'home' || route === 'collections') && <HomePage />}
      </motion.div>
    </AnimatePresence>
  );
};

export function App() {
  return (
    <StoreProvider>
      <IntroCurtain />
      <MainLayout>
        <StoreRouter />
      </MainLayout>
    </StoreProvider>
  );
}

export default App;

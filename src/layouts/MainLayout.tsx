import React from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { CartDrawer } from '../components/CartDrawer';
import { SearchOverlay } from '../components/SearchOverlay';
import { LegalModal } from '../components/LegalModal';
import { LuxuryCursor } from '../components/LuxuryCursor';

export const MainLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col bg-[#080808] text-[#F5F0E8] relative selection:bg-[#C6A66A]/30">
      <LuxuryCursor />
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <CartDrawer />
      <SearchOverlay />
      <LegalModal />
    </div>
  );
};

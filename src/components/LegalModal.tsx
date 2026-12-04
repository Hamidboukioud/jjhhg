import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const LegalModal: React.FC = () => {
  const { legalDoc, setLegalDoc } = useStore();

  const contentMap = {
    privacy: {
      title: 'Privacy Policy',
      paragraphs: [
        'AUR respects your personal privacy. When browsing this storefront, cart items, wishlist preferences, currency selections, and demonstration orders are stored locally in your browser via localStorage.',
        'Personal details entered into checkout or account profile forms remain exclusively within your browser session unless connected to an authenticated backend integration.',
        'Newsletter submissions in this storefront validate formatting client-side and do not transmit personal contact details to third-party marketing brokers.',
      ],
    },
    terms: {
      title: 'Terms & Conditions',
      paragraphs: [
        'Product imagery, 3D interactive previews, specifications, and pricing displayed across AUR Fine Jewelry are presented for international showcase and demonstration.',
        'All prices can be previewed in USD, EUR, or GBP using indicative exchange rates. Applicable regional taxes and shipping estimates update automatically by destination.',
        'No live credit card charges or PayPal debits are processed unless valid payment gateway keys are explicitly configured by the store operator.',
      ],
    },
    shipping: {
      title: 'Shipping & Returns',
      paragraphs: [
        'Every AUR creation is prepared inside a protective signature presentation box designed for secure transit.',
        'Indicative international transit estimates and destination tax calculations vary by country selection inside your Shopping Bag and Checkout summary.',
        'Qualifying unworn pieces returned in original presentation condition within 30 days of delivery are eligible for complimentary inspection and exchange or refund.',
      ],
    },
  };

  const active = legalDoc ? contentMap[legalDoc] : null;

  return (
    <AnimatePresence>
      {active && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLegalDoc(null)}
            className="fixed inset-0 bg-black/80"
          />
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="relative z-10 w-full max-w-xl bg-[#151515] border border-[#C6A66A]/30 p-8 text-[#F5F0E8]"
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#C6A66A]/20">
              <h2 className="font-editorial text-2xl tracking-[0.06em] text-[#D4AF70]">
                {active.title}
              </h2>
              <button
                type="button"
                onClick={() => setLegalDoc(null)}
                aria-label="Close modal"
                className="p-1 text-[#F5F0E8]/70 hover:text-[#D4AF70] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="mt-6 space-y-4 text-sm text-[#F5F0E8]/80 leading-relaxed">
              {active.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

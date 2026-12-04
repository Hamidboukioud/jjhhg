import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';

const INTRO_SESSION_KEY = 'aur_intro_seen_v1';

export const IntroCurtain: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    try {
      return window.sessionStorage.getItem(INTRO_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(() => {
      setVisible(false);
      try {
        window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
      } catch {
        // Ignore storage error
      }
    }, 1350);

    return () => window.clearTimeout(timer);
  }, [visible]);

  const dismiss = () => {
    setVisible(false);
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      // Ignore
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          onClick={dismiss}
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.75, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] bg-[#080808] flex flex-col items-center justify-center cursor-pointer select-none"
        >
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.5em' }}
            animate={{ opacity: 1, letterSpacing: '0.32em' }}
            transition={{ duration: 0.85, ease: 'easeOut' }}
            className="font-editorial text-5xl sm:text-7xl font-light text-[#F5F0E8]"
          >
            AUR
          </motion.span>
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-5 w-36 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF70] to-transparent"
          />
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="mt-4 text-[10px] uppercase tracking-[0.34em] text-[#C6A66A]"
          >
            HAUTE JOAILLERIE
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

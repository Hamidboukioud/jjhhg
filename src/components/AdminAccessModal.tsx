import { useEffect, useState } from 'react';
import { Lock, X } from 'lucide-react';
import {
  isLocalAdminAuthenticated,
  needsLocalAdminSetup,
  setupLocalAdminPasscode,
  verifyLocalAdminPasscode,
} from '../lib/local-store.ts';

interface AdminAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
}

export function AdminAccessModal({
  isOpen,
  onClose,
  onAuthenticated,
}: AdminAccessModalProps) {
  const [code, setCode] = useState('');
  const [needsSetup, setNeedsSetup] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setCode('');
    if (isLocalAdminAuthenticated()) {
      onClose();
      onAuthenticated();
      return;
    }
    setNeedsSetup(needsLocalAdminSetup());
  }, [isOpen, onClose, onAuthenticated]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      if (needsSetup) {
        await setupLocalAdminPasscode(code);
      } else {
        const ok = await verifyLocalAdminPasscode(code);
        if (!ok) {
          throw new Error('Invalid access code.');
        }
      }
      onClose();
      onAuthenticated();
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to sign in.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#332d25]/45 px-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Admin Access"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-sm border border-[#ded5c4] bg-[#f4efe5] p-6 shadow-2xl">
        <div className="flex items-center justify-between border-b border-[#ded5c4] pb-3">
          <div className="flex items-center gap-2 text-[#332d25]">
            <Lock className="h-4 w-4 text-[#8a7350]" />
            <h2 className="font-serif-display text-lg">
              {needsSetup ? 'Set Studio Access Code' : 'Studio Admin'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close admin modal"
            className="cursor-pointer p-1 text-[#332d25] hover:bg-[#ebe3d3]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <p className="text-xs leading-relaxed text-[#7d7263]">
            {needsSetup
              ? 'Choose a studio access code (min. 4 characters) stored locally in your browser to manage the catalog.'
              : 'Enter your studio access code to manage items on the rails.'}
          </p>

          {errorMsg && (
            <div
              role="alert"
              className="border border-[#a83228]/40 bg-[#a83228]/10 px-3 py-2 text-xs text-[#7c221b]"
            >
              {errorMsg}
            </div>
          )}

          <label className="block text-xs font-medium text-[#332d25]">
            Access Code
            <input
              type="password"
              required
              autoFocus
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Enter access code"
              className="mt-1.5 w-full border border-[#ded5c4] bg-[#faf6ee] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
            />
          </label>

          <button
            type="submit"
            disabled={submitting}
            className="w-full cursor-pointer border border-[#332d25] bg-[#332d25] px-5 py-2.5 text-xs font-medium tracking-wider text-[#f4efe5] uppercase hover:bg-[#494035] disabled:opacity-60"
          >
            {submitting
              ? 'Verifying...'
              : needsSetup
              ? 'Save Code & Enter'
              : 'Enter Studio Admin'}
          </button>
        </form>
      </div>
    </div>
  );
}

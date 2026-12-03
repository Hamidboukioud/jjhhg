import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { RESTAURANT_CONFIG, type MenuItem } from '../data/bissaraData.ts';

export interface CartEntry {
  item: MenuItem;
  quantity: number;
}

interface CartDrawerProps {
  isOpen: boolean;
  entries: CartEntry[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

export function CartDrawer({
  isOpen,
  entries,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'handoff'>('cart');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [notes, setNotes] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (entries.length === 0 && step !== 'cart') {
      setStep('cart');
    }
  }, [entries.length, step]);

  const subtotalDh = useMemo(
    () =>
      entries.reduce(
        (sum, entry) => sum + entry.item.priceDh * entry.quantity,
        0
      ),
    [entries]
  );

  const totalCount = useMemo(
    () => entries.reduce((sum, entry) => sum + entry.quantity, 0),
    [entries]
  );

  const whatsappMessage = useMemo(() => {
    const lines = [
      `السلام عليكم مطعم ${RESTAURANT_CONFIG.brandLatin} 🍲`,
      `بغيت نطلب هاد الطلبية:`,
      '',
      ...entries.map(
        (e) =>
          `• ${e.item.name} × ${e.quantity} = ${e.item.priceDh * e.quantity} DH`
      ),
      '',
      `المجموع الكلي: ${subtotalDh} DH`,
      '',
      `معلومات التوصيل:`,
      `الاسم: ${fullName.trim()}`,
      `الهاتف: ${phone.trim()}`,
      `المدينة: ${city.trim()}`,
      `العنوان: ${address.trim()}`,
    ];

    if (notes.trim()) {
      lines.push(`ملاحظات إضافية: ${notes.trim()}`);
    }

    return lines.join('\n');
  }, [entries, subtotalDh, fullName, phone, city, address, notes]);

  const whatsappUrl = useMemo(() => {
    const cleanNumber = RESTAURANT_CONFIG.whatsappPhonePlaceholder.replace(
      /\D/g,
      ''
    );
    return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
  }, [whatsappMessage]);

  if (!isOpen) return null;

  const handleConfirmCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (
      !fullName.trim() ||
      !phone.trim() ||
      !city.trim() ||
      !address.trim()
    ) {
      setFormError('عافاك عمّر الاسم الكامل، رقم الهاتف، المدينة، وعنوان التوصيل.');
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      setFormError('عافاك دخل رقم هاتف صحيح للتواصل معك وقت التوصيل.');
      return;
    }

    // Attempt clean anchor handoff to WhatsApp while keeping honest explicit manual trigger UI
    const anchor = document.createElement('a');
    anchor.href = whatsappUrl;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();

    setStep('handoff');
  };

  const handleCopyMessage = async () => {
    try {
      await navigator.clipboard.writeText(whatsappMessage);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#180F08]/60 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="سلة الطلب"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-r border-[#DFCFAF] bg-[#FBF5E8] text-[#2A1C11] shadow-2xl">
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#DFCFAF] bg-[#F4EAD3]/75 px-5 py-4">
          <div className="flex items-center gap-2.5">
            {step !== 'cart' && (
              <button
                type="button"
                onClick={() => setStep('cart')}
                aria-label="الرجوع للسلة"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#DFCFAF] bg-[#FBF5E8] text-[#2A1C11] hover:border-[#C2592B]"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            )}
            <h2 className="font-display-ar text-xl font-bold text-[#2A1C11]">
              {step === 'cart'
                ? `سلة الطلب (${totalCount})`
                : step === 'checkout'
                ? 'معلومات التوصيل'
                : 'إرسال الطلب عبر واتساب'}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق السلة"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-[#4B3624] hover:bg-[#DFCFAF]/50"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Empty State */}
        {entries.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-[#DFCFAF] bg-[#F4EAD3] text-[#C2592B]">
              <ShoppingBag className="h-7 w-7" />
            </div>
            <h3 className="mt-4 font-display-ar text-2xl font-bold text-[#2A1C11]">
              سلتك باقية خاوية!
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#705843]">
              اختار جبانية البصارة السخونة والخبز وأتاي من المينيو باش تكمل
              الطلب عبر واتساب.
            </p>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBrowseMenu();
              }}
              className="mt-6 min-h-[44px] cursor-pointer rounded-xl bg-[#C2592B] px-6 py-3 text-sm font-bold text-[#FBF5E8] transition-colors hover:bg-[#9B421B]"
            >
              تصفح المينيو
            </button>
          </div>
        ) : step === 'handoff' ? (
          /* Honest WhatsApp Handoff View */
          <div className="flex flex-1 flex-col justify-between overflow-y-auto p-5">
            <div className="space-y-4">
              <div className="rounded-2xl border border-[#4B5D2A]/30 bg-[#4B5D2A]/10 p-4">
                <h3 className="flex items-center gap-2 font-display-ar text-lg font-bold text-[#2D3918]">
                  <MessageCircle className="h-5 w-5 text-[#4B5D2A]" />
                  <span>باقي خطوة وحدة: الإرسال فـ واتساب</span>
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[#4B3624]">
                  الطلب ما كيتسجلش تلقائياً بلا واتساب. إذا ما تفتحش تطبيق
                  واتساب عندك دابا، ضغط على الزر لتحت باش تفتح المحادثة وترسل
                  الرسالة الجاهزة:
                </p>
              </div>

              <div className="rounded-2xl border border-[#DFCFAF] bg-[#FAF3E3] p-4">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-[#705843]">
                  <span>نص رسالة الطلب:</span>
                  <button
                    type="button"
                    onClick={handleCopyMessage}
                    className="inline-flex cursor-pointer items-center gap-1 text-[#C2592B] hover:underline"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>نسخ النص</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="max-h-56 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#2A1C11]">
                  {whatsappMessage}
                </pre>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#DFCFAF] pt-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl bg-[#4B5D2A] px-5 py-3 text-sm font-bold text-[#FBF5E8] transition-colors hover:bg-[#2D3918]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>افتح واتساب لإرسال الطلب الآن</span>
              </a>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="min-h-[42px] w-full cursor-pointer rounded-xl border border-[#DFCFAF] bg-[#FAF3E3] px-4 py-2.5 text-xs font-semibold text-[#2A1C11] hover:border-[#C2592B]"
              >
                تعديل معلومات التوصيل
              </button>

              <button
                type="button"
                onClick={() => {
                  onClearCart();
                  setStep('cart');
                }}
                className="min-h-[40px] w-full cursor-pointer rounded-xl px-4 py-2 text-xs text-[#705843] hover:text-[#C2592B]"
              >
                تفريغ السلة بعد الإرسال
              </button>
            </div>
          </div>
        ) : step === 'checkout' ? (
          /* Delivery Form */
          <form
            onSubmit={handleConfirmCheckout}
            className="flex flex-1 flex-col justify-between overflow-y-auto p-5"
          >
            <div className="space-y-4">
              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-[#C2592B]/40 bg-[#C2592B]/10 px-4 py-3 text-xs font-semibold text-[#9B421B]"
                >
                  {formError}
                </div>
              )}

              <label className="block text-xs font-bold text-[#2A1C11]">
                الاسم الكامل *
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="مثال: سفيان بنعلي"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFCFAF] bg-[#FAF3E3] px-3.5 py-2 text-sm text-[#2A1C11] focus:border-[#C2592B] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-bold text-[#2A1C11]">
                رقم الهاتف (واتساب) *
                <input
                  type="tel"
                  required
                  dir="ltr"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="06XXXXXXXX"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFCFAF] bg-[#FAF3E3] px-3.5 py-2 text-right font-mono-num text-sm text-[#2A1C11] focus:border-[#C2592B] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-bold text-[#2A1C11]">
                المدينة *
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="مثال: فاس / الدار البيضاء / الرباط"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFCFAF] bg-[#FAF3E3] px-3.5 py-2 text-sm text-[#2A1C11] focus:border-[#C2592B] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-bold text-[#2A1C11]">
                عنوان التوصيل *
                <input
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="الحي، الزنقة، رقم العمارة أو الدار"
                  className="mt-1.5 min-h-[42px] w-full rounded-xl border border-[#DFCFAF] bg-[#FAF3E3] px-3.5 py-2 text-sm text-[#2A1C11] focus:border-[#C2592B] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-bold text-[#2A1C11]">
                ملاحظات إضافية (اختياري)
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="زيت بلدية زايدة، هريسة فالجَنب، بلا ثوم..."
                  className="mt-1.5 w-full rounded-xl border border-[#DFCFAF] bg-[#FAF3E3] px-3.5 py-2 text-sm text-[#2A1C11] focus:border-[#C2592B] focus:outline-none"
                />
              </label>
            </div>

            <div className="mt-6 border-t border-[#DFCFAF] pt-4">
              <div className="mb-3 flex items-center justify-between text-sm font-bold text-[#2A1C11]">
                <span>المجموع الكلي</span>
                <span className="font-mono-num text-lg text-[#C2592B] tabular-nums">
                  {subtotalDh} DH
                </span>
              </div>

              <button
                type="submit"
                className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#4B5D2A] px-5 py-3 text-sm font-bold text-[#FBF5E8] transition-colors hover:bg-[#2D3918]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>تأكيد الطلب عبر واتساب</span>
              </button>
            </div>
          </form>
        ) : (
          /* Cart Items List */
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="divide-y divide-[#DFCFAF]">
                {entries.map(({ item, quantity }) => (
                  <li key={item.id} className="flex gap-3.5 py-4">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[#DFCFAF] bg-[#2A1C11]/10">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="truncate font-display-ar text-base font-bold text-[#2A1C11]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 font-mono-num text-xs text-[#705843] tabular-nums">
                            {item.priceDh} DH للوحدة
                          </p>
                        </div>
                        <span className="font-mono-num shrink-0 text-sm font-bold text-[#2A1C11] tabular-nums">
                          {item.priceDh * quantity} DH
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-xl border border-[#DFCFAF] bg-[#FAF3E3]">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`نقص الكمية لـ ${item.name}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#2A1C11] hover:bg-[#DFCFAF]/60"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="font-mono-num px-2.5 text-xs font-bold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`زيد الكمية لـ ${item.name}`}
                            className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#2A1C11] hover:bg-[#DFCFAF]/60"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`حذف ${item.name}`}
                          className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#705843] hover:bg-[#C2592B]/10 hover:text-[#C2592B]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#DFCFAF] bg-[#F4EAD3]/85 px-5 py-5">
              <div className="space-y-1.5 text-xs text-[#705843]">
                <div className="flex justify-between">
                  <span>المجموع الفرعي ({totalCount} عناصر)</span>
                  <span className="font-mono-num font-bold text-[#2A1C11] tabular-nums">
                    {subtotalDh} DH
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>التوصيل</span>
                  <span>كيتأكد حسب الحي فواتساب</span>
                </div>
                <div className="flex justify-between border-t border-[#DFCFAF] pt-2.5 text-sm font-bold text-[#2A1C11]">
                  <span>المجموع الكلي</span>
                  <span className="font-mono-num text-lg text-[#C2592B] tabular-nums">
                    {subtotalDh} DH
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="mt-4 flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#C2592B] px-6 py-3 text-sm font-bold text-[#FBF5E8] transition-colors hover:bg-[#9B421B]"
              >
                <span>إتمام الطلب عبر واتساب</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

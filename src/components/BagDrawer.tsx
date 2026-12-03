import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  FALLBACK_PRODUCT_IMAGE,
  formatUsd,
  handleProductImageError,
} from '../lib/seed-catalog.ts';
import { createLocalOrder } from '../lib/local-store.ts';
import { submitWeb3Form } from '../lib/web3forms.ts';

export interface CartItem {
  key: string;
  productId: string;
  slug: string;
  name: string;
  image: string;
  colorName: string;
  colorHex: string;
  size: string;
  priceCents: number;
  quantity: number;
}

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  orderNumber: string;
  totalCents: number;
  subtotalCents: number;
  shippingCents: number;
  customerName: string;
  customerEmail: string;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: BagDrawerProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(null);

  const [form, setForm] = useState({
    email: '',
    name: '',
    address: '',
    city: '',
    postalCode: '',
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotalCents = items.reduce(
    (sum, item) => sum + item.priceCents * item.quantity,
    0
  );
  const shippingCents =
    subtotalCents === 0 || subtotalCents >= 25000 ? 0 : 1500;
  const totalCents = subtotalCents + shippingCents;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const order = createLocalOrder(
        form,
        items.map((item) => ({
          productId: item.productId,
          slug: item.slug,
          colorName: item.colorName,
          size: item.size,
          quantity: item.quantity,
        }))
      );

      // Dispatch order notification email via Web3Forms browser submission
      const productNames = items.map((i) => i.name).join(', ');
      const itemizedSummary = items
        .map(
          (i) =>
            `${i.name} (${i.colorName}, Size ${i.size}) x${i.quantity} — ${formatUsd(
              i.priceCents * i.quantity
            )}`
        )
        .join('\n');

      await submitWeb3Form({
        subject: `RAIL Order ${order.orderNumber} — ${productNames}`,
        from_name: form.name,
        name: form.name,
        email: form.email,
        replyto: form.email,
        product_name: productNames,
        order_number: order.orderNumber,
        shipping_address: `${form.address}, ${form.city}, ${form.postalCode}`,
        items: itemizedSummary,
        subtotal: formatUsd(order.subtotalCents),
        total: formatUsd(order.totalCents),
        message: [
          `Order: ${order.orderNumber}`,
          `Customer: ${form.name} (${form.email})`,
          `Address: ${form.address}, ${form.city}, ${form.postalCode}`,
          `Products:`,
          itemizedSummary,
          `Total: ${formatUsd(order.totalCents)}`,
        ].join('\n'),
      });

      setConfirmation({
        orderNumber: order.orderNumber,
        subtotalCents: order.subtotalCents,
        shippingCents: order.shippingCents,
        totalCents: order.totalCents,
        customerName: form.name,
        customerEmail: form.email,
      });

      onClearCart();
      setCheckoutOpen(false);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to complete order.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const closeAndReset = () => {
    setConfirmation(null);
    setCheckoutOpen(false);
    setErrorMsg(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#332d25]/35 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeAndReset();
      }}
    >
      <div className="flex h-full w-full max-w-md flex-col border-l border-[#ded5c4] bg-[#f4efe5] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#ded5c4] px-6 py-4">
          <h2 className="font-serif-display text-lg text-[#332d25]">
            {confirmation
              ? `Order ${confirmation.orderNumber}`
              : checkoutOpen
              ? 'Checkout'
              : `Shopping Bag (${items.reduce((s, i) => s + i.quantity, 0)})`}
          </h2>
          <button
            type="button"
            onClick={closeAndReset}
            aria-label="Close bag"
            className="cursor-pointer p-1.5 text-[#332d25] hover:bg-[#ebe3d3]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {confirmation ? (
          <div className="flex-1 overflow-y-auto p-6">
            <div className="border border-[#ded5c4] bg-[#faf6ee] p-6">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#8a7350]" />
                <div>
                  <h3 className="font-serif-display text-lg text-[#332d25]">
                    Thank you, {confirmation.customerName}.
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#7d7263]">
                    Your order{' '}
                    <strong className="font-mono text-[#332d25]">
                      {confirmation.orderNumber}
                    </strong>{' '}
                    has been recorded and confirmation sent for{' '}
                    {confirmation.customerEmail}.
                  </p>
                </div>
              </div>

              <div className="mt-5 space-y-2 border-t border-[#ded5c4] pt-4 text-xs">
                <div className="flex justify-between text-[#7d7263]">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#332d25] tabular-nums">
                    {formatUsd(confirmation.subtotalCents)}
                  </span>
                </div>
                <div className="flex justify-between text-[#7d7263]">
                  <span>Dispatch</span>
                  <span className="font-mono text-[#332d25] tabular-nums">
                    {confirmation.shippingCents === 0
                      ? 'Complimentary'
                      : formatUsd(confirmation.shippingCents)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#ded5c4] pt-2 text-sm font-medium text-[#332d25]">
                  <span>Order Total</span>
                  <span className="font-mono tabular-nums">
                    {formatUsd(confirmation.totalCents)}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={closeAndReset}
              className="mt-5 w-full cursor-pointer border border-[#332d25] bg-[#332d25] px-6 py-3 text-xs font-medium tracking-wider text-[#f4efe5] uppercase hover:bg-[#494035]"
            >
              Continue Browsing
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-6 text-center">
            <p className="font-serif-display text-xl text-[#332d25]">
              Your rail bag is empty.
            </p>
            <p className="mt-2 max-w-xs text-xs leading-relaxed text-[#7d7263]">
              Select any hanging garment to choose a color and size.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-6 cursor-pointer border border-[#332d25] bg-[#332d25] px-6 py-3 text-xs font-medium tracking-wider text-[#f4efe5] uppercase"
            >
              Return to Rail
            </button>
          </div>
        ) : checkoutOpen ? (
          <form
            onSubmit={handlePlaceOrder}
            className="flex flex-1 flex-col justify-between overflow-y-auto p-6"
          >
            <div className="space-y-4">
              {errorMsg && (
                <div
                  role="alert"
                  className="border border-[#a83228]/40 bg-[#a83228]/10 px-4 py-3 text-xs text-[#7c221b]"
                >
                  {errorMsg}
                </div>
              )}

              <label className="block text-xs font-medium text-[#332d25]">
                Email
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@example.com"
                  className="mt-1.5 w-full border border-[#ded5c4] bg-[#faf6ee] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-[#332d25]">
                Full Name
                <input
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Hamid Boukioud"
                  className="mt-1.5 w-full border border-[#ded5c4] bg-[#faf6ee] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
                />
              </label>

              <label className="block text-xs font-medium text-[#332d25]">
                Address
                <input
                  type="text"
                  required
                  value={form.address}
                  onChange={(e) =>
                    setForm((f) => ({ ...f, address: e.target.value }))
                  }
                  placeholder="24 Avenue Hassan II"
                  className="mt-1.5 w-full border border-[#ded5c4] bg-[#faf6ee] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium text-[#332d25]">
                  City
                  <input
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, city: e.target.value }))
                    }
                    placeholder="Casablanca"
                    className="mt-1.5 w-full border border-[#ded5c4] bg-[#faf6ee] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-medium text-[#332d25]">
                  Postal Code
                  <input
                    type="text"
                    required
                    value={form.postalCode}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, postalCode: e.target.value }))
                    }
                    placeholder="20000"
                    className="mt-1.5 w-full border border-[#ded5c4] bg-[#faf6ee] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
                  />
                </label>
              </div>
            </div>

            <div className="mt-6 border-t border-[#ded5c4] pt-4">
              <div className="flex justify-between text-sm font-medium text-[#332d25]">
                <span>Total</span>
                <span className="font-mono tabular-nums">
                  {formatUsd(totalCents)}
                </span>
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer border border-[#332d25] bg-[#332d25] px-6 py-3.5 text-xs font-medium tracking-wider text-[#f4efe5] uppercase hover:bg-[#494035] disabled:opacity-60"
                >
                  {submitting ? 'Placing Order...' : 'Complete Order'}
                </button>
                <button
                  type="button"
                  onClick={() => setCheckoutOpen(false)}
                  className="w-full cursor-pointer border border-[#ded5c4] bg-[#faf6ee] px-6 py-2.5 text-xs text-[#332d25] hover:border-[#8a7350]"
                >
                  Back to Bag
                </button>
              </div>
            </div>
          </form>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-4">
              <ul className="divide-y divide-[#ded5c4]">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <div className="flex h-24 w-20 shrink-0 items-center justify-center">
                      <img
                        src={item.image || FALLBACK_PRODUCT_IMAGE}
                        alt={item.name}
                        onError={handleProductImageError}
                        className="h-full w-auto object-contain drop-shadow-[0_4px_6px_rgba(51,45,37,0.14)]"
                      />
                    </div>

                    <div className="flex min-w-0 flex-1 flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-serif-display text-sm font-medium text-[#332d25]">
                            {item.name}
                          </p>
                          <p className="mt-0.5 text-xs text-[#7d7263]">
                            {item.colorName} · Size {item.size}
                          </p>
                        </div>
                        <span className="font-mono text-xs font-medium text-[#332d25] tabular-nums shrink-0">
                          {formatUsd(item.priceCents * item.quantity)}
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-[#ded5c4] bg-[#faf6ee]">
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, -1)}
                            aria-label={`Decrease quantity for ${item.name}`}
                            className="cursor-pointer p-1.5 text-[#332d25] hover:bg-[#ebe3d3]"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="px-2.5 font-mono text-xs tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQuantity(item.key, 1)}
                            aria-label={`Increase quantity for ${item.name}`}
                            className="cursor-pointer p-1.5 text-[#332d25] hover:bg-[#ebe3d3]"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="cursor-pointer p-1.5 text-[#7d7263] hover:text-[#332d25]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-[#ded5c4] bg-[#faf6ee] px-6 py-5">
              <div className="space-y-1.5 text-xs text-[#7d7263]">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-mono text-[#332d25] tabular-nums">
                    {formatUsd(subtotalCents)}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Studio Dispatch</span>
                  <span className="font-mono text-[#332d25] tabular-nums">
                    {shippingCents === 0 ? 'Complimentary' : formatUsd(shippingCents)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[#ded5c4] pt-2.5 text-sm font-medium text-[#332d25]">
                  <span>Total</span>
                  <span className="font-mono tabular-nums">
                    {formatUsd(totalCents)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="mt-4 w-full cursor-pointer border border-[#332d25] bg-[#332d25] px-6 py-3.5 text-xs font-medium tracking-wider text-[#f4efe5] uppercase hover:bg-[#494035]"
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

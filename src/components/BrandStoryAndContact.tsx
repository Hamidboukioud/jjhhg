import { useEffect, useState } from 'react';
import type { ProductRecord } from '../lib/seed-catalog.ts';
import { submitWeb3Form } from '../lib/web3forms.ts';

interface BrandStoryAndContactProps {
  products: ProductRecord[];
  preselectedProductName?: string;
  onOpenAdminPrompt: () => void;
}

export function BrandStoryAndContact({
  products,
  preselectedProductName = '',
  onOpenAdminPrompt,
}: BrandStoryAndContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [productName, setProductName] = useState(preselectedProductName);
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  useEffect(() => {
    if (preselectedProductName) {
      setProductName(preselectedProductName);
    }
  }, [preselectedProductName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    const chosenProduct = productName.trim() || 'General Inquiry';
    try {
      await submitWeb3Form({
        subject:
          chosenProduct === 'General Inquiry'
            ? `RAIL Studio Inquiry from ${name}`
            : `RAIL Inquiry (${chosenProduct}) from ${name}`,
        from_name: name,
        name,
        email,
        replyto: email,
        product_name: chosenProduct,
        message: `Product: ${chosenProduct}\n\n${message}`,
      });
      setStatus('sent');
      setName('');
      setEmail('');
      setProductName('');
      setMessage('');
    } catch {
      setStatus('error');
    }
  };

  return (
    <>
      {/* 7. Brand Story Section */}
      <section
        id="about"
        aria-label="Brand Story"
        className="border-t border-[#ded5c4] bg-[#faf6ee]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-wider text-[#7d7263] uppercase">
                The Garment Philosophy
              </p>
              <h2
                className="mt-2 font-serif-display text-3xl font-normal leading-tight text-[#332d25] md:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Tailored to hang cleanly before it ever meets the shoulder.
              </h2>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-[#5c5347] lg:col-span-7">
              <p>
                RAIL began with a quiet observation inside pattern rooms: a garment that hangs crooked on a rack will rarely settle gracefully on the body. Every hoodie, overcoat, sweatshirt, jersey tee, and pleated trouser in our archive is drafted around balanced collar pitch, substantial natural fibers, and clean seam tension.
              </p>
              <p>
                We weave unbleached Kurashiki cotton canvas, 480 GSM dry loopback terry, and double-faced Italian virgin wool in small numbered runs. No loud seasonal branding—only matte horn buttons, aged brass hardware, and our single woven neck tab.
              </p>

              <div className="grid grid-cols-1 gap-6 border-t border-[#ded5c4] pt-6 sm:grid-cols-3">
                <div>
                  <h3 className="font-serif-display text-base text-[#332d25]">
                    Natural Fibers
                  </h3>
                  <p className="mt-1 text-xs text-[#7d7263]">
                    Virgin wool, extra-fine merino, and long-staple organic cotton.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif-display text-base text-[#332d25]">
                    Honest Weight
                  </h3>
                  <p className="mt-1 text-xs text-[#7d7263]">
                    280 GSM tees, 440–500 GSM fleece, and 420 GSM outerwear.
                  </p>
                </div>
                <div>
                  <h3 className="font-serif-display text-base text-[#332d25]">
                    Studio Dispatch
                  </h3>
                  <p className="mt-1 text-xs text-[#7d7263]">
                    Inspected on our brass studio rails and packed in recycled paper.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Contact Form Section */}
      <section
        id="contact"
        aria-label="Contact Atelier"
        className="border-t border-[#ded5c4] bg-[#f4efe5]"
      >
        <div className="mx-auto max-w-[1440px] px-4 py-16 sm:px-8 md:px-12 md:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs tracking-wider text-[#7d7263] uppercase">
                Client Concierge
              </p>
              <h2 className="mt-2 font-serif-display text-3xl font-normal text-[#332d25]">
                Write to the studio.
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#7d7263]">
                Questions on garment measurements, fabric care, or private appointments? Send a note directly to our studio desk.
              </p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="space-y-4 border border-[#ded5c4] bg-[#faf6ee] p-6 sm:p-8 lg:col-span-7"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="block text-xs font-medium text-[#332d25]">
                  Name
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Clara Benali"
                    className="mt-1.5 w-full border border-[#ded5c4] bg-[#f4efe5] px-3.5 py-2.5 text-sm text-[#332d25] placeholder:text-[#7d7263]/70 focus:border-[#8a7350] focus:outline-none"
                  />
                </label>
                <label className="block text-xs font-medium text-[#332d25]">
                  Email
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="clara@example.com"
                    className="mt-1.5 w-full border border-[#ded5c4] bg-[#f4efe5] px-3.5 py-2.5 text-sm text-[#332d25] placeholder:text-[#7d7263]/70 focus:border-[#8a7350] focus:outline-none"
                  />
                </label>
              </div>

              <label className="block text-xs font-medium text-[#332d25]">
                Product (Optional)
                <select
                  name="product_name"
                  value={productName}
                  onChange={(e) => setProductName(e.target.value)}
                  className="mt-1.5 w-full border border-[#ded5c4] bg-[#f4efe5] px-3.5 py-2.5 text-sm text-[#332d25] focus:border-[#8a7350] focus:outline-none"
                >
                  <option value="">General Studio Inquiry</option>
                  {products.map((item) => (
                    <option key={item.id} value={item.name}>
                      {item.name} ({item.category})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-medium text-[#332d25]">
                Message
                <textarea
                  name="message"
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Sizing inquiry, restock note, or product question..."
                  className="mt-1.5 w-full border border-[#ded5c4] bg-[#f4efe5] px-3.5 py-2.5 text-sm text-[#332d25] placeholder:text-[#7d7263]/70 focus:border-[#8a7350] focus:outline-none"
                />
              </label>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="cursor-pointer border border-[#332d25] bg-[#332d25] px-6 py-2.5 text-xs font-medium tracking-wide text-[#f4efe5] uppercase transition-colors hover:bg-[#4b4237] disabled:opacity-60"
                >
                  {status === 'sending' ? 'Sending...' : 'Send Message'}
                </button>

                {status === 'sent' && (
                  <p className="text-xs font-medium text-[#545b4f]">
                    Message dispatched to RAIL Studio.
                  </p>
                )}
                {status === 'error' && (
                  <p className="text-xs text-[#9c3f34]">
                    Unable to send right now. Please try again.
                  </p>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 9. Footer */}
      <footer className="border-t border-[#ded5c4] bg-[#faf6ee]">
        <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 md:px-12">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
            <div>
              <span className="font-serif-display text-xl font-bold tracking-[0.14em] text-[#332d25]">
                RAIL
              </span>
              <p className="mt-2 text-xs leading-relaxed text-[#7d7263]">
                Layers that hang right. Everyday essentials suspended in small studio batches.
              </p>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-wider text-[#332d25] uppercase">
                Studio Contact
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#7d7263]">
                <li>studio@rail-garments.example</li>
                <li>14 Rue des Archives, Showroom 2B</li>
                <li>Mon – Sat · 10:00 – 18:30</li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-wider text-[#332d25] uppercase">
                Links
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#7d7263]">
                <li>
                  <a href="#main-rail" className="hover:text-[#332d25] hover:underline">
                    Main Rail
                  </a>
                </li>
                <li>
                  <a href="#shop" className="hover:text-[#332d25] hover:underline">
                    Shop All
                  </a>
                </li>
                <li>
                  <a href="#collections" className="hover:text-[#332d25] hover:underline">
                    Collections
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-[#332d25] hover:underline">
                    Contact
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium tracking-wider text-[#332d25] uppercase">
                Social
              </h3>
              <ul className="mt-3 space-y-1.5 text-xs text-[#7d7263]">
                <li>
                  <a
                    href="#about"
                    className="hover:text-[#332d25] hover:underline"
                  >
                    Instagram · @rail.studio
                  </a>
                </li>
                <li>
                  <a
                    href="#collections"
                    className="hover:text-[#332d25] hover:underline"
                  >
                    Are.na · Archive Channel
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#ded5c4] pt-6 text-xs text-[#7d7263]">
            <span>© {new Date().getFullYear()} RAIL Atelier. All rights reserved.</span>
            <button
              type="button"
              onClick={onOpenAdminPrompt}
              className="cursor-pointer text-xs text-[#7d7263]/80 transition-colors hover:text-[#332d25] hover:underline underline-offset-4"
            >
              Admin
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

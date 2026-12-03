import { useState } from 'react';
import { Menu, Search, ShoppingBag, X } from 'lucide-react';

interface HeaderProps {
  bagCount: number;
  onOpenSearch: () => void;
  onOpenBag: () => void;
  onNavigateHome: () => void;
}

export function Header({
  bagCount,
  onOpenSearch,
  onOpenBag,
  onNavigateHome,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    onNavigateHome();
    window.setTimeout(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 30);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#ded5c4] bg-[#f4efe5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-4 sm:px-8 md:px-12">
        {/* Left: RAIL Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            navToSection('hero-top');
          }}
          className="font-serif-display text-2xl font-bold tracking-[0.14em] text-[#332d25] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350]"
        >
          RAIL
        </a>

        {/* Center: Navigation Links */}
        <nav
          aria-label="Main navigation"
          className="hidden md:flex items-center gap-8 text-sm text-[#7d7263]"
        >
          <button
            type="button"
            onClick={() => navToSection('hero-top')}
            className="cursor-pointer py-1 transition-colors hover:text-[#332d25] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navToSection('shop')}
            className="cursor-pointer py-1 transition-colors hover:text-[#332d25] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => navToSection('collections')}
            className="cursor-pointer py-1 transition-colors hover:text-[#332d25] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => navToSection('about')}
            className="cursor-pointer py-1 transition-colors hover:text-[#332d25] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
          >
            About
          </button>
        </nav>

        {/* Right: Search + Bag with live count */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Open search (Ctrl+K)"
            className="flex cursor-pointer items-center gap-2 border border-[#ded5c4] bg-[#faf6ee] px-3 py-2 text-xs font-medium text-[#332d25] transition-colors hover:border-[#8a7350] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350] whitespace-nowrap shrink-0"
          >
            <Search className="h-3.5 w-3.5 text-[#7d7263]" />
            <span className="hidden sm:inline">Search</span>
            <kbd className="hidden lg:inline font-mono text-[10px] text-[#7d7263]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="flex cursor-pointer items-center gap-2 border border-[#332d25] bg-[#332d25] px-4 py-2 text-xs font-medium text-[#f4efe5] tabular-nums transition-colors hover:bg-[#494035] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8a7350] whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Bag ({bagCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden cursor-pointer border border-[#ded5c4] bg-[#faf6ee] p-2 text-[#332d25]"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t border-[#ded5c4] bg-[#faf6ee] px-4 py-4 flex flex-col gap-3 text-sm text-[#332d25]"
        >
          <button
            type="button"
            onClick={() => navToSection('hero-top')}
            className="cursor-pointer py-1.5 text-left"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => navToSection('shop')}
            className="cursor-pointer py-1.5 text-left"
          >
            Shop
          </button>
          <button
            type="button"
            onClick={() => navToSection('collections')}
            className="cursor-pointer py-1.5 text-left"
          >
            Collections
          </button>
          <button
            type="button"
            onClick={() => navToSection('about')}
            className="cursor-pointer py-1.5 text-left"
          >
            About
          </button>
        </nav>
      )}
    </header>
  );
}

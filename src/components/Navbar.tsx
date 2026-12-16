import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { useQuotation } from '../context/QuotationContext';

export const Navbar: React.FC = () => {
  const { setViewMode, scrollToGenerator } = useQuotation();

  const [mobileOpen, setMobileOpen] = useState(false);

  const goHome = () => {
    setMobileOpen(false);
    setViewMode('generator');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goFreeTools = () => {
    setMobileOpen(false);
    setViewMode('generator');
    window.setTimeout(() => {
      document.getElementById('features-showcase')?.scrollIntoView({ behavior: 'smooth' });
    }, 40);
  };

  const goGenerator = () => {
    setMobileOpen(false);
    scrollToGenerator();
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: Brand Logo */}
        <button
          type="button"
          onClick={goHome}
          className="flex items-center text-left whitespace-nowrap shrink-0 focus:outline-none"
          aria-label="Refrens Home"
        >
          <img
            src="/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.13.13_PM_c0a431ea.jpeg"
            alt="Refrens"
            referrerPolicy="no-referrer"
            className="h-9 w-auto rounded-lg object-contain"
          />
        </button>

        {/* Home, Free Tools, Free Online Quotation Generator Buttons */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-2.5 min-w-0"
        >
          <button
            type="button"
            onClick={goHome}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors whitespace-nowrap shrink-0"
          >
            Home
          </button>
          <button
            type="button"
            onClick={goFreeTools}
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors whitespace-nowrap shrink-0"
          >
            Free Tools
          </button>
          <button
            type="button"
            onClick={goGenerator}
            className="rounded-lg border border-[#733DD9]/30 bg-[#F3EEFF] px-4 py-2 text-xs sm:text-sm font-semibold text-[#733DD9] hover:bg-[#733DD9] hover:text-white transition-colors whitespace-nowrap truncate"
          >
            Free Online Quotation Generator
          </button>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-4 py-4">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              onClick={goHome}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#1E293B] hover:border-[#733DD9] hover:text-[#733DD9]"
            >
              Home
            </button>
            <button
              type="button"
              onClick={goFreeTools}
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-[#1E293B] hover:border-[#733DD9] hover:text-[#733DD9]"
            >
              Free Tools
            </button>
            <button
              type="button"
              onClick={goGenerator}
              className="rounded-lg border border-[#733DD9]/30 bg-[#F3EEFF] px-3.5 py-2 text-xs font-semibold text-[#733DD9]"
            >
              Free Online Quotation Generator
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

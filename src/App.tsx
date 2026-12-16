import React, { useState } from 'react';
import { CheckCircle2, Info, AlertTriangle } from 'lucide-react';
import { QuotationProvider, useQuotation } from './context/QuotationContext';
import { Navbar } from './components/Navbar';
import { Step1Editor } from './components/Step1Editor';
import { Step2Studio } from './components/Step2Studio';
import { LandingPageSections } from './components/LandingPageSections';
import { FeaturesShowcase } from './components/FeaturesShowcase';
import { MagnetButton, SplitText } from './components/ReactBitsPrimitives';
import { FantasyEditorialSite } from './components/FantasyEditorialSite';
import { AirlineBookingSite } from './components/AirlineBookingSite';
import {
  AuthModal,
  GstCalculatorModal,
  SavedQuotationsDrawer,
} from './components/ConfigModals';

function AppShell() {
  const { viewMode, step, setStep, toast, loadSample, loadFormatPreset, updateDoc, resetBlank } =
    useQuotation();
  const [gstCalcOpen, setGstCalcOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#1E293B]">
      <Navbar />

      {viewMode === 'fantasy' ? (
        <FantasyEditorialSite />
      ) : viewMode === 'airline' ? (
        <AirlineBookingSite />
      ) : (
        <main id="quotation-workspace" className="pt-8 sm:pt-10">
          {/* Generator Header & 2-Step Progress Bar */}
          <div className="no-print mx-auto max-w-4xl px-4 text-center mb-8">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#1E293B] text-balance">
              <SplitText text="Free Online Quotation Generator" delayStepMs={50} />
            </h1>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569] max-w-2xl mx-auto">
              Create, customize, download watermark-free PDFs, and share professional quotations online via Email or WhatsApp — no signup required.
            </p>
            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-xs text-[#64748B]">
              <span>Trusted by 150,000+ Businesses across 178+ Countries</span>
              <span aria-hidden="true">·</span>
              <span>4.8 / 5 on Capterra &amp; G2</span>
              <span aria-hidden="true">·</span>
              <span>1-Click Invoice Conversion</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs">
              <span className="text-[#64748B]">Quick Load:</span>
              <button
                type="button"
                onClick={() => loadSample('agencies')}
                className="font-semibold text-[#733DD9] hover:underline whitespace-nowrap shrink-0"
              >
                Agency Quote
              </button>
              <button
                type="button"
                onClick={() => loadFormatPreset('gst_quotation')}
                className="font-semibold text-[#733DD9] hover:underline whitespace-nowrap shrink-0"
              >
                GST Quotation
              </button>
              <button
                type="button"
                onClick={() => loadFormatPreset('interior_design')}
                className="font-semibold text-[#733DD9] hover:underline whitespace-nowrap shrink-0"
              >
                Interior Quote
              </button>
              <button
                type="button"
                onClick={() => {
                  updateDoc({
                    title: 'Project Estimate',
                    quotationNoLabel: 'Estimate No*',
                    dateLabel: 'Estimate Date*',
                  });
                  setStep(1);
                }}
                className="font-semibold text-[#733DD9] hover:underline whitespace-nowrap shrink-0"
              >
                Estimate Mode
              </button>
              <button
                type="button"
                onClick={resetBlank}
                className="font-medium text-[#64748B] hover:text-[#1E293B] hover:underline whitespace-nowrap shrink-0"
              >
                Blank Sheet
              </button>
            </div>

            {/* 2-Step Progress Bar + Features Anchor */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <div className="inline-flex items-center rounded-2xl border border-[#E2E8F0] bg-white p-1.5 shadow-xs">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className={`flex items-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                    step === 1
                      ? 'bg-[#733DD9] text-white'
                      : 'text-[#475569] hover:text-[#733DD9]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      step === 1 ? 'bg-white text-[#733DD9]' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    1
                  </span>
                  <span>Quotation Details</span>
                </button>

                <span className="px-2 text-slate-300 select-none">→</span>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className={`flex items-center gap-2 rounded-xl px-4 sm:px-6 py-2.5 text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 ${
                    step === 2
                      ? 'bg-[#733DD9] text-white'
                      : 'text-[#475569] hover:text-[#733DD9]'
                  }`}
                >
                  <span
                    className={`flex h-5 w-5 items-center justify-center rounded-full text-[11px] font-bold ${
                      step === 2 ? 'bg-white text-[#733DD9]' : 'bg-slate-200 text-slate-700'
                    }`}
                  >
                    2
                  </span>
                  <span>Design & Share</span>
                </button>
              </div>

              <MagnetButton
                type="button"
                onClick={() => {
                  resetBlank();
                  setStep(1);
                  document.getElementById('quotation-sheet-start')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="rounded-xl bg-[#E21C79] px-5 py-3 text-xs sm:text-sm font-bold text-white shadow-xs hover:bg-[#C81469] transition-colors whitespace-nowrap shrink-0"
              >
                + Create Quotation
              </MagnetButton>

              <MagnetButton
                type="button"
                onClick={() =>
                  document.getElementById('features-showcase')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors whitespace-nowrap shrink-0"
              >
                Explore Features ↓
              </MagnetButton>
            </div>
          </div>

          <div id="quotation-sheet-start" />
          {/* Active Generator Workspace */}
          {step === 1 ? <Step1Editor /> : <Step2Studio />}

          {/* Interactive ReactBits Features Showcase */}
          <FeaturesShowcase onOpenGstCalc={() => setGstCalcOpen(true)} />

          {/* Below-the-Fold Product & SEO Landing Page */}
          <LandingPageSections />
        </main>
      )}

      {/* Global Drawers & Modals */}
      <SavedQuotationsDrawer />
      <GstCalculatorModal open={gstCalcOpen} onClose={() => setGstCalcOpen(false)} />
      <AuthModal />

      {/* Toast Notification */}
      {toast && (
        <div className="no-print fixed bottom-5 left-1/2 z-50 -translate-x-1/2 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-[#1E293B] px-4 py-3 text-xs sm:text-sm font-medium text-white shadow-xl">
          {toast.tone === 'success' && <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />}
          {toast.tone === 'info' && <Info className="h-4 w-4 text-sky-400 shrink-0" />}
          {toast.tone === 'warning' && <AlertTriangle className="h-4 w-4 text-amber-400 shrink-0" />}
          <span>{toast.text}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <QuotationProvider>
      <AppShell />
    </QuotationProvider>
  );
}

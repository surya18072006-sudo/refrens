import React, { useState } from 'react';
import {
  ArrowRight,
  Calculator,
  Check,
  FileSpreadsheet,
  FolderKanban,
  Palette,
  Printer,
  Repeat,
} from 'lucide-react';
import { useQuotation } from '../context/QuotationContext';
import { THEME_SWATCHES } from '../data/presets';
import { TemplateId } from '../types/quotation';
import { formatMoney } from '../utils/quotationMath';
import {
  CountUpNumber,
  MagnetButton,
  SplitText,
  SpotlightCard,
  TiltedPanel,
} from './ReactBitsPrimitives';

interface FeaturesShowcaseProps {
  onOpenGstCalc: () => void;
}

const TEMPLATE_OPTIONS: { id: TemplateId; label: string }[] = [
  { id: 'classic', label: 'Classic' },
  { id: 'modern', label: 'Modern' },
  { id: 'minimalist', label: 'Minimalist' },
  { id: 'compact_gst', label: 'GST Compact' },
  { id: 'executive', label: 'Executive' },
];

export const FeaturesShowcase: React.FC<FeaturesShowcaseProps> = ({ onOpenGstCalc }) => {
  const {
    doc,
    updateDoc,
    setStep,
    convertToInvoice,
    savedList,
    setSavedDrawerOpen,
    scrollToGenerator,
    showToast,
  } = useQuotation();

  const [taxDemoMode, setTaxDemoMode] = useState<'intra' | 'inter' | 'export'>('intra');
  const sampleSubtotal = 100000;
  const gstAmount = taxDemoMode === 'export' ? 0 : sampleSubtotal * 0.18;
  const grandTotal = sampleSubtotal + gstAmount;

  const applyTaxModeToQuote = (mode: 'intra' | 'inter' | 'export') => {
    setTaxDemoMode(mode);
    if (mode === 'export') {
      updateDoc({
        taxConfig: { ...doc.taxConfig, type: 'none', defaultRate: 0 },
      });
      showToast('Applied 0% Export / Zero-Tax mode to your quotation.', 'info');
      return;
    }
    updateDoc({
      taxConfig: {
        ...doc.taxConfig,
        type: 'gst_india',
        gstSplit: mode === 'intra' ? 'cgst_sgst' : 'igst',
        defaultRate: 18,
      },
    });
    showToast(
      mode === 'intra'
        ? 'Applied Intra-State CGST (9%) + SGST (9%) to your quotation.'
        : 'Applied Inter-State IGST (18%) to your quotation.',
      'success'
    );
  };

  return (
    <section
      id="features-showcase"
      className="no-print mt-16 border-t border-[#E2E8F0] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Section Header with SplitText & Quiet Unboxed Metrics */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#733DD9]">
              Interactive Features
            </p>
            <h2 className="mt-2 text-2xl sm:text-4xl font-bold tracking-tight text-[#1E293B] text-balance">
              <SplitText text="Crafted with tactile precision for everyday human work" />
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
              Every tool below connects directly to your active quotation sheet—switch GST splits, test brand colors, convert to a Tax Invoice, or open saved quotes in one tap.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[#475569] shrink-0">
            <div>
              <p className="text-2xl font-bold text-[#1E293B]">
                <CountUpNumber end={150} suffix="+" />
              </p>
              <p className="text-xs text-[#64748B]">Currencies supported</p>
            </div>
            <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <p className="text-2xl font-bold text-[#1E293B]">
                <CountUpNumber end={5} />
              </p>
              <p className="text-xs text-[#64748B]">Print-ready templates</p>
            </div>
            <span className="h-8 w-px bg-slate-200" aria-hidden="true" />
            <div>
              <p className="text-2xl font-bold text-[#733DD9]">
                <CountUpNumber end={savedList.length} />
              </p>
              <p className="text-xs text-[#64748B]">Saved in this browser</p>
            </div>
          </div>
        </div>

        {/* Asymmetric Bento Grid of SpotlightCards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Feature 01 (Wide): Live GST & Multi-Currency Interactive Sandbox */}
          <SpotlightCard className="lg:col-span-7 p-6 sm:p-7">
            <div className="flex flex-col justify-between h-full gap-6">
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="text-xs font-semibold text-[#733DD9]">
                    01. Live Tax Engine
                  </span>
                  <button
                    type="button"
                    onClick={onOpenGstCalc}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] hover:text-[#733DD9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <Calculator className="h-3.5 w-3.5" />
                    <span>Open GST Calculator</span>
                  </button>
                </div>
                <h3 className="mt-2 text-xl font-bold text-[#1E293B]">
                  Automatic CGST + SGST, IGST & Global VAT Math
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Click any mode below to preview the exact breakdown and sync it directly into your active quotation.
                </p>

                {/* Interactive Segmented Selector */}
                <div className="mt-5 inline-flex flex-wrap items-center gap-1 rounded-xl bg-slate-100 p-1">
                  {(
                    [
                      ['intra', 'Intra-State (CGST + SGST)'],
                      ['inter', 'Inter-State (IGST 18%)'],
                      ['export', 'Export / Zero Tax'],
                    ] as const
                  ).map(([key, label]) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => applyTaxModeToQuote(key)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                        taxDemoMode === key
                          ? 'bg-white text-[#1E293B] shadow-xs'
                          : 'text-[#475569] hover:text-[#1E293B]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Clean Tabular Breakdown */}
              <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <p className="text-[#64748B]">Taxable Value</p>
                  <p className="mt-1 text-sm font-bold text-[#1E293B] tabular-nums">
                    {formatMoney(sampleSubtotal, doc.currencyCode)}
                  </p>
                </div>
                {taxDemoMode === 'intra' ? (
                  <>
                    <div>
                      <p className="text-[#64748B]">CGST (9%)</p>
                      <p className="mt-1 text-sm font-bold text-[#733DD9] tabular-nums">
                        {formatMoney(gstAmount / 2, doc.currencyCode)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#64748B]">SGST (9%)</p>
                      <p className="mt-1 text-sm font-bold text-[#733DD9] tabular-nums">
                        {formatMoney(gstAmount / 2, doc.currencyCode)}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="sm:col-span-2">
                    <p className="text-[#64748B]">
                      {taxDemoMode === 'inter' ? 'IGST (18%)' : 'Export Exemption'}
                    </p>
                    <p className="mt-1 text-sm font-bold text-[#733DD9] tabular-nums">
                      {formatMoney(gstAmount, doc.currencyCode)}
                    </p>
                  </div>
                )}
                <div>
                  <p className="text-[#64748B]">Grand Total</p>
                  <p className="mt-1 text-sm font-extrabold text-[#1E293B] tabular-nums">
                    {formatMoney(grandTotal, doc.currencyCode)}
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* Feature 02 (Tilted Interactive Theme Card): Brand Colors & Templates */}
          <TiltedPanel className="lg:col-span-5 h-full" maxTilt={3.5}>
            <SpotlightCard className="h-full p-6 sm:p-7">
              <div className="flex flex-col justify-between h-full gap-5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#733DD9]">
                      02. Brand Styling
                    </span>
                    <Palette className="h-4 w-4 text-[#733DD9]" />
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-[#1E293B]">
                    Instant Color & Layout Control
                  </h3>
                  <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                    Pick an accent swatch or document layout right here—your A4 sheet updates immediately.
                  </p>

                  {/* Live Color Swatches */}
                  <div className="mt-5">
                    <p className="text-xs font-medium text-[#64748B] mb-2">
                      Active Accent Color
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {THEME_SWATCHES.slice(0, 7).map((sw) => {
                        const active = doc.design.themeColor.toLowerCase() === sw.hex.toLowerCase();
                        return (
                          <button
                            key={sw.hex}
                            type="button"
                            title={sw.name}
                            aria-label={`Set theme color ${sw.name}`}
                            onClick={() => {
                              updateDoc({ design: { ...doc.design, themeColor: sw.hex } });
                              showToast(`Theme color updated to ${sw.name}.`, 'info');
                            }}
                            className={`flex h-7 w-7 items-center justify-center rounded-full transition-transform hover:scale-110 ${
                              active ? 'ring-2 ring-offset-2 ring-[#1E293B]' : ''
                            }`}
                            style={{ backgroundColor: sw.hex }}
                          >
                            {active && <Check className="h-3.5 w-3.5 text-white" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Template Buttons */}
                  <div className="mt-4">
                    <p className="text-xs font-medium text-[#64748B] mb-2">
                      Active Paper Template
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {TEMPLATE_OPTIONS.map((tpl) => {
                        const active = doc.design.template === tpl.id;
                        return (
                          <button
                            key={tpl.id}
                            type="button"
                            onClick={() => {
                              updateDoc({ design: { ...doc.design, template: tpl.id } });
                              showToast(`Switched paper template to ${tpl.label}.`, 'info');
                            }}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[#733DD9] text-white'
                                : 'border border-slate-200 bg-white text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9]'
                            }`}
                          >
                            {tpl.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="pt-2 flex items-center justify-between border-t border-slate-100">
                  <span className="text-xs text-[#64748B]">
                    Preview changes live in Studio
                  </span>
                  <MagnetButton
                    type="button"
                    onClick={() => {
                      setStep(2);
                      scrollToGenerator();
                    }}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E293B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#733DD9] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open Design Studio</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </MagnetButton>
                </div>
              </div>
            </SpotlightCard>
          </TiltedPanel>

          {/* Feature 03: 1-Click Invoice Conversion */}
          <SpotlightCard className="lg:col-span-4 p-6">
            <div className="flex flex-col justify-between h-full gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#733DD9]">
                    03. Fast Handoff
                  </span>
                  <Repeat className="h-4 w-4 text-[#733DD9]" />
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#1E293B]">
                  1-Click Quote to Tax Invoice
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Carry every line item, HSN code, and client GSTIN straight into a ready-to-bill Tax Invoice without retyping.
                </p>
              </div>
              <MagnetButton
                type="button"
                onClick={() => {
                  convertToInvoice();
                  setStep(2);
                  scrollToGenerator();
                }}
                className="inline-flex w-fit items-center gap-2 rounded-lg bg-[#F3EEFF] px-4 py-2 text-xs font-bold text-[#733DD9] hover:bg-[#733DD9] hover:text-white transition-colors whitespace-nowrap shrink-0"
              >
                <span>Convert Current Quote</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </MagnetButton>
            </div>
          </SpotlightCard>

          {/* Feature 04: Watermark-Free Print & PDF Export */}
          <SpotlightCard className="lg:col-span-4 p-6">
            <div className="flex flex-col justify-between h-full gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#733DD9]">
                    04. Clean Output
                  </span>
                  <Printer className="h-4 w-4 text-[#733DD9]" />
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#1E293B]">
                  Zero-Watermark PDF & WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Export crisp A4 or US Letter PDFs locally in your browser or copy a formatted summary for WhatsApp and email.
                </p>
              </div>
              <div className="flex items-center justify-between text-xs text-[#64748B]">
                <span>A4 & Letter · Vector Crisp</span>
                <button
                  type="button"
                  onClick={() => {
                    setStep(2);
                    scrollToGenerator();
                  }}
                  className="font-semibold text-[#733DD9] hover:underline whitespace-nowrap shrink-0"
                >
                  Export PDF →
                </button>
              </div>
            </div>
          </SpotlightCard>

          {/* Feature 05: Browser Auto-Save & Document History */}
          <SpotlightCard className="lg:col-span-4 p-6">
            <div className="flex flex-col justify-between h-full gap-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#733DD9]">
                    05. Local Archive
                  </span>
                  <FolderKanban className="h-4 w-4 text-[#733DD9]" />
                </div>
                <h3 className="mt-2 text-lg font-bold text-[#1E293B]">
                  Instant Auto-Save & Quote History
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Every edit saves automatically so you never lose progress mid-draft. Reopen or duplicate past quotes anytime.
                </p>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[#475569] tabular-nums">
                  {savedList.length} saved {savedList.length === 1 ? 'quote' : 'quotes'}
                </span>
                <button
                  type="button"
                  onClick={() => setSavedDrawerOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#733DD9] hover:underline whitespace-nowrap shrink-0"
                >
                  <FileSpreadsheet className="h-3.5 w-3.5" />
                  <span>Open Saved Drawer</span>
                </button>
              </div>
            </div>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
};

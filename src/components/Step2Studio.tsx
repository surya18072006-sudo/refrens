import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRightLeft,
  BookmarkCheck,
  Download,
  Loader2,
  Mail,
  MessageCircle,
  Printer,
} from 'lucide-react';
import { toPng } from 'html-to-image';
import { jsPDF } from 'jspdf';
import { useQuotation } from '../context/QuotationContext';
import { THEME_SWATCHES } from '../data/presets';
import {
  FontChoice,
  MarginSize,
  PaperSize,
  TemplateId,
  WatermarkOption,
} from '../types/quotation';
import { calculateQuotationTotals, formatMoney } from '../utils/quotationMath';
import { EmailComposerModal } from './ConfigModals';
import { QuotationPreviewSheet } from './QuotationPreviewSheet';

const TEMPLATES: { id: TemplateId; name: string; desc: string }[] = [
  { id: 'classic', name: 'Classic Professional', desc: 'Crisp borders & structured grid' },
  { id: 'modern', name: 'Modern B2B', desc: 'Top bar + 4-KPI summary strip' },
  { id: 'minimalist', name: 'Minimalist', desc: 'Airy editorial whitespace' },
  { id: 'executive', name: 'Executive Letterhead', desc: 'Full-bleed header & footer' },
  { id: 'compact_gst', name: 'Compact GST / Tax', desc: 'Dense grid + HSN tax summary' },
];

const FONTS: FontChoice[] = [
  'Plus Jakarta Sans',
  'Poppins',
  'Merriweather',
  'JetBrains Mono',
  'Cormorant Garamond',
];

export const Step2Studio: React.FC = () => {
  const {
    doc,
    updateDoc,
    setStep,
    convertToInvoice,
    saveCurrentQuotation,
    setSavedDrawerOpen,
    showToast,
  } = useQuotation();

  const previewRef = useRef<HTMLDivElement | null>(null);
  const [exportingPdf, setExportingPdf] = useState(false);
  const [emailOpen, setEmailOpen] = useState(false);

  const totals = useMemo(() => calculateQuotationTotals(doc), [doc]);

  const setDesign = (patch: Partial<typeof doc.design>) => {
    updateDoc({ design: { ...doc.design, ...patch } });
  };

  const handleDownloadPdf = async () => {
    const node = previewRef.current;
    if (!node) return;
    setExportingPdf(true);
    try {
      const dataUrl = await toPng(node, {
        pixelRatio: 2,
        backgroundColor: '#FFFFFF',
      });
      const format = doc.design.paperSize === 'Letter' ? 'letter' : 'a4';
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format });
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();

      const img = new Image();
      img.src = dataUrl;
      await new Promise<void>((resolve) => {
        img.onload = () => resolve();
      });

      const imgWidth = pageWidth;
      const imgHeight = (img.height * imgWidth) / img.width;

      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 2) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(dataUrl, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const safeFilename = `${doc.quotationNo || 'Quotation'}.pdf`.replace(/[^a-zA-Z0-9._-]/g, '_');
      pdf.save(safeFilename);
      showToast(`Downloaded ${safeFilename} (watermark-free).`, 'success');
    } catch {
      showToast('PDF export failed; opening print-to-PDF instead.', 'warning');
      window.print();
    } finally {
      setExportingPdf(false);
    }
  };

  const handleWhatsAppShare = () => {
    const summary = [
      `*${doc.title} — ${doc.quotationNo}*`,
      `From: ${doc.vendor.name || 'Our Company'}`,
      `To: ${doc.client.name || 'Client'}`,
      `Date: ${doc.quotationDate}${doc.validTillDate ? ` | Valid Till: ${doc.validTillDate}` : ''}`,
      `Total Amount: ${formatMoney(totals.grandTotal, doc.currencyCode)}`,
      '',
      'Prepared cleanly with Refrens Quotation Studio.',
    ].join('\n');
    const url = `https://wa.me/?text=${encodeURIComponent(summary)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Opened WhatsApp share summary.', 'info');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Top Action & Export Toolbar */}
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
        <button
          type="button"
          onClick={() => setStep(1)}
          className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#733DD9] hover:text-[#733DD9]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Edit Details</span>
        </button>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleDownloadPdf}
            disabled={exportingPdf}
            className="flex items-center gap-1.5 rounded-lg bg-[#E21C79] px-4 py-2 text-xs font-bold text-white hover:bg-[#C81469] disabled:opacity-60"
          >
            {exportingPdf ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Download className="h-4 w-4" />
            )}
            <span>Download PDF</span>
          </button>

          <button
            type="button"
            onClick={() => window.print()}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#733DD9]"
          >
            <Printer className="h-4 w-4 text-[#733DD9]" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handleWhatsAppShare}
            className="flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-semibold text-emerald-700 hover:bg-emerald-100"
          >
            <MessageCircle className="h-4 w-4" />
            <span>WhatsApp</span>
          </button>

          <button
            type="button"
            onClick={() => setEmailOpen(true)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#733DD9]"
          >
            <Mail className="h-4 w-4 text-[#733DD9]" />
            <span>Send via Email</span>
          </button>

          <button
            type="button"
            onClick={convertToInvoice}
            className="flex items-center gap-1.5 rounded-lg bg-[#733DD9] px-4 py-2 text-xs font-bold text-white hover:bg-[#5E2EC0]"
          >
            <ArrowRightLeft className="h-4 w-4" />
            <span>Convert to Invoice (1-Click)</span>
          </button>

          <button
            type="button"
            onClick={() => {
              saveCurrentQuotation('Draft');
              setSavedDrawerOpen(true);
            }}
            className="flex items-center gap-1.5 rounded-lg border border-[#733DD9]/30 bg-[#F3EEFF] px-3.5 py-2 text-xs font-semibold text-[#733DD9] hover:bg-[#733DD9] hover:text-white transition-colors"
          >
            <BookmarkCheck className="h-4 w-4" />
            <span>Save & Manage</span>
          </button>
        </div>
      </div>

      {/* Split Workspace: Controls Left + Live Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Customization Controls Panel */}
        <aside className="no-print lg:col-span-4 rounded-2xl border border-[#E2E8F0] bg-white p-5 space-y-6">
          {/* 5 Visual Template Cards */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              1. Select Template
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5">
              {TEMPLATES.map((tpl) => {
                const active = doc.design.template === tpl.id;
                return (
                  <button
                    key={tpl.id}
                    type="button"
                    onClick={() => setDesign({ template: tpl.id })}
                    className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-colors ${
                      active
                        ? 'border-[#733DD9] bg-[#F3EEFF]/60'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    {/* Mini Layout Thumbnail */}
                    <div className="h-11 w-9 shrink-0 rounded border border-slate-200 bg-white p-1 flex flex-col gap-0.5">
                      <div
                        className="h-2 w-full rounded-[2px]"
                        style={{
                          backgroundColor:
                            tpl.id === 'minimalist' ? '#CBD5E1' : doc.design.themeColor,
                        }}
                      />
                      <div className="h-1 w-2/3 rounded bg-slate-200 mt-0.5" />
                      <div className="h-3 w-full rounded-[2px] bg-slate-100 mt-auto" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1E293B]">{tpl.name}</p>
                      <p className="text-[11px] text-[#475569]">{tpl.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Theme Color Picker */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
              2. Theme Color & Contrast
            </h3>
            <div className="grid grid-cols-6 gap-2 mb-3">
              {THEME_SWATCHES.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  title={sw.name}
                  onClick={() => setDesign({ themeColor: sw.hex })}
                  className={`h-8 w-full rounded-lg border transition-transform ${
                    doc.design.themeColor.toLowerCase() === sw.hex.toLowerCase()
                      ? 'scale-105 ring-2 ring-[#733DD9] ring-offset-1 border-white'
                      : 'border-slate-200 hover:scale-105'
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
            </div>
            <div className="flex items-center justify-between gap-3">
              <label className="flex items-center gap-2 text-xs text-slate-600">
                <span>Custom Hex:</span>
                <input
                  type="color"
                  value={doc.design.themeColor}
                  onChange={(e) => setDesign({ themeColor: e.target.value })}
                  className="h-7 w-10 cursor-pointer rounded border border-slate-200"
                />
              </label>
              <select
                value={doc.design.headerContrast}
                onChange={(e) =>
                  setDesign({ headerContrast: e.target.value as 'auto' | 'light' | 'dark' })
                }
                className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
              >
                <option value="auto">Header Text: Auto</option>
                <option value="dark">Header Text: Light</option>
                <option value="light">Header Text: Dark</option>
              </select>
            </div>
          </div>

          {/* Font Family */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
              3. Typography
            </h3>
            <select
              value={doc.design.fontFamily}
              onChange={(e) => setDesign({ fontFamily: e.target.value as FontChoice })}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
            >
              {FONTS.map((f) => (
                <option key={f} value={f}>
                  {f}
                </option>
              ))}
            </select>
          </div>

          {/* Page & Print Options */}
          <div className="space-y-3 border-t border-slate-100 pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
              4. Page & Print Options
            </h3>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">
                  Paper Size
                </label>
                <select
                  value={doc.design.paperSize}
                  onChange={(e) => setDesign({ paperSize: e.target.value as PaperSize })}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                >
                  <option value="A4">A4 (210 × 297 mm)</option>
                  <option value="Letter">US Letter</option>
                </select>
              </div>
              <div>
                <label className="block text-[11px] font-medium text-slate-500 mb-1">
                  Margins
                </label>
                <select
                  value={doc.design.margins}
                  onChange={(e) => setDesign({ margins: e.target.value as MarginSize })}
                  className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
                >
                  <option value="compact">Compact</option>
                  <option value="normal">Normal</option>
                  <option value="wide">Wide</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-[11px] font-medium text-slate-500 mb-1">
                Watermark (Optional — Off by default)
              </label>
              <select
                value={doc.design.watermark}
                onChange={(e) => setDesign({ watermark: e.target.value as WatermarkOption })}
                className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs"
              >
                <option value="none">No Watermark (Clean PDF)</option>
                <option value="QUOTATION">QUOTATION</option>
                <option value="DRAFT">DRAFT</option>
                <option value="PROFORMA">PROFORMA</option>
                <option value="TAX INVOICE">TAX INVOICE</option>
              </select>
            </div>
          </div>
        </aside>

        {/* Live Document Preview */}
        <div className="lg:col-span-8">
          <QuotationPreviewSheet ref={previewRef} doc={doc} />
        </div>
      </div>

      <EmailComposerModal open={emailOpen} onClose={() => setEmailOpen(false)} />
    </div>
  );
};

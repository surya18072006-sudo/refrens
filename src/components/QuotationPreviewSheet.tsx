import React, { forwardRef, useMemo } from 'react';
import { QuotationDocument } from '../types/quotation';
import {
  calculateLineItem,
  calculateQuotationTotals,
  formatMoney,
  numberToCurrencyWords,
} from '../utils/quotationMath';

function isColorDark(hex: string): boolean {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return true;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance < 0.62;
}

function hexToTint(hex: string, alpha = 0.08): string {
  const clean = hex.replace('#', '');
  if (clean.length !== 6) return 'rgba(115, 61, 217, 0.08)';
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

interface QuotationPreviewSheetProps {
  doc: QuotationDocument;
}

export const QuotationPreviewSheet = forwardRef<HTMLDivElement, QuotationPreviewSheetProps>(
  ({ doc }, ref) => {
    const totals = useMemo(() => calculateQuotationTotals(doc), [doc]);
    const { design } = doc;
    const accent = design.themeColor || '#733DD9';

    const headerIsDark =
      design.headerContrast === 'dark'
        ? true
        : design.headerContrast === 'light'
        ? false
        : isColorDark(accent);
    const headerTextColor = headerIsDark ? '#FFFFFF' : '#0F172A';

    const paddingMap = {
      compact: 'p-6 sm:p-7',
      normal: 'p-8 sm:p-10',
      wide: 'p-10 sm:p-12',
    };

    const widthClass = design.paperSize === 'Letter' ? 'max-w-[816px]' : 'max-w-[794px]';
    const fontStyle: React.CSSProperties = {
      fontFamily: `'${design.fontFamily}', system-ui, sans-serif`,
    };

    const formatAddressLines = (p: QuotationDocument['vendor']) => {
      const cityLine = [p.city, p.state, p.postalCode].filter(Boolean).join(', ');
      return [p.street, cityLine, p.country].filter(Boolean);
    };

    const visibleCustomCols = doc.columns.customColumns.filter((c) => c.visible);

    return (
      <div
        ref={ref}
        style={fontStyle}
        className={`print-only-container relative mx-auto w-full ${widthClass} bg-white text-[#1E293B] border border-[#E2E8F0] shadow-md overflow-hidden`}
      >
        {/* Optional Diagonal Watermark */}
        {design.watermark !== 'none' && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden select-none z-10"
          >
            <span
              className="text-6xl sm:text-7xl font-extrabold tracking-[0.22em] uppercase -rotate-30"
              style={{ color: 'rgba(15, 23, 42, 0.05)' }}
            >
              {design.watermark}
            </span>
          </div>
        )}

        {/* Top Bar for Modern Template */}
        {design.template === 'modern' && (
          <div className="h-2.5 w-full" style={{ backgroundColor: accent }} />
        )}

        {/* Executive Full-Bleed Colored Header */}
        {design.template === 'executive' && (
          <div
            className="px-8 sm:px-10 py-7 flex flex-wrap items-center justify-between gap-6"
            style={{ backgroundColor: accent, color: headerTextColor }}
          >
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight">{doc.title}</h1>
              {doc.showSubtitle && doc.subtitle && (
                <p className="mt-1 text-sm opacity-90">{doc.subtitle}</p>
              )}
              <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-xs opacity-90">
                <span>
                  {doc.quotationNoLabel.replace('*', '')}: <strong>{doc.quotationNo}</strong>
                </span>
                <span>
                  {doc.dateLabel.replace('*', '')}: <strong>{doc.quotationDate}</strong>
                </span>
                {doc.validTillDate && (
                  <span>
                    {doc.validTillLabel}: <strong>{doc.validTillDate}</strong>
                  </span>
                )}
              </div>
            </div>
            {doc.logoDataUrl ? (
              <img
                src={doc.logoDataUrl}
                alt="Business Logo"
                style={{ width: `${Math.min(140, doc.logoWidth)}px` }}
                className="max-h-20 rounded bg-white/95 p-1.5 object-contain"
              />
            ) : (
              <div className="text-right">
                <p className="text-base font-bold">{doc.vendor.name || 'Your Business'}</p>
                {doc.vendor.taxId && <p className="text-xs opacity-85">{doc.vendor.taxId}</p>}
              </div>
            )}
          </div>
        )}

        <div className={`relative z-20 ${paddingMap[design.margins]}`}>
          {/* Standard Header (Non-Executive Templates) */}
          {design.template !== 'executive' && (
            <div
              className={`flex flex-wrap items-start justify-between gap-6 pb-6 ${
                design.template === 'minimalist'
                  ? 'border-b border-slate-100'
                  : 'border-b border-slate-200'
              }`}
            >
              <div>
                <h1
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                  style={{ color: design.template === 'minimalist' ? '#0F172A' : accent }}
                >
                  {doc.title}
                </h1>
                {doc.showSubtitle && doc.subtitle && (
                  <p className="mt-1 text-sm text-[#475569]">{doc.subtitle}</p>
                )}

                {design.template !== 'modern' && (
                  <div className="mt-4 space-y-1 text-xs text-[#475569]">
                    <p>
                      <span className="font-medium text-slate-500">
                        {doc.quotationNoLabel.replace('*', '')}:{' '}
                      </span>
                      <span className="font-bold text-[#1E293B] tabular-nums">
                        {doc.quotationNo}
                      </span>
                    </p>
                    <p>
                      <span className="font-medium text-slate-500">
                        {doc.dateLabel.replace('*', '')}:{' '}
                      </span>
                      <span className="font-semibold text-[#1E293B] tabular-nums">
                        {doc.quotationDate}
                      </span>
                    </p>
                    {doc.validTillDate && (
                      <p>
                        <span className="font-medium text-slate-500">{doc.validTillLabel}: </span>
                        <span className="font-semibold text-[#1E293B] tabular-nums">
                          {doc.validTillDate}
                        </span>
                      </p>
                    )}
                    {doc.metaCustomFields.map(
                      (mf) =>
                        mf.value && (
                          <p key={mf.id}>
                            <span className="font-medium text-slate-500">{mf.label}: </span>
                            <span className="font-semibold text-[#1E293B]">{mf.value}</span>
                          </p>
                        )
                    )}
                  </div>
                )}
              </div>

              {doc.logoDataUrl && (
                <img
                  src={doc.logoDataUrl}
                  alt="Business Logo"
                  style={{ width: `${doc.logoWidth}px` }}
                  className="max-h-24 object-contain"
                />
              )}
            </div>
          )}

          {/* Modern B2B 4-Column KPI Strip */}
          {design.template === 'modern' && (
            <div
              className="mt-5 mb-6 grid grid-cols-2 sm:grid-cols-4 gap-3 rounded-xl p-4 border border-slate-200"
              style={{ backgroundColor: hexToTint(accent, 0.05) }}
            >
              <div>
                <p className="text-[11px] font-medium text-slate-500">
                  {doc.quotationNoLabel.replace('*', '')}
                </p>
                <p className="text-sm font-bold text-[#1E293B] tabular-nums mt-0.5">
                  {doc.quotationNo}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">
                  {doc.dateLabel.replace('*', '')}
                </p>
                <p className="text-sm font-bold text-[#1E293B] tabular-nums mt-0.5">
                  {doc.quotationDate}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">{doc.validTillLabel}</p>
                <p className="text-sm font-bold text-[#1E293B] tabular-nums mt-0.5">
                  {doc.validTillDate || '—'}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-medium text-slate-500">Total Amount</p>
                <p className="text-sm font-extrabold tabular-nums mt-0.5" style={{ color: accent }}>
                  {doc.hideGrandTotal ? '—' : formatMoney(totals.grandTotal, doc.currencyCode)}
                </p>
              </div>
            </div>
          )}

          {/* Party Details Grid */}
          <div
            className={`mt-6 grid gap-5 ${
              doc.shipping.enabled ? 'grid-cols-1 sm:grid-cols-3' : 'grid-cols-1 sm:grid-cols-2'
            }`}
          >
            {/* Vendor */}
            <div
              className={`rounded-lg p-4 ${
                design.template === 'minimalist'
                  ? 'border border-slate-100 bg-white'
                  : 'border border-slate-200'
              }`}
              style={
                design.template === 'classic' || design.template === 'compact_gst'
                  ? { backgroundColor: hexToTint(accent, 0.04) }
                  : undefined
              }
            >
              <p
                className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
                style={{ color: accent }}
              >
                {doc.vendor.sectionLabel}
              </p>
              <p className="text-sm font-bold text-[#0F172A]">
                {doc.vendor.name || 'Your Business Name'}
              </p>
              {formatAddressLines(doc.vendor).map((line, idx) => (
                <p key={idx} className="text-xs text-[#475569] leading-relaxed">
                  {line}
                </p>
              ))}
              {doc.vendor.taxId && (
                <p className="mt-1 text-xs font-medium text-[#1E293B]">Tax ID: {doc.vendor.taxId}</p>
              )}
              {(doc.vendor.email || doc.vendor.phone) && (
                <p className="mt-1 text-xs text-[#475569]">
                  {[doc.vendor.email, doc.vendor.phone].filter(Boolean).join(' · ')}
                </p>
              )}
              {doc.vendor.customFields.map(
                (cf) =>
                  cf.label &&
                  cf.value && (
                    <p key={cf.id} className="text-xs text-[#475569]">
                      <span className="font-medium">{cf.label}:</span> {cf.value}
                    </p>
                  )
              )}
            </div>

            {/* Client */}
            <div
              className={`rounded-lg p-4 ${
                design.template === 'minimalist'
                  ? 'border border-slate-100 bg-white'
                  : 'border border-slate-200'
              }`}
              style={
                design.template === 'classic' || design.template === 'compact_gst'
                  ? { backgroundColor: hexToTint(accent, 0.04) }
                  : undefined
              }
            >
              <p
                className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
                style={{ color: accent }}
              >
                {doc.client.sectionLabel}
              </p>
              <p className="text-sm font-bold text-[#0F172A]">
                {doc.client.name || 'Client / Company Name'}
              </p>
              {formatAddressLines(doc.client).map((line, idx) => (
                <p key={idx} className="text-xs text-[#475569] leading-relaxed">
                  {line}
                </p>
              ))}
              {doc.client.taxId && (
                <p className="mt-1 text-xs font-medium text-[#1E293B]">Tax ID: {doc.client.taxId}</p>
              )}
              {(doc.client.email || doc.client.phone) && (
                <p className="mt-1 text-xs text-[#475569]">
                  {[doc.client.email, doc.client.phone].filter(Boolean).join(' · ')}
                </p>
              )}
              {doc.client.customFields.map(
                (cf) =>
                  cf.label &&
                  cf.value && (
                    <p key={cf.id} className="text-xs text-[#475569]">
                      <span className="font-medium">{cf.label}:</span> {cf.value}
                    </p>
                  )
              )}
            </div>

            {/* Shipping if enabled */}
            {doc.shipping.enabled && (
              <div className="rounded-lg border border-slate-200 p-4">
                <p
                  className="text-[11px] font-bold uppercase tracking-wider mb-1.5"
                  style={{ color: accent }}
                >
                  Ship To
                </p>
                <p className="text-sm font-bold text-[#0F172A]">
                  {doc.shipping.name || doc.client.name}
                </p>
                <p className="text-xs text-[#475569] leading-relaxed">
                  {[
                    doc.shipping.street,
                    doc.shipping.city,
                    doc.shipping.state,
                    doc.shipping.postalCode,
                  ]
                    .filter(Boolean)
                    .join(', ')}
                </p>
              </div>
            )}
          </div>

          {/* Line Items Table */}
          <div className="mt-7 overflow-hidden rounded-lg border border-slate-200">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr
                  style={
                    design.template === 'minimalist'
                      ? { backgroundColor: '#F8FAFC', color: '#0F172A', borderBottom: '1px solid #E2E8F0' }
                      : { backgroundColor: accent, color: headerTextColor }
                  }
                >
                  <th className="px-3 py-2.5 font-semibold w-8">#</th>
                  <th className="px-3 py-2.5 font-semibold">{doc.columns.itemLabel}</th>
                  {doc.columns.showHsn && (
                    <th className="px-2.5 py-2.5 font-semibold">{doc.columns.hsnLabel}</th>
                  )}
                  {doc.columns.showUnit && (
                    <th className="px-2.5 py-2.5 font-semibold">{doc.columns.unitLabel}</th>
                  )}
                  <th className="px-2.5 py-2.5 font-semibold text-right">
                    {doc.columns.qtyLabel}
                  </th>
                  <th className="px-2.5 py-2.5 font-semibold text-right">
                    {doc.columns.rateLabel}
                  </th>
                  {doc.columns.showDiscount && (
                    <th className="px-2.5 py-2.5 font-semibold text-right">
                      {doc.columns.discountLabel}
                    </th>
                  )}
                  {doc.columns.showTax && (
                    <th className="px-2.5 py-2.5 font-semibold text-right">
                      {doc.columns.taxLabel}
                    </th>
                  )}
                  {visibleCustomCols.map((cc) => (
                    <th key={cc.id} className="px-2.5 py-2.5 font-semibold">
                      {cc.label}
                    </th>
                  ))}
                  {doc.columns.showAmount && (
                    <th className="px-3 py-2.5 font-semibold text-right">
                      {doc.columns.amountLabel}
                    </th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {(() => {
                  let lineCounter = 0;
                  return doc.items.map((item) => {
                    if (item.isGroupHeader) {
                      const colSpan =
                        4 +
                        (doc.columns.showHsn ? 1 : 0) +
                        (doc.columns.showUnit ? 1 : 0) +
                        (doc.columns.showDiscount ? 1 : 0) +
                        (doc.columns.showTax ? 1 : 0) +
                        (doc.columns.showAmount ? 1 : 0) +
                        visibleCustomCols.length;
                      return (
                        <tr
                          key={item.id}
                          className="print-break-inside-avoid font-bold"
                          style={{ backgroundColor: hexToTint(accent, 0.08), color: accent }}
                        >
                          <td colSpan={colSpan} className="px-3 py-2">
                            {item.name}
                          </td>
                        </tr>
                      );
                    }

                    lineCounter += 1;
                    const calc = calculateLineItem(
                      item,
                      doc.taxConfig,
                      doc.columns.showDiscount,
                      doc.columns.showTax
                    );

                    return (
                      <tr key={item.id} className="print-break-inside-avoid align-top">
                        <td className="px-3 py-2.5 text-slate-400 tabular-nums">{lineCounter}</td>
                        <td className="px-3 py-2.5">
                          <div className="flex items-start gap-2.5">
                            {item.thumbnail && (
                              <img
                                src={item.thumbnail}
                                alt={item.name}
                                className="h-9 w-9 rounded border border-slate-200 object-cover shrink-0"
                              />
                            )}
                            <div>
                              <p className="font-semibold text-[#0F172A]">
                                {item.name || 'Untitled Item'}
                              </p>
                              {item.showDescription && item.description && (
                                <p className="mt-0.5 text-[11px] text-[#475569] whitespace-pre-line">
                                  {item.description}
                                </p>
                              )}
                            </div>
                          </div>
                        </td>
                        {doc.columns.showHsn && (
                          <td className="px-2.5 py-2.5 tabular-nums text-[#475569]">
                            {item.hsnCode || '—'}
                          </td>
                        )}
                        {doc.columns.showUnit && (
                          <td className="px-2.5 py-2.5 text-[#475569]">{item.unit || '—'}</td>
                        )}
                        <td className="px-2.5 py-2.5 text-right tabular-nums text-[#1E293B]">
                          {item.quantity}
                        </td>
                        <td className="px-2.5 py-2.5 text-right tabular-nums text-[#1E293B]">
                          {formatMoney(item.rate, doc.currencyCode)}
                        </td>
                        {doc.columns.showDiscount && (
                          <td className="px-2.5 py-2.5 text-right tabular-nums text-[#475569]">
                            {item.discountValue > 0
                              ? item.discountType === 'percent'
                                ? `${item.discountValue}%`
                                : formatMoney(item.discountValue, doc.currencyCode)
                              : '—'}
                          </td>
                        )}
                        {doc.columns.showTax && (
                          <td className="px-2.5 py-2.5 text-right tabular-nums text-[#475569]">
                            {calc.effectiveTaxRate}%
                          </td>
                        )}
                        {visibleCustomCols.map((cc) => (
                          <td key={cc.id} className="px-2.5 py-2.5 text-[#475569]">
                            {item.customValues?.[cc.id] || '—'}
                          </td>
                        ))}
                        {doc.columns.showAmount && (
                          <td className="px-3 py-2.5 text-right font-semibold tabular-nums text-[#0F172A]">
                            {formatMoney(calc.lineTotal, doc.currencyCode)}
                          </td>
                        )}
                      </tr>
                    );
                  });
                })()}
              </tbody>
            </table>
          </div>

          {/* Compact GST HSN Summary Table */}
          {design.template === 'compact_gst' &&
            doc.taxConfig.type === 'gst_india' &&
            totals.hsnSummary.length > 0 && (
              <div className="print-break-inside-avoid mt-5 overflow-hidden rounded-lg border border-slate-200">
                <div className="bg-slate-50 px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-600 border-b border-slate-200">
                  HSN / SAC Tax Summary
                </div>
                <table className="w-full border-collapse text-right text-[11px] tabular-nums">
                  <thead>
                    <tr className="border-b border-slate-200 bg-slate-50/50 text-slate-600">
                      <th className="px-3 py-1.5 text-left">HSN/SAC</th>
                      <th className="px-2.5 py-1.5">Taxable Value</th>
                      {totals.isIntraStateGst ? (
                        <>
                          <th className="px-2.5 py-1.5">CGST Rate</th>
                          <th className="px-2.5 py-1.5">CGST Amt</th>
                          <th className="px-2.5 py-1.5">SGST Rate</th>
                          <th className="px-2.5 py-1.5">SGST Amt</th>
                        </>
                      ) : (
                        <>
                          <th className="px-2.5 py-1.5">IGST Rate</th>
                          <th className="px-2.5 py-1.5">IGST Amt</th>
                        </>
                      )}
                      <th className="px-3 py-1.5">Total Tax</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {totals.hsnSummary.map((row) => (
                      <tr key={row.hsnCode}>
                        <td className="px-3 py-1.5 text-left font-medium text-[#1E293B]">
                          {row.hsnCode}
                        </td>
                        <td className="px-2.5 py-1.5">
                          {formatMoney(row.taxableAmount, doc.currencyCode)}
                        </td>
                        {totals.isIntraStateGst ? (
                          <>
                            <td className="px-2.5 py-1.5">{row.cgstRate}%</td>
                            <td className="px-2.5 py-1.5">
                              {formatMoney(row.cgstAmount, doc.currencyCode)}
                            </td>
                            <td className="px-2.5 py-1.5">{row.sgstRate}%</td>
                            <td className="px-2.5 py-1.5">
                              {formatMoney(row.sgstAmount, doc.currencyCode)}
                            </td>
                          </>
                        ) : (
                          <>
                            <td className="px-2.5 py-1.5">{row.igstRate}%</td>
                            <td className="px-2.5 py-1.5">
                              {formatMoney(row.igstAmount, doc.currencyCode)}
                            </td>
                          </>
                        )}
                        <td className="px-3 py-1.5 font-semibold text-[#0F172A]">
                          {formatMoney(row.totalTax, doc.currencyCode)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          {/* Totals & Words Section */}
          <div className="print-break-inside-avoid mt-6 grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-6 space-y-2 text-xs text-[#475569]">
              {doc.showTotalInWords && !doc.hideGrandTotal && (
                <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Total in Words
                  </p>
                  <p className="mt-1 font-semibold text-[#1E293B]">
                    {numberToCurrencyWords(totals.grandTotal, doc.currencyCode)}
                  </p>
                </div>
              )}
              {doc.summariseTotalQty && (
                <p>
                  <span className="font-semibold text-slate-600">Total Quantity: </span>
                  <span className="tabular-nums font-bold text-[#1E293B]">
                    {totals.totalQuantity}
                  </span>
                </p>
              )}
            </div>

            <div className="sm:col-span-6">
              <div
                className="rounded-lg border border-slate-200 p-4 space-y-1.5 text-xs"
                style={
                  design.template === 'modern'
                    ? { backgroundColor: hexToTint(accent, 0.06) }
                    : undefined
                }
              >
                <div className="flex justify-between text-[#475569]">
                  <span>Subtotal</span>
                  <span className="font-semibold tabular-nums text-[#1E293B]">
                    {formatMoney(totals.subtotalTaxable, doc.currencyCode)}
                  </span>
                </div>
                {totals.globalDiscountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Discount</span>
                    <span className="tabular-nums">
                      −{formatMoney(totals.globalDiscountAmount, doc.currencyCode)}
                    </span>
                  </div>
                )}
                {totals.taxBreakdown.map((t) => (
                  <div key={t.label} className="flex justify-between text-[#475569]">
                    <span>{t.label}</span>
                    <span className="tabular-nums text-[#1E293B]">
                      {formatMoney(t.amount, doc.currencyCode)}
                    </span>
                  </div>
                ))}
                {doc.showAdditionalCharges &&
                  doc.additionalCharges.map((c) => (
                    <div key={c.id} className="flex justify-between text-[#475569]">
                      <span>{c.label}</span>
                      <span className="tabular-nums text-[#1E293B]">
                        {formatMoney(c.amount, doc.currencyCode)}
                      </span>
                    </div>
                  ))}
                {doc.roundOffTotal && totals.roundOffDelta !== 0 && (
                  <div className="flex justify-between text-slate-500">
                    <span>Round Off</span>
                    <span className="tabular-nums">
                      {totals.roundOffDelta > 0 ? '+' : ''}
                      {formatMoney(totals.roundOffDelta, doc.currencyCode)}
                    </span>
                  </div>
                )}
                {!doc.hideGrandTotal && (
                  <div className="flex justify-between items-baseline border-t border-slate-200 pt-2.5 mt-2">
                    <span className="text-sm font-bold text-[#0F172A]">Total</span>
                    <span
                      className="text-lg font-extrabold tabular-nums"
                      style={{ color: accent }}
                    >
                      {formatMoney(totals.grandTotal, doc.currencyCode)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer Sections */}
          <div className="print-break-inside-avoid mt-7 grid grid-cols-1 sm:grid-cols-12 gap-6 border-t border-slate-200 pt-5 text-xs">
            <div className="sm:col-span-8 space-y-4">
              {doc.footer.showTerms && doc.footer.terms.length > 0 && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] text-slate-500 mb-1.5">
                    Terms & Conditions
                  </p>
                  <ol className="list-decimal list-inside space-y-1 text-[#475569]">
                    {doc.footer.terms.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ol>
                </div>
              )}

              {doc.footer.showNotes && doc.footer.notes && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] text-slate-500 mb-1">
                    Notes
                  </p>
                  <p className="text-[#475569] whitespace-pre-line">{doc.footer.notes}</p>
                </div>
              )}

              {doc.footer.showAdditionalInfo && doc.footer.additionalInfo && (
                <div>
                  <p className="font-bold uppercase tracking-wider text-[10px] text-slate-500 mb-1">
                    Additional Information
                  </p>
                  <p className="text-[#475569] whitespace-pre-line">{doc.footer.additionalInfo}</p>
                </div>
              )}

              {doc.footer.showContact && doc.footer.contactDetails && (
                <p className="text-[#475569]">{doc.footer.contactDetails}</p>
              )}
            </div>

            {doc.footer.showSignature && (
              <div className="sm:col-span-4 flex flex-col items-end justify-end text-right">
                {doc.footer.signatureDataUrl && (
                  <img
                    src={doc.footer.signatureDataUrl}
                    alt="Authorized Signature"
                    className="h-16 object-contain mb-1.5"
                  />
                )}
                <div className="w-40 border-t border-slate-300 pt-1.5">
                  <p className="font-semibold text-[#1E293B]">
                    {doc.footer.signatoryName || 'Authorized Signatory'}
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Executive Full-Bleed Footer Band */}
        {design.template === 'executive' && (
          <div
            className="px-8 sm:px-10 py-3 text-center text-[11px]"
            style={{ backgroundColor: accent, color: headerTextColor }}
          >
            {[doc.vendor.name, doc.vendor.email, doc.vendor.phone].filter(Boolean).join(' · ') ||
              'Thank you for your business'}
          </div>
        )}
      </div>
    );
  }
);

QuotationPreviewSheet.displayName = 'QuotationPreviewSheet';

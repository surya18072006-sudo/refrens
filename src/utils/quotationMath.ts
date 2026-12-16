import { LineItem, QuotationDocument, TaxConfig } from '../types/quotation';

export function round2(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export interface CurrencyMeta {
  code: string;
  symbol: string;
  name: string;
  majorUnit: string;
  minorUnit: string;
  useIndianSystem?: boolean;
}

export const CURRENCIES: CurrencyMeta[] = [
  { code: 'INR', symbol: '₹', name: 'Indian Rupee', majorUnit: 'Rupees', minorUnit: 'Paise', useIndianSystem: true },
  { code: 'USD', symbol: '$', name: 'US Dollar', majorUnit: 'Dollars', minorUnit: 'Cents' },
  { code: 'GBP', symbol: '£', name: 'British Pound', majorUnit: 'Pounds', minorUnit: 'Pence' },
  { code: 'EUR', symbol: '€', name: 'Euro', majorUnit: 'Euros', minorUnit: 'Cents' },
  { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', majorUnit: 'Australian Dollars', minorUnit: 'Cents' },
  { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', majorUnit: 'Canadian Dollars', minorUnit: 'Cents' },
  { code: 'AED', symbol: 'AED ', name: 'UAE Dirham', majorUnit: 'Dirhams', minorUnit: 'Fils' },
  { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar', majorUnit: 'Singapore Dollars', minorUnit: 'Cents' },
  { code: 'ZAR', symbol: 'R', name: 'South African Rand', majorUnit: 'Rand', minorUnit: 'Cents' },
  { code: 'JPY', symbol: '¥', name: 'Japanese Yen', majorUnit: 'Yen', minorUnit: 'Sen' },
];

export function getCurrencyMeta(code: string): CurrencyMeta {
  return CURRENCIES.find((c) => c.code === code) || CURRENCIES[1];
}

export function formatMoney(amount: number, currencyCode: string): string {
  const meta = getCurrencyMeta(currencyCode);
  const abs = Math.abs(round2(amount));
  const locale = meta.useIndianSystem ? 'en-IN' : 'en-US';
  const formatted = abs.toLocaleString(locale, {
    minimumFractionDigits: currencyCode === 'JPY' ? 0 : 2,
    maximumFractionDigits: currencyCode === 'JPY' ? 0 : 2,
  });
  return `${amount < 0 ? '-' : ''}${meta.symbol}${formatted}`;
}

export interface LineItemCalculation {
  grossAmount: number;
  discountAmount: number;
  taxableAmount: number;
  taxAmount: number;
  lineTotal: number;
  effectiveTaxRate: number;
}

export function calculateLineItem(
  item: LineItem,
  taxConfig: TaxConfig,
  showDiscount: boolean,
  showTaxColumn: boolean
): LineItemCalculation {
  if (item.isGroupHeader) {
    return {
      grossAmount: 0,
      discountAmount: 0,
      taxableAmount: 0,
      taxAmount: 0,
      lineTotal: 0,
      effectiveTaxRate: 0,
    };
  }

  const qty = Math.max(0, Number(item.quantity) || 0);
  const rate = Math.max(0, Number(item.rate) || 0);
  const baseTotal = round2(qty * rate);

  let discountAmount = 0;
  if (showDiscount && item.discountValue > 0) {
    if (item.discountType === 'percent') {
      discountAmount = round2((baseTotal * Math.min(100, item.discountValue)) / 100);
    } else {
      discountAmount = round2(Math.min(baseTotal, item.discountValue));
    }
  }

  const netBeforeOrWithTax = round2(Math.max(0, baseTotal - discountAmount));
  const activeTaxRate =
    taxConfig.type === 'none'
      ? 0
      : showTaxColumn
      ? Math.max(0, Number(item.taxRate) || 0)
      : Math.max(0, Number(taxConfig.defaultRate) || 0);

  let taxableAmount = netBeforeOrWithTax;
  let taxAmount = 0;
  let lineTotal = netBeforeOrWithTax;

  if (activeTaxRate > 0) {
    if (taxConfig.mode === 'inclusive') {
      taxableAmount = round2(netBeforeOrWithTax / (1 + activeTaxRate / 100));
      taxAmount = round2(netBeforeOrWithTax - taxableAmount);
      lineTotal = netBeforeOrWithTax;
    } else {
      taxableAmount = netBeforeOrWithTax;
      taxAmount = round2((taxableAmount * activeTaxRate) / 100);
      lineTotal = round2(taxableAmount + taxAmount);
    }
  }

  return {
    grossAmount: baseTotal,
    discountAmount,
    taxableAmount,
    taxAmount,
    lineTotal,
    effectiveTaxRate: activeTaxRate,
  };
}

export interface TaxBreakdownLine {
  label: string;
  rate: number;
  amount: number;
}

export interface HsnSummaryRow {
  hsnCode: string;
  taxableAmount: number;
  cgstRate: number;
  cgstAmount: number;
  sgstRate: number;
  sgstAmount: number;
  igstRate: number;
  igstAmount: number;
  totalTax: number;
}

export interface QuotationTotals {
  totalQuantity: number;
  subtotalTaxable: number;
  totalRowDiscounts: number;
  globalDiscountAmount: number;
  taxableAfterGlobalDiscount: number;
  totalTax: number;
  taxBreakdown: TaxBreakdownLine[];
  additionalChargesTotal: number;
  preRoundGrandTotal: number;
  roundOffDelta: number;
  grandTotal: number;
  isIntraStateGst: boolean;
  hsnSummary: HsnSummaryRow[];
}

export function resolveIsIntraStateGst(doc: QuotationDocument): boolean {
  if (doc.taxConfig.gstSplit === 'cgst_sgst') return true;
  if (doc.taxConfig.gstSplit === 'igst') return false;
  const vState = doc.vendor.state.trim().toLowerCase();
  const cState = doc.client.state.trim().toLowerCase();
  if (!vState || !cState) return true;
  return vState === cState;
}

export function calculateQuotationTotals(doc: QuotationDocument): QuotationTotals {
  const showDiscount = doc.columns.showDiscount;
  const showTax = doc.columns.showTax;
  const isIntraStateGst = resolveIsIntraStateGst(doc);

  let totalQuantity = 0;
  let subtotalTaxable = 0;
  let totalRowDiscounts = 0;

  const lineCalcs = doc.items.map((item) => {
    const calc = calculateLineItem(item, doc.taxConfig, showDiscount, showTax);
    if (!item.isGroupHeader) {
      totalQuantity = round2(totalQuantity + (Number(item.quantity) || 0));
      subtotalTaxable = round2(subtotalTaxable + calc.taxableAmount);
      totalRowDiscounts = round2(totalRowDiscounts + calc.discountAmount);
    }
    return { item, calc };
  });

  let globalDiscountAmount = 0;
  if (doc.showGlobalDiscount && doc.globalDiscountValue > 0 && subtotalTaxable > 0) {
    if (doc.globalDiscountType === 'percent') {
      globalDiscountAmount = round2((subtotalTaxable * Math.min(100, doc.globalDiscountValue)) / 100);
    } else {
      globalDiscountAmount = round2(Math.min(subtotalTaxable, doc.globalDiscountValue));
    }
  }

  const discountFactor =
    subtotalTaxable > 0 ? Math.max(0, subtotalTaxable - globalDiscountAmount) / subtotalTaxable : 1;
  const taxableAfterGlobalDiscount = round2(Math.max(0, subtotalTaxable - globalDiscountAmount));

  const rateBuckets = new Map<number, { taxable: number; tax: number }>();
  const hsnBuckets = new Map<string, HsnSummaryRow>();

  let totalTax = 0;

  for (const { item, calc } of lineCalcs) {
    if (item.isGroupHeader) continue;
    const adjustedTaxable = round2(calc.taxableAmount * discountFactor);
    const adjustedTax = round2(calc.taxAmount * discountFactor);
    totalTax = round2(totalTax + adjustedTax);

    if (calc.effectiveTaxRate > 0) {
      const existing = rateBuckets.get(calc.effectiveTaxRate) || { taxable: 0, tax: 0 };
      existing.taxable = round2(existing.taxable + adjustedTaxable);
      existing.tax = round2(existing.tax + adjustedTax);
      rateBuckets.set(calc.effectiveTaxRate, existing);
    }

    const hsnKey = (item.hsnCode || '—').trim() || '—';
    const existingHsn = hsnBuckets.get(hsnKey) || {
      hsnCode: hsnKey,
      taxableAmount: 0,
      cgstRate: 0,
      cgstAmount: 0,
      sgstRate: 0,
      sgstAmount: 0,
      igstRate: 0,
      igstAmount: 0,
      totalTax: 0,
    };

    existingHsn.taxableAmount = round2(existingHsn.taxableAmount + adjustedTaxable);
    if (doc.taxConfig.type === 'gst_india') {
      if (isIntraStateGst) {
        const halfRate = round2(calc.effectiveTaxRate / 2);
        const halfTax = round2(adjustedTax / 2);
        const otherHalf = round2(adjustedTax - halfTax);
        existingHsn.cgstRate = halfRate;
        existingHsn.sgstRate = halfRate;
        existingHsn.cgstAmount = round2(existingHsn.cgstAmount + halfTax);
        existingHsn.sgstAmount = round2(existingHsn.sgstAmount + otherHalf);
      } else {
        existingHsn.igstRate = calc.effectiveTaxRate;
        existingHsn.igstAmount = round2(existingHsn.igstAmount + adjustedTax);
      }
    } else {
      existingHsn.igstRate = calc.effectiveTaxRate;
      existingHsn.igstAmount = round2(existingHsn.igstAmount + adjustedTax);
    }
    existingHsn.totalTax = round2(existingHsn.totalTax + adjustedTax);
    hsnBuckets.set(hsnKey, existingHsn);
  }

  const taxBreakdown: TaxBreakdownLine[] = [];
  const sortedRates = Array.from(rateBuckets.keys()).sort((a, b) => a - b);

  for (const rate of sortedRates) {
    const bucket = rateBuckets.get(rate)!;
    if (doc.taxConfig.type === 'gst_india') {
      if (isIntraStateGst) {
        const halfRate = round2(rate / 2);
        const cgst = round2(bucket.tax / 2);
        const sgst = round2(bucket.tax - cgst);
        taxBreakdown.push({ label: `CGST (${halfRate}%)`, rate: halfRate, amount: cgst });
        taxBreakdown.push({ label: `SGST (${halfRate}%)`, rate: halfRate, amount: sgst });
      } else {
        taxBreakdown.push({ label: `IGST (${rate}%)`, rate, amount: bucket.tax });
      }
    } else if (doc.taxConfig.type === 'vat') {
      taxBreakdown.push({ label: `VAT (${rate}%)`, rate, amount: bucket.tax });
    } else if (doc.taxConfig.type === 'custom') {
      const name = doc.taxConfig.customTaxName.trim() || 'Tax';
      taxBreakdown.push({ label: `${name} (${rate}%)`, rate, amount: bucket.tax });
    }
  }

  const additionalChargesTotal = doc.showAdditionalCharges
    ? round2(doc.additionalCharges.reduce((sum, c) => sum + (Number(c.amount) || 0), 0))
    : 0;

  const preRoundGrandTotal = round2(taxableAfterGlobalDiscount + totalTax + additionalChargesTotal);
  const grandTotal = doc.roundOffTotal ? Math.round(preRoundGrandTotal) : preRoundGrandTotal;
  const roundOffDelta = round2(grandTotal - preRoundGrandTotal);

  return {
    totalQuantity,
    subtotalTaxable,
    totalRowDiscounts,
    globalDiscountAmount,
    taxableAfterGlobalDiscount,
    totalTax,
    taxBreakdown,
    additionalChargesTotal,
    preRoundGrandTotal,
    roundOffDelta,
    grandTotal,
    isIntraStateGst,
    hsnSummary: Array.from(hsnBuckets.values()),
  };
}

const ONES = [
  '',
  'One',
  'Two',
  'Three',
  'Four',
  'Five',
  'Six',
  'Seven',
  'Eight',
  'Nine',
  'Ten',
  'Eleven',
  'Twelve',
  'Thirteen',
  'Fourteen',
  'Fifteen',
  'Sixteen',
  'Seventeen',
  'Eighteen',
  'Nineteen',
];

const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

function twoDigitsToWords(n: number): string {
  if (n < 20) return ONES[n];
  const t = Math.floor(n / 10);
  const o = n % 10;
  return `${TENS[t]}${o ? ` ${ONES[o]}` : ''}`;
}

function threeDigitsToWords(n: number): string {
  const h = Math.floor(n / 100);
  const rem = n % 100;
  const parts: string[] = [];
  if (h > 0) parts.push(`${ONES[h]} Hundred`);
  if (rem > 0) parts.push(twoDigitsToWords(rem));
  return parts.join(' ');
}

function integerToIndianWords(num: number): string {
  if (num === 0) return 'Zero';
  const crore = Math.floor(num / 10000000);
  const lakh = Math.floor((num % 10000000) / 100000);
  const thousand = Math.floor((num % 100000) / 1000);
  const rest = num % 1000;

  const parts: string[] = [];
  if (crore > 0) parts.push(`${integerToIndianWords(crore)} Crore`);
  if (lakh > 0) parts.push(`${twoDigitsToWords(lakh)} Lakh`);
  if (thousand > 0) parts.push(`${twoDigitsToWords(thousand)} Thousand`);
  if (rest > 0) parts.push(threeDigitsToWords(rest));
  return parts.join(' ').trim();
}

function integerToInternationalWords(num: number): string {
  if (num === 0) return 'Zero';
  const scales = ['', 'Thousand', 'Million', 'Billion', 'Trillion'];
  let n = num;
  let scaleIdx = 0;
  const parts: string[] = [];

  while (n > 0) {
    const chunk = n % 1000;
    if (chunk > 0) {
      const chunkWords = threeDigitsToWords(chunk);
      parts.unshift(scales[scaleIdx] ? `${chunkWords} ${scales[scaleIdx]}` : chunkWords);
    }
    n = Math.floor(n / 1000);
    scaleIdx += 1;
  }

  return parts.join(' ').trim();
}

export function numberToCurrencyWords(amount: number, currencyCode: string): string {
  const meta = getCurrencyMeta(currencyCode);
  const safe = Math.max(0, round2(amount));
  const whole = Math.floor(safe);
  const fraction = Math.round((safe - whole) * 100);

  const wholeWords = meta.useIndianSystem
    ? integerToIndianWords(whole)
    : integerToInternationalWords(whole);

  if (fraction > 0) {
    const fracWords = twoDigitsToWords(fraction);
    return `${meta.majorUnit} ${wholeWords} and ${fracWords} ${meta.minorUnit} Only`;
  }
  return `${meta.majorUnit} ${wholeWords} Only`;
}

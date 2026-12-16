export type AppViewMode = 'generator' | 'fantasy' | 'airline';
export type GeneratorStep = 1 | 2;
export type DocumentKind = 'quotation' | 'invoice' | 'proforma' | 'purchase_order' | 'delivery_challan';

export interface CustomField {
  id: string;
  label: string;
  value: string;
}

export interface PartyDetails {
  sectionLabel: string;
  country: string;
  name: string;
  taxId: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  email: string;
  phone: string;
  customFields: CustomField[];
}

export interface ShippingDetails {
  enabled: boolean;
  name: string;
  street: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
}

export interface CustomColumnDef {
  id: string;
  label: string;
  type: 'text' | 'number';
  visible: boolean;
}

export interface ColumnSettings {
  itemLabel: string;
  hsnLabel: string;
  showHsn: boolean;
  unitLabel: string;
  showUnit: boolean;
  qtyLabel: string;
  rateLabel: string;
  taxLabel: string;
  showTax: boolean;
  discountLabel: string;
  showDiscount: boolean;
  amountLabel: string;
  showAmount: boolean;
  customColumns: CustomColumnDef[];
}

export type TaxSystemType = 'none' | 'gst_india' | 'vat' | 'custom';
export type TaxMode = 'exclusive' | 'inclusive';
export type GstSplitMode = 'auto' | 'cgst_sgst' | 'igst';

export interface TaxConfig {
  type: TaxSystemType;
  mode: TaxMode;
  gstSplit: GstSplitMode;
  defaultRate: number;
  customTaxName: string;
}

export interface LineItem {
  id: string;
  isGroupHeader?: boolean;
  name: string;
  description?: string;
  showDescription?: boolean;
  thumbnail?: string;
  hsnCode: string;
  unit: string;
  quantity: number;
  rate: number;
  taxRate: number;
  discountValue: number;
  discountType: 'percent' | 'flat';
  customValues: Record<string, string>;
}

export interface AdditionalCharge {
  id: string;
  label: string;
  amount: number;
}

export interface AttachmentChip {
  id: string;
  name: string;
  sizeLabel: string;
}

export interface FooterModules {
  showTerms: boolean;
  terms: string[];
  showNotes: boolean;
  notes: string;
  showAttachments: boolean;
  attachments: AttachmentChip[];
  showSignature: boolean;
  signatureDataUrl: string;
  signatoryName: string;
  showContact: boolean;
  contactDetails: string;
  showAdditionalInfo: boolean;
  additionalInfo: string;
}

export type TemplateId = 'classic' | 'modern' | 'minimalist' | 'executive' | 'compact_gst';
export type FontChoice = 'Plus Jakarta Sans' | 'Poppins' | 'Merriweather' | 'JetBrains Mono' | 'Cormorant Garamond';
export type PaperSize = 'A4' | 'Letter';
export type MarginSize = 'compact' | 'normal' | 'wide';
export type WatermarkOption = 'none' | 'QUOTATION' | 'DRAFT' | 'PROFORMA' | 'TAX INVOICE';

export interface DesignSettings {
  template: TemplateId;
  themeColor: string;
  headerContrast: 'auto' | 'light' | 'dark';
  fontFamily: FontChoice;
  paperSize: PaperSize;
  margins: MarginSize;
  watermark: WatermarkOption;
}

export interface QuotationDocument {
  id: string;
  documentKind: DocumentKind;
  title: string;
  subtitle: string;
  showSubtitle: boolean;
  quotationNoLabel: string;
  quotationNo: string;
  dateLabel: string;
  quotationDate: string;
  validTillLabel: string;
  validTillDate: string;
  metaCustomFields: CustomField[];
  logoDataUrl: string;
  logoWidth: number;
  vendor: PartyDetails;
  client: PartyDetails;
  shipping: ShippingDetails;
  currencyCode: string;
  taxConfig: TaxConfig;
  columns: ColumnSettings;
  items: LineItem[];
  globalDiscountValue: number;
  globalDiscountType: 'percent' | 'flat';
  showGlobalDiscount: boolean;
  additionalCharges: AdditionalCharge[];
  showAdditionalCharges: boolean;
  showTotalInWords: boolean;
  roundOffTotal: boolean;
  summariseTotalQty: boolean;
  hideGrandTotal: boolean;
  footer: FooterModules;
  design: DesignSettings;
  updatedAt: string;
}

export type QuoteStatus = 'Draft' | 'Sent' | 'Viewed' | 'Accepted' | 'Rejected';

export interface SavedQuotationRecord {
  id: string;
  status: QuoteStatus;
  savedAt: string;
  clientName: string;
  docNumber: string;
  grandTotal: number;
  currencyCode: string;
  document: QuotationDocument;
}

export interface FantasyBrandConfig {
  brandWord1: string;
  brandWord2: string;
  buttonText: string;
  taglineLine1: string;
  taglineLine2: string;
  domain1: string;
  domain2: string;
  domain3: string;
  domain4: string;
  aspectRatio: '16:9' | '4:3' | 'full';
}

export interface AirlineBrandConfig {
  brandName: string;
  framing: '16:9' | '9:16';
}

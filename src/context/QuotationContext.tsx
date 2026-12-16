import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  applyFormatPreset,
  createBlankQuotation,
  createSampleQuotation,
  DEFAULT_AIRLINE_BRAND,
  DEFAULT_FANTASY_BRAND,
  FormatPresetKey,
  IndustryPresetKey,
} from '../data/presets';
import {
  AirlineBrandConfig,
  AppViewMode,
  FantasyBrandConfig,
  GeneratorStep,
  LineItem,
  QuotationDocument,
  QuoteStatus,
  SavedQuotationRecord,
} from '../types/quotation';
import { calculateQuotationTotals } from '../utils/quotationMath';

const STORAGE_DOC_KEY = 'refrens_current_quotation_v1';
const STORAGE_SAVED_KEY = 'refrens_saved_quotations_v1';
const STORAGE_FANTASY_KEY = 'refrens_fantasy_brand_v1';
const STORAGE_AIRLINE_KEY = 'refrens_airline_brand_v1';

interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'info' | 'warning';
}

interface QuotationContextValue {
  viewMode: AppViewMode;
  setViewMode: (mode: AppViewMode) => void;
  step: GeneratorStep;
  setStep: (step: GeneratorStep) => void;
  doc: QuotationDocument;
  setDoc: React.Dispatch<React.SetStateAction<QuotationDocument>>;
  updateDoc: (patch: Partial<QuotationDocument>) => void;
  savedList: SavedQuotationRecord[];
  saveCurrentQuotation: (status?: QuoteStatus) => SavedQuotationRecord;
  updateSavedStatus: (id: string, status: QuoteStatus) => void;
  loadSavedQuotation: (record: SavedQuotationRecord) => void;
  deleteSavedQuotation: (id: string) => void;
  convertToInvoice: () => void;
  loadSample: (industry?: IndustryPresetKey) => void;
  loadFormatPreset: (preset: FormatPresetKey) => void;
  resetBlank: () => void;
  addLineItem: () => void;
  addGroupHeader: () => void;
  duplicateLineItem: (id: string) => void;
  removeLineItem: (id: string) => void;
  updateLineItem: (id: string, patch: Partial<LineItem>) => void;
  reorderLineItems: (fromIndex: number, toIndex: number) => void;
  fantasyBrand: FantasyBrandConfig;
  setFantasyBrand: React.Dispatch<React.SetStateAction<FantasyBrandConfig>>;
  airlineBrand: AirlineBrandConfig;
  setAirlineBrand: React.Dispatch<React.SetStateAction<AirlineBrandConfig>>;
  toast: ToastMessage | null;
  showToast: (text: string, tone?: 'success' | 'info' | 'warning') => void;
  scrollToGenerator: () => void;
  authModalMode: 'login' | 'signup' | null;
  setAuthModalMode: (mode: 'login' | 'signup' | null) => void;
  savedDrawerOpen: boolean;
  setSavedDrawerOpen: (open: boolean) => void;
}

const QuotationContext = createContext<QuotationContextValue | null>(null);

function loadInitialDoc(): QuotationDocument {
  try {
    const raw = localStorage.getItem(STORAGE_DOC_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as QuotationDocument;
      if (parsed && parsed.items && parsed.vendor && parsed.client) {
        return parsed;
      }
    }
  } catch {
    // fallback below
  }
  return createSampleQuotation('agencies');
}

function loadInitialSaved(): SavedQuotationRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_SAVED_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as SavedQuotationRecord[];
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {
    // ignore
  }
  const starter = createSampleQuotation('agencies');
  const totals = calculateQuotationTotals(starter);
  return [
    {
      id: 'saved-demo-1',
      status: 'Sent',
      savedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      clientName: starter.client.name || 'Veridian Commerce Pvt Ltd',
      docNumber: starter.quotationNo,
      grandTotal: totals.grandTotal,
      currencyCode: starter.currencyCode,
      document: starter,
    },
  ];
}

function loadInitialFantasy(): FantasyBrandConfig {
  try {
    const raw = localStorage.getItem(STORAGE_FANTASY_KEY);
    if (raw) {
      return { ...DEFAULT_FANTASY_BRAND, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return DEFAULT_FANTASY_BRAND;
}

function loadInitialAirline(): AirlineBrandConfig {
  try {
    const raw = localStorage.getItem(STORAGE_AIRLINE_KEY);
    if (raw) {
      return { ...DEFAULT_AIRLINE_BRAND, ...JSON.parse(raw) };
    }
  } catch {
    // ignore
  }
  return DEFAULT_AIRLINE_BRAND;
}

export function QuotationProvider({ children }: { children: React.ReactNode }) {
  const [viewMode, setViewMode] = useState<AppViewMode>('generator');
  const [step, setStep] = useState<GeneratorStep>(1);
  const [doc, setDoc] = useState<QuotationDocument>(loadInitialDoc);
  const [savedList, setSavedList] = useState<SavedQuotationRecord[]>(loadInitialSaved);
  const [fantasyBrand, setFantasyBrand] = useState<FantasyBrandConfig>(loadInitialFantasy);
  const [airlineBrand, setAirlineBrand] = useState<AirlineBrandConfig>(loadInitialAirline);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup' | null>(null);
  const [savedDrawerOpen, setSavedDrawerOpen] = useState(false);

  const showToast = useCallback((text: string, tone: 'success' | 'info' | 'warning' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((curr) => (curr?.id === id ? null : curr));
    }, 3600);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_DOC_KEY, JSON.stringify(doc));
    } catch {
      // storage quota guard
    }
  }, [doc]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SAVED_KEY, JSON.stringify(savedList));
    } catch {
      // ignore
    }
  }, [savedList]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_FANTASY_KEY, JSON.stringify(fantasyBrand));
    } catch {
      // ignore
    }
  }, [fantasyBrand]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_AIRLINE_KEY, JSON.stringify(airlineBrand));
    } catch {
      // ignore
    }
  }, [airlineBrand]);

  const updateDoc = useCallback((patch: Partial<QuotationDocument>) => {
    setDoc((prev) => ({
      ...prev,
      ...patch,
      updatedAt: new Date().toISOString(),
    }));
  }, []);

  const scrollToGenerator = useCallback(() => {
    setViewMode('generator');
    window.setTimeout(() => {
      const el = document.getElementById('quotation-workspace');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 40);
  }, []);

  const saveCurrentQuotation = useCallback(
    (status: QuoteStatus = 'Draft'): SavedQuotationRecord => {
      const totals = calculateQuotationTotals(doc);
      const record: SavedQuotationRecord = {
        id: `saved-${Date.now()}`,
        status,
        savedAt: new Date().toISOString(),
        clientName: doc.client.name.trim() || 'Unnamed Client',
        docNumber: doc.quotationNo || 'QTN-00001',
        grandTotal: totals.grandTotal,
        currencyCode: doc.currencyCode,
        document: JSON.parse(JSON.stringify(doc)) as QuotationDocument,
      };
      setSavedList((prev) => [record, ...prev.filter((r) => r.docNumber !== record.docNumber || r.id === record.id)]);
      showToast(`Saved ${record.docNumber} to your Quotations list (${status}).`, 'success');
      return record;
    },
    [doc, showToast]
  );

  const updateSavedStatus = useCallback((id: string, status: QuoteStatus) => {
    setSavedList((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)));
  }, []);

  const loadSavedQuotation = useCallback(
    (record: SavedQuotationRecord) => {
      setDoc(JSON.parse(JSON.stringify(record.document)) as QuotationDocument);
      setSavedDrawerOpen(false);
      setViewMode('generator');
      showToast(`Loaded ${record.docNumber}`, 'info');
    },
    [showToast]
  );

  const deleteSavedQuotation = useCallback((id: string) => {
    setSavedList((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const convertToInvoice = useCallback(() => {
    setDoc((prev) => {
      const nextNo = prev.quotationNo.startsWith('QTN')
        ? prev.quotationNo.replace(/^QTN/, 'INV')
        : prev.quotationNo.startsWith('PI')
        ? prev.quotationNo.replace(/^PI/, 'INV')
        : `INV-${prev.quotationNo}`;
      return {
        ...prev,
        documentKind: 'invoice',
        title: 'Tax Invoice',
        quotationNoLabel: 'Invoice No*',
        quotationNo: nextNo,
        dateLabel: 'Invoice Date*',
        validTillLabel: 'Due Date',
        vendor: { ...prev.vendor, sectionLabel: 'Billed By' },
        client: { ...prev.client, sectionLabel: 'Billed To' },
        updatedAt: new Date().toISOString(),
      };
    });
    showToast('Converted to Tax Invoice! Invoice number, labels, and GST details carried over.', 'success');
  }, [showToast]);

  const loadSample = useCallback(
    (industry: IndustryPresetKey = 'agencies') => {
      setDoc(createSampleQuotation(industry));
      setStep(1);
      scrollToGenerator();
      showToast(`Loaded ${industry} quotation sample.`, 'info');
    },
    [scrollToGenerator, showToast]
  );

  const loadFormatPreset = useCallback(
    (preset: FormatPresetKey) => {
      setDoc((prev) => applyFormatPreset(prev, preset));
      setStep(1);
      scrollToGenerator();
      showToast('Template format loaded into generator.', 'info');
    },
    [scrollToGenerator, showToast]
  );

  const resetBlank = useCallback(() => {
    setDoc(createBlankQuotation());
    showToast('Sheet cleared to a fresh quotation.', 'info');
  }, [showToast]);

  const addLineItem = useCallback(() => {
    setDoc((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: '',
          description: '',
          showDescription: false,
          hsnCode: '',
          unit: 'Nos',
          quantity: 1,
          rate: 0,
          taxRate: prev.taxConfig.type === 'none' ? 0 : prev.taxConfig.defaultRate,
          discountValue: 0,
          discountType: 'percent',
          customValues: {},
        },
      ],
    }));
  }, []);

  const addGroupHeader = useCallback(() => {
    setDoc((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: `grp-${Date.now()}`,
          isGroupHeader: true,
          name: 'New Section / Phase',
          hsnCode: '',
          unit: '',
          quantity: 0,
          rate: 0,
          taxRate: 0,
          discountValue: 0,
          discountType: 'percent',
          customValues: {},
        },
      ],
    }));
  }, []);

  const duplicateLineItem = useCallback((id: string) => {
    setDoc((prev) => {
      const idx = prev.items.findIndex((i) => i.id === id);
      if (idx === -1) return prev;
      const copy: LineItem = {
        ...JSON.parse(JSON.stringify(prev.items[idx])),
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      };
      const next = [...prev.items];
      next.splice(idx + 1, 0, copy);
      return { ...prev, items: next };
    });
  }, []);

  const removeLineItem = useCallback((id: string) => {
    setDoc((prev) => {
      if (prev.items.length <= 1) return prev;
      return { ...prev, items: prev.items.filter((i) => i.id !== id) };
    });
  }, []);

  const updateLineItem = useCallback((id: string, patch: Partial<LineItem>) => {
    setDoc((prev) => ({
      ...prev,
      items: prev.items.map((item) => (item.id === id ? { ...item, ...patch } : item)),
    }));
  }, []);

  const reorderLineItems = useCallback((fromIndex: number, toIndex: number) => {
    if (fromIndex === toIndex) return;
    setDoc((prev) => {
      const next = [...prev.items];
      const [moved] = next.splice(fromIndex, 1);
      if (!moved) return prev;
      next.splice(toIndex, 0, moved);
      return { ...prev, items: next };
    });
  }, []);

  return (
    <QuotationContext.Provider
      value={{
        viewMode,
        setViewMode,
        step,
        setStep,
        doc,
        setDoc,
        updateDoc,
        savedList,
        saveCurrentQuotation,
        updateSavedStatus,
        loadSavedQuotation,
        deleteSavedQuotation,
        convertToInvoice,
        loadSample,
        loadFormatPreset,
        resetBlank,
        addLineItem,
        addGroupHeader,
        duplicateLineItem,
        removeLineItem,
        updateLineItem,
        reorderLineItems,
        fantasyBrand,
        setFantasyBrand,
        airlineBrand,
        setAirlineBrand,
        toast,
        showToast,
        scrollToGenerator,
        authModalMode,
        setAuthModalMode,
        savedDrawerOpen,
        setSavedDrawerOpen,
      }}
    >
      {children}
    </QuotationContext.Provider>
  );
}

export function useQuotation() {
  const ctx = useContext(QuotationContext);
  if (!ctx) throw new Error('useQuotation must be used inside QuotationProvider');
  return ctx;
}

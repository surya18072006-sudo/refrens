import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Columns3,
  Copy,
  FilePlus2,
  GripVertical,
  ImagePlus,
  Layers,
  Paperclip,
  PenTool,
  Percent,
  Plus,
  RotateCcw,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { useQuotation } from '../context/QuotationContext';
import { COUNTRIES_WITH_STATES } from '../data/presets';
import { PartyDetails } from '../types/quotation';
import {
  calculateLineItem,
  calculateQuotationTotals,
  CURRENCIES,
  formatMoney,
  numberToCurrencyWords,
} from '../utils/quotationMath';
import { EditColumnsModal, TaxConfigModal } from './ConfigModals';
import { SignaturePadModal } from './SignaturePadModal';

/* Searchable Country Selector */
const CountrySelect: React.FC<{
  value: string;
  onChange: (val: string) => void;
}> = ({ value, onChange }) => {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const allCountries = useMemo(() => Object.keys(COUNTRIES_WITH_STATES), []);
  const filtered = useMemo(
    () => allCountries.filter((c) => c.toLowerCase().includes(query.toLowerCase())),
    [allCountries, query]
  );

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-left text-sm text-[#1E293B] hover:border-[#733DD9] focus:border-[#733DD9] focus:outline-none flex items-center justify-between"
      >
        <span className="truncate">{value || 'Select Country'}</span>
        <span className="text-xs text-slate-400">▾</span>
      </button>
      {open && (
        <div className="absolute left-0 top-full z-30 mt-1 w-full rounded-xl border border-slate-200 bg-white p-2 shadow-lg">
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 50+ countries..."
            className="mb-1.5 w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs focus:border-[#733DD9] focus:outline-none"
          />
          <div className="max-h-44 overflow-y-auto space-y-0.5">
            {filtered.map((country) => (
              <button
                key={country}
                type="button"
                onClick={() => {
                  onChange(country);
                  setOpen(false);
                  setQuery('');
                }}
                className={`w-full rounded-md px-2.5 py-1.5 text-left text-xs transition-colors ${
                  country === value
                    ? 'bg-[#F3EEFF] font-semibold text-[#733DD9]'
                    : 'text-slate-700 hover:bg-slate-50'
                }`}
              >
                {country}
              </button>
            ))}
            {filtered.length === 0 && (
              <p className="px-2 py-2 text-xs text-slate-400">No matching country</p>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

/* Inline Editable Label */
const EditableLabel: React.FC<{
  value: string;
  onChange: (val: string) => void;
  className?: string;
}> = ({ value, onChange, className = '' }) => {
  const [editing, setEditing] = useState(false);

  if (editing) {
    return (
      <input
        type="text"
        autoFocus
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setEditing(false)}
        onKeyDown={(e) => {
          if (e.key === 'Enter') setEditing(false);
        }}
        className={`rounded border border-[#733DD9] bg-white px-1.5 py-0.5 focus:outline-none ${className}`}
      />
    );
  }

  return (
    <span
      role="button"
      tabIndex={0}
      title="Click to rename label"
      onClick={() => setEditing(true)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') setEditing(true);
      }}
      className={`cursor-text rounded px-0.5 hover:bg-[#F3EEFF]/70 hover:text-[#733DD9] transition-colors ${className}`}
    >
      {value}
    </span>
  );
};

export const Step1Editor: React.FC = () => {
  const {
    doc,
    updateDoc,
    setStep,
    loadSample,
    resetBlank,
    addLineItem,
    addGroupHeader,
    duplicateLineItem,
    removeLineItem,
    updateLineItem,
    reorderLineItems,
    showToast,
  } = useQuotation();

  const [taxModalOpen, setTaxModalOpen] = useState(false);
  const [colsModalOpen, setColsModalOpen] = useState(false);
  const [sigModalOpen, setSigModalOpen] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [validationError, setValidationError] = useState<string | null>(null);
  const logoInputRef = useRef<HTMLInputElement | null>(null);

  const totals = useMemo(() => calculateQuotationTotals(doc), [doc]);

  const updateParty = (side: 'vendor' | 'client', patch: Partial<PartyDetails>) => {
    updateDoc({ [side]: { ...doc[side], ...patch } });
  };

  const handleLogoFile = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateDoc({ logoDataUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleThumbnailUpload = (itemId: string, file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateLineItem(itemId, { thumbnail: reader.result });
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAttachmentUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;
    const chips = files.map((f) => ({
      id: `att-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      name: f.name,
      sizeLabel: `${Math.max(1, Math.round(f.size / 1024))} KB`,
    }));
    updateDoc({
      footer: {
        ...doc.footer,
        showAttachments: true,
        attachments: [...doc.footer.attachments, ...chips],
      },
    });
  };

  const handleSaveAndContinue = () => {
    if (!doc.quotationNo.trim()) {
      setValidationError('Please enter a Quotation Number before continuing.');
      showToast('Quotation Number is required.', 'warning');
      return;
    }
    if (!doc.vendor.name.trim()) {
      setValidationError('Please enter your Business Name in Quotation By.');
      showToast('Business Name is required.', 'warning');
      return;
    }
    if (!doc.client.name.trim()) {
      setValidationError('Please enter Client / Company Name in Quotation For.');
      showToast('Client Name is required.', 'warning');
      return;
    }
    setValidationError(null);
    setStep(2);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPartyCard = (side: 'vendor' | 'client') => {
    const party = doc[side];
    const states = COUNTRIES_WITH_STATES[party.country] || [];
    const isVendor = side === 'vendor';

    return (
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] p-5">
        <div className="mb-4 flex items-center gap-2">
          <Building2 className="h-4 w-4 text-[#733DD9]" />
          <EditableLabel
            value={party.sectionLabel}
            onChange={(val) => updateParty(side, { sectionLabel: val })}
            className="text-sm font-bold text-[#1E293B]"
          />
          <span className="text-xs text-[#94A3B8]">
            {isVendor ? '(Your Business Details)' : '(Client Details)'}
          </span>
        </div>

        <div className="space-y-2.5">
          <CountrySelect
            value={party.country}
            onChange={(country) =>
              updateParty(side, {
                country,
                state: COUNTRIES_WITH_STATES[country]?.[0] || '',
              })
            }
          />

          <input
            type="text"
            value={party.name}
            onChange={(e) => updateParty(side, { name: e.target.value })}
            placeholder={isVendor ? 'Your Business Name*' : 'Client / Company Name*'}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
          />

          <input
            type="text"
            value={party.taxId}
            onChange={(e) => updateParty(side, { taxId: e.target.value })}
            placeholder={isVendor ? 'GSTIN / Tax ID / VAT ID (Optional)' : 'Client GSTIN / Tax ID (Optional)'}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
          />

          <input
            type="text"
            value={party.street}
            onChange={(e) => updateParty(side, { street: e.target.value })}
            placeholder="Street Address"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
          />

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={party.city}
              onChange={(e) => updateParty(side, { city: e.target.value })}
              placeholder="City"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
            />
            {states.length > 0 ? (
              <select
                value={party.state}
                onChange={(e) => updateParty(side, { state: e.target.value })}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
              >
                <option value="">Select State</option>
                {states.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={party.state}
                onChange={(e) => updateParty(side, { state: e.target.value })}
                placeholder="State / Province"
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
              />
            )}
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <input
              type="text"
              value={party.postalCode}
              onChange={(e) => updateParty(side, { postalCode: e.target.value })}
              placeholder="Postal / ZIP Code"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
            />
            <input
              type="tel"
              value={party.phone}
              onChange={(e) => updateParty(side, { phone: e.target.value })}
              placeholder="Phone"
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
            />
          </div>

          <input
            type="email"
            value={party.email}
            onChange={(e) => updateParty(side, { email: e.target.value })}
            placeholder="Email Address"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
          />

          {/* Custom Fields */}
          {party.customFields.map((cf) => (
            <div key={cf.id} className="flex items-center gap-2">
              <input
                type="text"
                value={cf.label}
                onChange={(e) =>
                  updateParty(side, {
                    customFields: party.customFields.map((x) =>
                      x.id === cf.id ? { ...x, label: e.target.value } : x
                    ),
                  })
                }
                placeholder="Field Name (e.g. PAN)"
                className="w-2/5 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-[#733DD9] focus:outline-none"
              />
              <input
                type="text"
                value={cf.value}
                onChange={(e) =>
                  updateParty(side, {
                    customFields: party.customFields.map((x) =>
                      x.id === cf.id ? { ...x, value: e.target.value } : x
                    ),
                  })
                }
                placeholder="Value"
                className="flex-1 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs focus:border-[#733DD9] focus:outline-none"
              />
              <button
                type="button"
                onClick={() =>
                  updateParty(side, {
                    customFields: party.customFields.filter((x) => x.id !== cf.id),
                  })
                }
                className="p-1 text-slate-400 hover:text-rose-600"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={() =>
                updateParty(side, {
                  customFields: [
                    ...party.customFields,
                    { id: `cf-${Date.now()}`, label: '', value: '' },
                  ],
                })
              }
              className="flex items-center gap-1 text-xs font-semibold text-[#733DD9] hover:text-[#5E2EC0]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Custom Fields</span>
            </button>

            {!isVendor && (
              <label className="flex items-center gap-1.5 text-xs font-semibold text-[#475569] cursor-pointer">
                <input
                  type="checkbox"
                  checked={doc.shipping.enabled}
                  onChange={(e) =>
                    updateDoc({ shipping: { ...doc.shipping, enabled: e.target.checked } })
                  }
                  className="h-3.5 w-3.5 accent-[#733DD9]"
                />
                <span>+ Add Shipping Details</span>
              </label>
            )}
          </div>

          {!isVendor && doc.shipping.enabled && (
            <div className="mt-3 rounded-lg border border-dashed border-slate-300 bg-white p-3 space-y-2">
              <p className="text-xs font-bold text-slate-600">Ship To Address</p>
              <input
                type="text"
                value={doc.shipping.name}
                onChange={(e) =>
                  updateDoc({ shipping: { ...doc.shipping, name: e.target.value } })
                }
                placeholder="Recipient / Warehouse Name"
                className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs"
              />
              <input
                type="text"
                value={doc.shipping.street}
                onChange={(e) =>
                  updateDoc({ shipping: { ...doc.shipping, street: e.target.value } })
                }
                placeholder="Shipping Street Address"
                className="w-full rounded border border-slate-200 px-2.5 py-1.5 text-xs"
              />
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  value={doc.shipping.city}
                  onChange={(e) =>
                    updateDoc({ shipping: { ...doc.shipping, city: e.target.value } })
                  }
                  placeholder="City"
                  className="rounded border border-slate-200 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={doc.shipping.state}
                  onChange={(e) =>
                    updateDoc({ shipping: { ...doc.shipping, state: e.target.value } })
                  }
                  placeholder="State"
                  className="rounded border border-slate-200 px-2.5 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={doc.shipping.postalCode}
                  onChange={(e) =>
                    updateDoc({ shipping: { ...doc.shipping, postalCode: e.target.value } })
                  }
                  placeholder="ZIP/Postal"
                  className="rounded border border-slate-200 px-2.5 py-1.5 text-xs"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="mx-auto max-w-[920px] px-2 sm:px-0">
      {/* Main White A4 Paper Sheet */}
      <div
        className="rounded-2xl border border-[#E2E8F0] bg-white p-5 sm:p-8"
        style={{ boxShadow: '0 4px 24px rgba(15, 23, 42, 0.06)' }}
      >
        {/* 1. DOCUMENT HEADER */}
        <div className="flex flex-col items-center text-center mb-8">
          <EditableLabel
            value={doc.title}
            onChange={(val) => updateDoc({ title: val })}
            className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]"
          />
          {doc.showSubtitle ? (
            <div className="mt-2 flex items-center gap-2">
              <input
                type="text"
                value={doc.subtitle}
                onChange={(e) => updateDoc({ subtitle: e.target.value })}
                placeholder="Enter document subtitle (e.g. Project Proposal & Cost Estimate)"
                className="w-72 sm:w-96 rounded-lg border border-slate-200 px-3 py-1 text-center text-sm text-[#475569] focus:border-[#733DD9] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => updateDoc({ showSubtitle: false, subtitle: '' })}
                className="text-slate-400 hover:text-rose-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => updateDoc({ showSubtitle: true })}
              className="mt-1.5 text-xs font-semibold text-[#733DD9] hover:text-[#5E2EC0]"
            >
              + Add Subtitle
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start mb-8">
          {/* Top-Left Metadata Block */}
          <div className="md:col-span-7 space-y-3">
            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-5 text-sm font-medium text-[#475569]">
                <EditableLabel
                  value={doc.quotationNoLabel}
                  onChange={(val) => updateDoc({ quotationNoLabel: val })}
                />
              </div>
              <div className="col-span-7">
                <input
                  type="text"
                  value={doc.quotationNo}
                  onChange={(e) => updateDoc({ quotationNo: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold tabular-nums text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-5 text-sm font-medium text-[#475569]">
                <EditableLabel
                  value={doc.dateLabel}
                  onChange={(val) => updateDoc({ dateLabel: val })}
                />
              </div>
              <div className="col-span-7">
                <input
                  type="date"
                  value={doc.quotationDate}
                  onChange={(e) => updateDoc({ quotationDate: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm tabular-nums text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-12 items-center gap-2">
              <div className="col-span-5 text-sm font-medium text-[#475569]">
                <EditableLabel
                  value={doc.validTillLabel}
                  onChange={(val) => updateDoc({ validTillLabel: val })}
                />
              </div>
              <div className="col-span-7">
                <input
                  type="date"
                  value={doc.validTillDate}
                  onChange={(e) => updateDoc({ validTillDate: e.target.value })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm tabular-nums text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            </div>

            {doc.metaCustomFields.map((mf) => (
              <div key={mf.id} className="grid grid-cols-12 items-center gap-2">
                <div className="col-span-5">
                  <input
                    type="text"
                    value={mf.label}
                    onChange={(e) =>
                      updateDoc({
                        metaCustomFields: doc.metaCustomFields.map((x) =>
                          x.id === mf.id ? { ...x, label: e.target.value } : x
                        ),
                      })
                    }
                    placeholder="Field Name (e.g. PO #)"
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-[#475569] focus:border-[#733DD9] focus:outline-none"
                  />
                </div>
                <div className="col-span-6">
                  <input
                    type="text"
                    value={mf.value}
                    onChange={(e) =>
                      updateDoc({
                        metaCustomFields: doc.metaCustomFields.map((x) =>
                          x.id === mf.id ? { ...x, value: e.target.value } : x
                        ),
                      })
                    }
                    placeholder="Value"
                    className="w-full rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
                  />
                </div>
                <button
                  type="button"
                  onClick={() =>
                    updateDoc({
                      metaCustomFields: doc.metaCustomFields.filter((x) => x.id !== mf.id),
                    })
                  }
                  className="col-span-1 flex justify-center text-slate-400 hover:text-rose-600"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}

            <button
              type="button"
              onClick={() =>
                updateDoc({
                  metaCustomFields: [
                    ...doc.metaCustomFields,
                    { id: `mf-${Date.now()}`, label: 'Reference #', value: '' },
                  ],
                })
              }
              className="flex items-center gap-1.5 text-xs font-semibold text-[#733DD9] hover:text-[#5E2EC0]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add More Fields</span>
            </button>
          </div>

          {/* Top-Right Logo Upload Box */}
          <div className="md:col-span-5 flex flex-col items-end">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                handleLogoFile(e.dataTransfer.files?.[0]);
              }}
              onClick={() => !doc.logoDataUrl && logoInputRef.current?.click()}
              className={`w-full max-w-[260px] rounded-xl border-[1.5px] border-dashed p-4 text-center transition-colors ${
                doc.logoDataUrl
                  ? 'border-slate-200 bg-slate-50/50'
                  : 'cursor-pointer border-[#CBD5E1] bg-slate-50/60 hover:border-[#733DD9] hover:bg-[#F3EEFF]/40'
              }`}
            >
              {doc.logoDataUrl ? (
                <div className="space-y-2.5">
                  <img
                    src={doc.logoDataUrl}
                    alt="Business Logo"
                    style={{ width: `${doc.logoWidth}px` }}
                    className="mx-auto max-h-24 object-contain"
                  />
                  <div className="flex items-center justify-center gap-2">
                    <input
                      type="range"
                      min={70}
                      max={210}
                      value={doc.logoWidth}
                      onChange={(e) => updateDoc({ logoWidth: Number(e.target.value) })}
                      className="w-24 accent-[#733DD9]"
                      title="Resize logo"
                    />
                    <button
                      type="button"
                      onClick={() => logoInputRef.current?.click()}
                      className="text-xs font-medium text-[#733DD9] hover:underline"
                    >
                      Replace
                    </button>
                    <button
                      type="button"
                      onClick={() => updateDoc({ logoDataUrl: '' })}
                      className="text-xs font-medium text-rose-600 hover:underline"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-3">
                  <Upload className="mx-auto h-6 w-6 text-[#733DD9]" />
                  <p className="mt-2 text-sm font-semibold text-[#1E293B]">Add Business Logo</p>
                  <p className="mt-0.5 text-xs text-[#94A3B8]">Drag & drop or click (PNG, JPG, SVG)</p>
                </div>
              )}
              <input
                ref={logoInputRef}
                type="file"
                accept="image/*"
                onChange={(e) => handleLogoFile(e.target.files?.[0])}
                className="hidden"
              />
            </div>
          </div>
        </div>

        {/* 2. TWO-COLUMN PARTY DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">
          {renderPartyCard('vendor')}
          {renderPartyCard('client')}
        </div>

        {/* 3. CURRENCY, TAX & COLUMN CONTROLS BAR */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/80 px-4 py-3">
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-[#475569]">Currency:</span>
              <select
                value={doc.currencyCode}
                onChange={(e) => updateDoc({ currencyCode: e.target.value })}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code} ({c.symbol.trim()}) — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={() => setTaxModalOpen(true)}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
            >
              <Percent className="h-3.5 w-3.5 text-[#733DD9]" />
              <span>
                Configure Tax (
                {doc.taxConfig.type === 'none'
                  ? 'None'
                  : doc.taxConfig.type === 'gst_india'
                  ? 'GST India'
                  : doc.taxConfig.type === 'vat'
                  ? 'VAT'
                  : doc.taxConfig.customTaxName}
                )
              </span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setColsModalOpen(true)}
            className="flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
          >
            <Columns3 className="h-3.5 w-3.5 text-[#733DD9]" />
            <span>Edit Columns</span>
          </button>
        </div>

        {/* 4. DYNAMIC LINE ITEMS TABLE */}
        <div className="overflow-x-auto rounded-xl border border-slate-200 mb-6">
          <table className="w-full min-w-[680px] border-collapse text-left">
            <thead>
              <tr className="bg-[#733DD9] text-white text-xs font-semibold">
                <th className="w-8 px-2 py-3 text-center"></th>
                <th className="px-3 py-3">{doc.columns.itemLabel}</th>
                {doc.columns.showHsn && <th className="w-24 px-2 py-3">{doc.columns.hsnLabel}</th>}
                {doc.columns.showUnit && <th className="w-20 px-2 py-3">{doc.columns.unitLabel}</th>}
                <th className="w-20 px-2 py-3 text-right">{doc.columns.qtyLabel}</th>
                <th className="w-28 px-2 py-3 text-right">{doc.columns.rateLabel}</th>
                {doc.columns.showDiscount && (
                  <th className="w-28 px-2 py-3 text-right">{doc.columns.discountLabel}</th>
                )}
                {doc.columns.showTax && (
                  <th className="w-20 px-2 py-3 text-right">{doc.columns.taxLabel}</th>
                )}
                {doc.columns.customColumns
                  .filter((cc) => cc.visible)
                  .map((cc) => (
                    <th key={cc.id} className="w-28 px-2 py-3">
                      {cc.label}
                    </th>
                  ))}
                {doc.columns.showAmount && (
                  <th className="w-32 px-3 py-3 text-right">{doc.columns.amountLabel}</th>
                )}
                <th className="w-16 px-2 py-3 text-center"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {doc.items.map((item, idx) => {
                const calc = calculateLineItem(
                  item,
                  doc.taxConfig,
                  doc.columns.showDiscount,
                  doc.columns.showTax
                );
                const visibleCustomCols = doc.columns.customColumns.filter((c) => c.visible);
                const totalColSpan =
                  4 +
                  (doc.columns.showHsn ? 1 : 0) +
                  (doc.columns.showUnit ? 1 : 0) +
                  (doc.columns.showDiscount ? 1 : 0) +
                  (doc.columns.showTax ? 1 : 0) +
                  (doc.columns.showAmount ? 1 : 0) +
                  visibleCustomCols.length;

                if (item.isGroupHeader) {
                  return (
                    <tr
                      key={item.id}
                      draggable
                      onDragStart={() => setDragIndex(idx)}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragIndex !== null) reorderLineItems(dragIndex, idx);
                        setDragIndex(null);
                      }}
                      className="bg-[#F3EEFF]/70"
                    >
                      <td className="px-2 py-2.5 text-center cursor-grab text-slate-400">
                        <GripVertical className="mx-auto h-4 w-4" />
                      </td>
                      <td colSpan={totalColSpan - 2} className="px-3 py-2">
                        <input
                          type="text"
                          value={item.name}
                          onChange={(e) => updateLineItem(item.id, { name: e.target.value })}
                          placeholder="Section / Room / Phase Title"
                          className="w-full bg-transparent font-bold text-[#733DD9] focus:outline-none"
                        />
                      </td>
                      <td className="px-2 py-2 text-center">
                        <button
                          type="button"
                          onClick={() => removeLineItem(item.id)}
                          className="rounded p-1 text-slate-400 hover:text-rose-600"
                          title="Delete section"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  );
                }

                return (
                  <tr
                    key={item.id}
                    draggable
                    onDragStart={() => setDragIndex(idx)}
                    onDragOver={(e) => e.preventDefault()}
                    onDrop={() => {
                      if (dragIndex !== null) reorderLineItems(dragIndex, idx);
                      setDragIndex(null);
                    }}
                    className="align-top hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-2 py-3 text-center cursor-grab text-slate-400 hover:text-[#733DD9]">
                      <GripVertical className="mx-auto h-4 w-4" />
                    </td>

                    {/* Item Name + Description + Thumbnail */}
                    <td className="px-3 py-2.5">
                      <div className="flex items-start gap-2.5">
                        {item.thumbnail && (
                          <div className="relative shrink-0">
                            <img
                              src={item.thumbnail}
                              alt={item.name || 'Item thumbnail'}
                              className="h-11 w-11 rounded-md border border-slate-200 object-cover"
                            />
                            <button
                              type="button"
                              onClick={() => updateLineItem(item.id, { thumbnail: '' })}
                              className="absolute -right-1.5 -top-1.5 rounded-full bg-white p-0.5 shadow border border-slate-200 text-slate-500 hover:text-rose-600"
                            >
                              <X className="h-2.5 w-2.5" />
                            </button>
                          </div>
                        )}
                        <div className="flex-1 space-y-1.5">
                          <input
                            type="text"
                            value={item.name}
                            onChange={(e) => updateLineItem(item.id, { name: e.target.value })}
                            placeholder="Item / Service Name"
                            className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-sm font-medium text-[#1E293B] placeholder:text-[#94A3B8] focus:border-[#733DD9] focus:outline-none"
                          />
                          {item.showDescription && (
                            <textarea
                              rows={2}
                              value={item.description || ''}
                              onChange={(e) =>
                                updateLineItem(item.id, { description: e.target.value })
                              }
                              placeholder="Detailed item scope or specifications..."
                              className="w-full rounded-md border border-slate-200 px-2.5 py-1.5 text-xs text-[#475569] focus:border-[#733DD9] focus:outline-none"
                            />
                          )}
                          <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold text-[#733DD9]">
                            <button
                              type="button"
                              onClick={() =>
                                updateLineItem(item.id, { showDescription: !item.showDescription })
                              }
                              className="hover:underline"
                            >
                              {item.showDescription ? '− Hide Description' : '+ Add Description'}
                            </button>
                            <label className="cursor-pointer hover:underline flex items-center gap-1">
                              <ImagePlus className="h-3 w-3" />
                              <span>{item.thumbnail ? 'Change Thumbnail' : '+ Add Thumbnail'}</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleThumbnailUpload(item.id, e.target.files?.[0])}
                                className="hidden"
                              />
                            </label>
                          </div>
                        </div>
                      </div>
                    </td>

                    {doc.columns.showHsn && (
                      <td className="px-2 py-2.5">
                        <input
                          type="text"
                          value={item.hsnCode}
                          onChange={(e) => updateLineItem(item.id, { hsnCode: e.target.value })}
                          placeholder="998314"
                          className="w-full rounded-md border border-slate-200 px-2 py-1.5 text-xs tabular-nums focus:border-[#733DD9] focus:outline-none"
                        />
                      </td>
                    )}

                    {doc.columns.showUnit && (
                      <td className="px-2 py-2.5">
                        <input
                          type="text"
                          value={item.unit}
                          onChange={(e) => updateLineItem(item.id, { unit: e.target.value })}
                          placeholder="Nos"
                          className="w-full rounded-md border border-slate-200 px-2 py-1.5 text-xs focus:border-[#733DD9] focus:outline-none"
                        />
                      </td>
                    )}

                    <td className="px-2 py-2.5">
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.quantity}
                        onChange={(e) =>
                          updateLineItem(item.id, { quantity: Number(e.target.value) || 0 })
                        }
                        className="w-full rounded-md border border-slate-200 px-2 py-1.5 text-right text-sm tabular-nums focus:border-[#733DD9] focus:outline-none"
                      />
                    </td>

                    <td className="px-2 py-2.5">
                      <input
                        type="number"
                        min={0}
                        step="any"
                        value={item.rate}
                        onChange={(e) =>
                          updateLineItem(item.id, { rate: Number(e.target.value) || 0 })
                        }
                        className="w-full rounded-md border border-slate-200 px-2 py-1.5 text-right text-sm tabular-nums focus:border-[#733DD9] focus:outline-none"
                      />
                    </td>

                    {doc.columns.showDiscount && (
                      <td className="px-2 py-2.5">
                        <div className="flex items-center rounded-md border border-slate-200 overflow-hidden">
                          <input
                            type="number"
                            min={0}
                            step="any"
                            value={item.discountValue}
                            onChange={(e) =>
                              updateLineItem(item.id, {
                                discountValue: Number(e.target.value) || 0,
                              })
                            }
                            className="w-16 px-1.5 py-1.5 text-right text-xs tabular-nums focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              updateLineItem(item.id, {
                                discountType: item.discountType === 'percent' ? 'flat' : 'percent',
                              })
                            }
                            className="bg-slate-100 px-1.5 py-1.5 text-[11px] font-bold text-slate-600 hover:bg-slate-200"
                            title="Toggle % or Flat"
                          >
                            {item.discountType === 'percent' ? '%' : doc.currencyCode}
                          </button>
                        </div>
                      </td>
                    )}

                    {doc.columns.showTax && (
                      <td className="px-2 py-2.5">
                        <input
                          type="number"
                          min={0}
                          max={100}
                          step="any"
                          value={item.taxRate}
                          onChange={(e) =>
                            updateLineItem(item.id, { taxRate: Number(e.target.value) || 0 })
                          }
                          className="w-full rounded-md border border-slate-200 px-2 py-1.5 text-right text-xs tabular-nums focus:border-[#733DD9] focus:outline-none"
                        />
                      </td>
                    )}

                    {visibleCustomCols.map((cc) => (
                      <td key={cc.id} className="px-2 py-2.5">
                        <input
                          type={cc.type}
                          value={item.customValues?.[cc.id] || ''}
                          onChange={(e) =>
                            updateLineItem(item.id, {
                              customValues: { ...item.customValues, [cc.id]: e.target.value },
                            })
                          }
                          className="w-full rounded-md border border-slate-200 px-2 py-1.5 text-xs focus:border-[#733DD9] focus:outline-none"
                        />
                      </td>
                    ))}

                    {doc.columns.showAmount && (
                      <td className="px-3 py-3 text-right font-semibold tabular-nums text-[#1E293B]">
                        {formatMoney(calc.lineTotal, doc.currencyCode)}
                      </td>
                    )}

                    <td className="px-2 py-2.5">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          type="button"
                          onClick={() => duplicateLineItem(item.id)}
                          className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-[#733DD9]"
                          title="Duplicate line"
                        >
                          <Copy className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => removeLineItem(item.id)}
                          disabled={doc.items.length <= 1}
                          className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 disabled:opacity-30"
                          title="Delete line"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Table Add Actions */}
        <div className="mb-8 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={addLineItem}
            className="flex items-center gap-2 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#733DD9] hover:border-[#733DD9] hover:bg-[#F3EEFF]/50 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Add New Line</span>
          </button>
          <button
            type="button"
            onClick={addGroupHeader}
            className="flex items-center gap-2 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-4 py-2 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
          >
            <Layers className="h-4 w-4" />
            <span>Add New Group / Section Header</span>
          </button>
        </div>

        {/* 5. TOTALS, DISCOUNTS & SUMMARY BLOCK */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 border-t border-slate-200 pt-6 mb-8">
          {/* Left Options */}
          <div className="md:col-span-6 space-y-3">
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => updateDoc({ showGlobalDiscount: !doc.showGlobalDiscount })}
                className="text-xs font-semibold text-[#733DD9] hover:underline"
              >
                {doc.showGlobalDiscount ? '− Remove Global Discount' : '+ Add Global Discount'}
              </button>
              <button
                type="button"
                onClick={() => {
                  if (!doc.showAdditionalCharges && doc.additionalCharges.length === 0) {
                    updateDoc({
                      showAdditionalCharges: true,
                      additionalCharges: [
                        { id: `chg-${Date.now()}`, label: 'Shipping & Handling', amount: 0 },
                      ],
                    });
                  } else {
                    updateDoc({ showAdditionalCharges: !doc.showAdditionalCharges });
                  }
                }}
                className="text-xs font-semibold text-[#733DD9] hover:underline"
              >
                {doc.showAdditionalCharges ? '− Hide Additional Charges' : '+ Add Additional Charges'}
              </button>
            </div>

            {doc.showGlobalDiscount && (
              <div className="flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 p-2.5">
                <span className="text-xs font-medium text-slate-600">Discount:</span>
                <input
                  type="number"
                  min={0}
                  value={doc.globalDiscountValue}
                  onChange={(e) =>
                    updateDoc({ globalDiscountValue: Number(e.target.value) || 0 })
                  }
                  className="w-24 rounded border border-slate-200 bg-white px-2 py-1 text-xs tabular-nums"
                />
                <button
                  type="button"
                  onClick={() =>
                    updateDoc({
                      globalDiscountType:
                        doc.globalDiscountType === 'percent' ? 'flat' : 'percent',
                    })
                  }
                  className="rounded border border-slate-200 bg-white px-2 py-1 text-xs font-semibold text-[#733DD9]"
                >
                  {doc.globalDiscountType === 'percent' ? '%' : doc.currencyCode}
                </button>
              </div>
            )}

            {doc.showAdditionalCharges && (
              <div className="space-y-2 rounded-lg border border-slate-200 bg-slate-50 p-3">
                {doc.additionalCharges.map((chg) => (
                  <div key={chg.id} className="flex items-center gap-2">
                    <input
                      type="text"
                      value={chg.label}
                      onChange={(e) =>
                        updateDoc({
                          additionalCharges: doc.additionalCharges.map((c) =>
                            c.id === chg.id ? { ...c, label: e.target.value } : c
                          ),
                        })
                      }
                      placeholder="Charge label"
                      className="flex-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-xs"
                    />
                    <input
                      type="number"
                      min={0}
                      value={chg.amount}
                      onChange={(e) =>
                        updateDoc({
                          additionalCharges: doc.additionalCharges.map((c) =>
                            c.id === chg.id ? { ...c, amount: Number(e.target.value) || 0 } : c
                          ),
                        })
                      }
                      className="w-24 rounded border border-slate-200 bg-white px-2.5 py-1 text-right text-xs tabular-nums"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateDoc({
                          additionalCharges: doc.additionalCharges.filter((c) => c.id !== chg.id),
                        })
                      }
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateDoc({
                      additionalCharges: [
                        ...doc.additionalCharges,
                        { id: `chg-${Date.now()}`, label: 'Packaging Fee', amount: 0 },
                      ],
                    })
                  }
                  className="text-xs font-semibold text-[#733DD9] hover:underline"
                >
                  + Add Another Charge
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-xs text-[#475569]">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={doc.showTotalInWords}
                  onChange={(e) => updateDoc({ showTotalInWords: e.target.checked })}
                  className="accent-[#733DD9]"
                />
                <span>Show Total in Words</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={doc.roundOffTotal}
                  onChange={(e) => updateDoc({ roundOffTotal: e.target.checked })}
                  className="accent-[#733DD9]"
                />
                <span>Round off total</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={doc.summariseTotalQty}
                  onChange={(e) => updateDoc({ summariseTotalQty: e.target.checked })}
                  className="accent-[#733DD9]"
                />
                <span>Summarise Total Quantity</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={doc.hideGrandTotal}
                  onChange={(e) => updateDoc({ hideGrandTotal: e.target.checked })}
                  className="accent-[#733DD9]"
                />
                <span>Hide Grand Total</span>
              </label>
            </div>
          </div>

          {/* Right Calculation Breakdown */}
          <div className="md:col-span-6">
            <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-4 space-y-2 text-sm">
              <div className="flex justify-between text-[#475569]">
                <span>Subtotal (Taxable)</span>
                <span className="font-semibold tabular-nums text-[#1E293B]">
                  {formatMoney(totals.subtotalTaxable, doc.currencyCode)}
                </span>
              </div>

              {totals.totalRowDiscounts > 0 && (
                <div className="flex justify-between text-xs text-emerald-700">
                  <span>Item Discounts Saved</span>
                  <span className="tabular-nums">
                    −{formatMoney(totals.totalRowDiscounts, doc.currencyCode)}
                  </span>
                </div>
              )}

              {totals.globalDiscountAmount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Global Discount</span>
                  <span className="font-semibold tabular-nums">
                    −{formatMoney(totals.globalDiscountAmount, doc.currencyCode)}
                  </span>
                </div>
              )}

              {totals.taxBreakdown.map((tax) => (
                <div key={tax.label} className="flex justify-between text-[#475569]">
                  <span>{tax.label}</span>
                  <span className="font-medium tabular-nums text-[#1E293B]">
                    {formatMoney(tax.amount, doc.currencyCode)}
                  </span>
                </div>
              ))}

              {totals.additionalChargesTotal > 0 && (
                <div className="flex justify-between text-[#475569]">
                  <span>Additional Charges</span>
                  <span className="font-medium tabular-nums text-[#1E293B]">
                    {formatMoney(totals.additionalChargesTotal, doc.currencyCode)}
                  </span>
                </div>
              )}

              {doc.roundOffTotal && totals.roundOffDelta !== 0 && (
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Round Off</span>
                  <span className="tabular-nums">
                    {totals.roundOffDelta > 0 ? '+' : ''}
                    {formatMoney(totals.roundOffDelta, doc.currencyCode)}
                  </span>
                </div>
              )}

              {doc.summariseTotalQty && (
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Total Quantity</span>
                  <span className="font-semibold tabular-nums">{totals.totalQuantity}</span>
                </div>
              )}

              {!doc.hideGrandTotal && (
                <div className="flex justify-between items-baseline border-t border-slate-200 pt-3 mt-2">
                  <span className="text-base font-bold text-[#1E293B]">Grand Total</span>
                  <span className="text-xl font-extrabold tabular-nums text-[#733DD9]">
                    {formatMoney(totals.grandTotal, doc.currencyCode)}
                  </span>
                </div>
              )}

              {doc.showTotalInWords && !doc.hideGrandTotal && (
                <p className="pt-1 text-right text-xs italic text-[#475569]">
                  {numberToCurrencyWords(totals.grandTotal, doc.currencyCode)}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* 6. OPTIONAL FOOTER MODULES */}
        <div className="space-y-4 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap gap-2">
            {!doc.footer.showTerms && (
              <button
                type="button"
                onClick={() => updateDoc({ footer: { ...doc.footer, showTerms: true } })}
                className="flex items-center gap-1.5 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Terms & Conditions</span>
              </button>
            )}
            {!doc.footer.showNotes && (
              <button
                type="button"
                onClick={() => updateDoc({ footer: { ...doc.footer, showNotes: true } })}
                className="flex items-center gap-1.5 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Notes</span>
              </button>
            )}
            {!doc.footer.showAttachments && (
              <button
                type="button"
                onClick={() => updateDoc({ footer: { ...doc.footer, showAttachments: true } })}
                className="flex items-center gap-1.5 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9]"
              >
                <Paperclip className="h-3.5 w-3.5" />
                <span>Add Attachments</span>
              </button>
            )}
            {!doc.footer.showSignature && (
              <button
                type="button"
                onClick={() => {
                  updateDoc({ footer: { ...doc.footer, showSignature: true } });
                  setSigModalOpen(true);
                }}
                className="flex items-center gap-1.5 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9]"
              >
                <PenTool className="h-3.5 w-3.5" />
                <span>Add Signature</span>
              </button>
            )}
            {!doc.footer.showContact && (
              <button
                type="button"
                onClick={() => updateDoc({ footer: { ...doc.footer, showContact: true } })}
                className="flex items-center gap-1.5 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Add Contact Details</span>
              </button>
            )}
            {!doc.footer.showAdditionalInfo && (
              <button
                type="button"
                onClick={() => updateDoc({ footer: { ...doc.footer, showAdditionalInfo: true } })}
                className="flex items-center gap-1.5 rounded-lg border-[1.5px] border-dashed border-[#CBD5E1] px-3 py-1.5 text-xs font-semibold text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9]"
              >
                <FilePlus2 className="h-3.5 w-3.5" />
                <span>Add Additional Info</span>
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {doc.footer.showTerms && (
              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Terms & Conditions
                  </span>
                  <button
                    type="button"
                    onClick={() => updateDoc({ footer: { ...doc.footer, showTerms: false } })}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                {doc.footer.terms.map((term, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="text-xs text-slate-400 tabular-nums">{i + 1}.</span>
                    <input
                      type="text"
                      value={term}
                      onChange={(e) => {
                        const next = [...doc.footer.terms];
                        next[i] = e.target.value;
                        updateDoc({ footer: { ...doc.footer, terms: next } });
                      }}
                      className="flex-1 rounded border border-slate-200 px-2.5 py-1 text-xs"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        updateDoc({
                          footer: {
                            ...doc.footer,
                            terms: doc.footer.terms.filter((_, idx) => idx !== i),
                          },
                        })
                      }
                      className="text-slate-400 hover:text-rose-600"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    updateDoc({
                      footer: { ...doc.footer, terms: [...doc.footer.terms, ''] },
                    })
                  }
                  className="text-xs font-semibold text-[#733DD9] hover:underline"
                >
                  + Add Term Line
                </button>
              </div>
            )}

            {doc.footer.showNotes && (
              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Notes
                  </span>
                  <button
                    type="button"
                    onClick={() => updateDoc({ footer: { ...doc.footer, showNotes: false } })}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={3}
                  value={doc.footer.notes}
                  onChange={(e) =>
                    updateDoc({ footer: { ...doc.footer, notes: e.target.value } })
                  }
                  placeholder="Write a personal note to your client..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            )}

            {doc.footer.showSignature && (
              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Authorized Signature
                  </span>
                  <button
                    type="button"
                    onClick={() => updateDoc({ footer: { ...doc.footer, showSignature: false } })}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-40 items-center justify-center rounded-lg border border-dashed border-slate-300 bg-slate-50 p-2">
                    {doc.footer.signatureDataUrl ? (
                      <img
                        src={doc.footer.signatureDataUrl}
                        alt="Signature"
                        className="max-h-16 object-contain"
                      />
                    ) : (
                      <span className="text-xs text-slate-400">No signature yet</span>
                    )}
                  </div>
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-[#1E293B]">
                      {doc.footer.signatoryName}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSigModalOpen(true)}
                      className="rounded-md bg-[#F3EEFF] px-3 py-1.5 text-xs font-semibold text-[#733DD9] hover:bg-[#733DD9] hover:text-white transition-colors"
                    >
                      Draw / Upload Signature
                    </button>
                  </div>
                </div>
              </div>
            )}

            {doc.footer.showAttachments && (
              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Attachments
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDoc({ footer: { ...doc.footer, showAttachments: false } })
                    }
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <label className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-slate-300 py-2.5 text-xs font-semibold text-[#733DD9] hover:border-[#733DD9]">
                  <Paperclip className="h-3.5 w-3.5" />
                  <span>Attach PDF / Spec Sheets</span>
                  <input type="file" multiple onChange={handleAttachmentUpload} className="hidden" />
                </label>
                <div className="flex flex-wrap gap-2">
                  {doc.footer.attachments.map((att) => (
                    <span
                      key={att.id}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700"
                    >
                      <span className="truncate max-w-[160px]">{att.name}</span>
                      <span className="text-slate-400">({att.sizeLabel})</span>
                      <button
                        type="button"
                        onClick={() =>
                          updateDoc({
                            footer: {
                              ...doc.footer,
                              attachments: doc.footer.attachments.filter((x) => x.id !== att.id),
                            },
                          })
                        }
                        className="text-slate-400 hover:text-rose-600"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}

            {doc.footer.showContact && (
              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Contact Details
                  </span>
                  <button
                    type="button"
                    onClick={() => updateDoc({ footer: { ...doc.footer, showContact: false } })}
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <input
                  type="text"
                  value={doc.footer.contactDetails}
                  onChange={(e) =>
                    updateDoc({ footer: { ...doc.footer, contactDetails: e.target.value } })
                  }
                  placeholder="For any queries, email accounts@company.com or call +91 ..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            )}

            {doc.footer.showAdditionalInfo && (
              <div className="rounded-xl border border-slate-200 p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wide text-[#475569]">
                    Additional Info / Bank Details
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      updateDoc({ footer: { ...doc.footer, showAdditionalInfo: false } })
                    }
                    className="text-slate-400 hover:text-rose-600"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={doc.footer.additionalInfo}
                  onChange={(e) =>
                    updateDoc({ footer: { ...doc.footer, additionalInfo: e.target.value } })
                  }
                  placeholder="Bank Name, Account #, IFSC / SWIFT, UPI ID..."
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-xs focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            )}
          </div>
        </div>

        {validationError && (
          <div className="mt-5 rounded-lg border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
            {validationError}
          </div>
        )}

        {/* 7. BOTTOM ACTION BAR */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={resetBlank}
              className="flex items-center gap-1.5 rounded-lg border border-slate-200 px-3.5 py-2 text-xs font-semibold text-[#475569] hover:border-slate-300 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset / Clear</span>
            </button>
            <button
              type="button"
              onClick={() => loadSample('agencies')}
              className="flex items-center gap-1.5 rounded-lg border border-[#733DD9]/30 bg-[#F3EEFF] px-3.5 py-2 text-xs font-semibold text-[#733DD9] hover:bg-[#733DD9] hover:text-white transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Load Sample Quotation</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleSaveAndContinue}
            className="w-full sm:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#E21C79] px-7 py-3 text-sm font-bold text-white shadow-sm hover:bg-[#C81469] transition-colors"
          >
            <span>Create Quotation</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Modals */}
      <TaxConfigModal open={taxModalOpen} onClose={() => setTaxModalOpen(false)} />
      <EditColumnsModal open={colsModalOpen} onClose={() => setColsModalOpen(false)} />
      <SignaturePadModal
        open={sigModalOpen}
        initialSignature={doc.footer.signatureDataUrl}
        initialSignatory={doc.footer.signatoryName}
        onClose={() => setSigModalOpen(false)}
        onSave={(dataUrl, signatoryName) =>
          updateDoc({
            footer: {
              ...doc.footer,
              showSignature: true,
              signatureDataUrl: dataUrl,
              signatoryName,
            },
          })
        }
      />
    </div>
  );
};

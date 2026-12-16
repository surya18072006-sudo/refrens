import React, { useState } from 'react';
import {
  CalendarClock,
  CheckCircle2,
  Copy,
  Mail,
  Plus,
  Send,
  Trash2,
  X,
} from 'lucide-react';
import { useQuotation } from '../context/QuotationContext';
import { QuoteStatus } from '../types/quotation';
import { formatMoney, round2 } from '../utils/quotationMath';

/* 1. TAX CONFIGURATION MODAL */
export const TaxConfigModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { doc, updateDoc } = useQuotation();
  if (!open) return null;

  const { taxConfig } = doc;
  const setTax = (patch: Partial<typeof taxConfig>) => {
    updateDoc({ taxConfig: { ...taxConfig, ...patch } });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-[#1E293B]">Configure Tax Settings</h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">Tax System</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'none', label: 'No Tax' },
                { id: 'gst_india', label: 'GST (India)' },
                { id: 'vat', label: 'VAT' },
                { id: 'custom', label: 'Custom Tax' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    const nextType = opt.id as typeof taxConfig.type;
                    setTax({
                      type: nextType,
                      defaultRate: nextType === 'none' ? 0 : nextType === 'vat' ? 15 : 18,
                    });
                    updateDoc({
                      columns: {
                        ...doc.columns,
                        showTax: nextType !== 'none',
                        taxLabel: nextType === 'vat' ? 'VAT %' : nextType === 'gst_india' ? 'GST %' : 'Tax %',
                      },
                    });
                  }}
                  className={`rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
                    taxConfig.type === opt.id
                      ? 'border-[#733DD9] bg-[#F3EEFF] text-[#733DD9]'
                      : 'border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {taxConfig.type === 'gst_india' && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-2">GST Type (CGST/SGST vs IGST)</label>
              <div className="space-y-1.5">
                {[
                  { id: 'auto', label: 'Auto-detect from Vendor & Client State' },
                  { id: 'cgst_sgst', label: 'Force Intra-State (CGST + SGST)' },
                  { id: 'igst', label: 'Force Inter-State (IGST)' },
                ].map((opt) => (
                  <label
                    key={opt.id}
                    className="flex items-center gap-2.5 rounded-lg border border-slate-200 px-3 py-2 text-sm cursor-pointer hover:bg-slate-50"
                  >
                    <input
                      type="radio"
                      name="gstSplit"
                      checked={taxConfig.gstSplit === opt.id}
                      onChange={() => setTax({ gstSplit: opt.id as typeof taxConfig.gstSplit })}
                      className="accent-[#733DD9]"
                    />
                    <span className="text-slate-700">{opt.label}</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          {taxConfig.type === 'custom' && (
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Custom Tax Label</label>
              <input
                type="text"
                value={taxConfig.customTaxName}
                onChange={(e) => setTax({ customTaxName: e.target.value })}
                placeholder="e.g. Sales Tax"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
              />
            </div>
          )}

          {taxConfig.type !== 'none' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-2">Tax Calculation Mode</label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'exclusive', label: 'Tax Exclusive (+)' },
                    { id: 'inclusive', label: 'Tax Inclusive (Included)' },
                  ].map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setTax({ mode: m.id as typeof taxConfig.mode })}
                      className={`rounded-lg border px-3 py-2 text-xs font-medium ${
                        taxConfig.mode === m.id
                          ? 'border-[#733DD9] bg-[#F3EEFF] text-[#733DD9]'
                          : 'border-slate-200 text-slate-700'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">
                  Default Tax % for New Items
                </label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={taxConfig.defaultRate}
                  onChange={(e) => setTax({ defaultRate: Number(e.target.value) || 0 })}
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm tabular-nums focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            </>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#733DD9] px-5 py-2 text-sm font-semibold text-white hover:bg-[#5E2EC0]"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};

/* 2. EDIT COLUMNS MODAL */
export const EditColumnsModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { doc, updateDoc } = useQuotation();
  const [newColName, setNewColName] = useState('');
  const [newColType, setNewColType] = useState<'text' | 'number'>('text');

  if (!open) return null;

  const { columns } = doc;
  const setCols = (patch: Partial<typeof columns>) => {
    updateDoc({ columns: { ...columns, ...patch } });
  };

  const addCustomCol = () => {
    if (!newColName.trim()) return;
    setCols({
      customColumns: [
        ...columns.customColumns,
        { id: `col-${Date.now()}`, label: newColName.trim(), type: newColType, visible: true },
      ],
    });
    setNewColName('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-[#1E293B]">Edit & Rename Table Columns</h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-2.5">
          {[
            { labelKey: 'itemLabel' as const, toggleKey: null, name: 'Item Column' },
            { labelKey: 'hsnLabel' as const, toggleKey: 'showHsn' as const, name: 'HSN/SAC' },
            { labelKey: 'unitLabel' as const, toggleKey: 'showUnit' as const, name: 'Unit' },
            { labelKey: 'qtyLabel' as const, toggleKey: null, name: 'Quantity' },
            { labelKey: 'rateLabel' as const, toggleKey: null, name: 'Rate' },
            { labelKey: 'discountLabel' as const, toggleKey: 'showDiscount' as const, name: 'Discount' },
            { labelKey: 'taxLabel' as const, toggleKey: 'showTax' as const, name: 'Tax %' },
            { labelKey: 'amountLabel' as const, toggleKey: 'showAmount' as const, name: 'Amount' },
          ].map((row) => (
            <div key={row.labelKey} className="flex items-center gap-3 rounded-lg border border-slate-200 px-3 py-2">
              {row.toggleKey ? (
                <input
                  type="checkbox"
                  checked={Boolean(columns[row.toggleKey])}
                  onChange={(e) => setCols({ [row.toggleKey!]: e.target.checked })}
                  className="h-4 w-4 accent-[#733DD9]"
                />
              ) : (
                <input type="checkbox" checked disabled className="h-4 w-4 accent-[#733DD9] opacity-50" />
              )}
              <span className="w-28 text-xs font-medium text-slate-500">{row.name}</span>
              <input
                type="text"
                value={columns[row.labelKey]}
                onChange={(e) => setCols({ [row.labelKey]: e.target.value })}
                className="flex-1 rounded border border-slate-200 px-2.5 py-1 text-sm text-[#1E293B] focus:border-[#733DD9] focus:outline-none"
              />
            </div>
          ))}

          {columns.customColumns.map((cc) => (
            <div key={cc.id} className="flex items-center gap-3 rounded-lg border border-[#733DD9]/30 bg-[#F3EEFF]/30 px-3 py-2">
              <input
                type="checkbox"
                checked={cc.visible}
                onChange={(e) =>
                  setCols({
                    customColumns: columns.customColumns.map((x) =>
                      x.id === cc.id ? { ...x, visible: e.target.checked } : x
                    ),
                  })
                }
                className="h-4 w-4 accent-[#733DD9]"
              />
              <span className="w-28 text-xs font-medium text-[#733DD9]">{cc.type === 'number' ? 'Custom #' : 'Custom Text'}</span>
              <input
                type="text"
                value={cc.label}
                onChange={(e) =>
                  setCols({
                    customColumns: columns.customColumns.map((x) =>
                      x.id === cc.id ? { ...x, label: e.target.value } : x
                    ),
                  })
                }
                className="flex-1 rounded border border-slate-200 bg-white px-2.5 py-1 text-sm"
              />
              <button
                type="button"
                onClick={() =>
                  setCols({ customColumns: columns.customColumns.filter((x) => x.id !== cc.id) })
                }
                className="text-slate-400 hover:text-rose-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-xl border border-dashed border-slate-300 p-3">
          <p className="text-xs font-semibold text-slate-600 mb-2">+ Add Custom Column</p>
          <div className="flex gap-2">
            <input
              type="text"
              value={newColName}
              onChange={(e) => setNewColName(e.target.value)}
              placeholder="Column Header (e.g. Service Code)"
              className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm focus:border-[#733DD9] focus:outline-none"
            />
            <select
              value={newColType}
              onChange={(e) => setNewColType(e.target.value as 'text' | 'number')}
              className="rounded-lg border border-slate-200 px-2.5 py-1.5 text-sm"
            >
              <option value="text">Text</option>
              <option value="number">Number</option>
            </select>
            <button
              type="button"
              onClick={addCustomCol}
              className="flex items-center gap-1 rounded-lg bg-[#733DD9] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#5E2EC0]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg bg-[#733DD9] px-5 py-2 text-sm font-semibold text-white hover:bg-[#5E2EC0]"
          >
            Save Columns
          </button>
        </div>
      </div>
    </div>
  );
};

/* 3. EMAIL COMPOSER MODAL */
export const EmailComposerModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const { doc, saveCurrentQuotation, showToast } = useQuotation();
  const [recipient, setRecipient] = useState(doc.client.email || '');
  const [subject, setSubject] = useState(
    `${doc.title} ${doc.quotationNo} from ${doc.vendor.name || 'Our Company'}`
  );
  const [message, setMessage] = useState(
    `Hello ${doc.client.name || 'Team'},\n\nPlease find attached ${doc.title} (${doc.quotationNo}) valid until ${doc.validTillDate}.\n\nLet us know if you have any questions.\n\nBest regards,\n${doc.vendor.name || ''}`
  );
  const [attachPdf, setAttachPdf] = useState(true);
  const [scheduleEnabled, setScheduleEnabled] = useState(false);
  const [scheduleAt, setScheduleAt] = useState('');

  if (!open) return null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient.trim()) {
      showToast('Please enter a recipient email address.', 'warning');
      return;
    }
    saveCurrentQuotation('Sent');
    showToast(
      scheduleEnabled && scheduleAt
        ? `Quotation scheduled for ${scheduleAt} to ${recipient}.`
        : `Quotation sent to ${recipient}${attachPdf ? ' with PDF attached' : ''}.`,
      'success'
    );
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <form
        onSubmit={handleSend}
        className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl"
      >
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-[#733DD9]" />
            <h3 className="text-lg font-bold text-[#1E293B]">Send {doc.title} via Email</h3>
          </div>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-3">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Recipient Email*</label>
            <input
              type="email"
              required
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="client@company.com"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Subject</label>
            <input
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Message</label>
            <textarea
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={attachPdf}
                onChange={(e) => setAttachPdf(e.target.checked)}
                className="h-4 w-4 accent-[#733DD9]"
              />
              <span>Attach Watermark-Free PDF</span>
            </label>

            <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={scheduleEnabled}
                onChange={(e) => setScheduleEnabled(e.target.checked)}
                className="h-4 w-4 accent-[#733DD9]"
              />
              <CalendarClock className="h-4 w-4 text-[#733DD9]" />
              <span>Schedule Send Date/Time</span>
            </label>
          </div>

          {scheduleEnabled && (
            <input
              type="datetime-local"
              value={scheduleAt}
              onChange={(e) => setScheduleAt(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
            />
          )}
        </div>

        <div className="mt-6 flex justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-[#E21C79] px-5 py-2 text-sm font-semibold text-white hover:bg-[#C81469]"
          >
            <Send className="h-4 w-4" />
            <span>{scheduleEnabled ? 'Schedule Email' : 'Send Now'}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

/* 4. SAVED QUOTATIONS DRAWER */
export const SavedQuotationsDrawer: React.FC = () => {
  const {
    savedDrawerOpen,
    setSavedDrawerOpen,
    savedList,
    saveCurrentQuotation,
    loadSavedQuotation,
    updateSavedStatus,
    deleteSavedQuotation,
  } = useQuotation();

  if (!savedDrawerOpen) return null;

  const statusStyles: Record<QuoteStatus, string> = {
    Draft: 'bg-slate-100 text-slate-700',
    Sent: 'bg-sky-50 text-sky-700',
    Viewed: 'bg-amber-50 text-amber-700',
    Accepted: 'bg-emerald-50 text-emerald-700',
    Rejected: 'bg-rose-50 text-rose-700',
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h3 className="text-lg font-bold text-[#1E293B]">Saved Quotations</h3>
            <p className="text-xs text-slate-500">Stored locally in your browser with live status tracking</p>
          </div>
          <button
            type="button"
            onClick={() => setSavedDrawerOpen(false)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="border-b border-slate-100 px-6 py-3">
          <button
            type="button"
            onClick={() => saveCurrentQuotation('Draft')}
            className="w-full rounded-lg bg-[#733DD9] py-2.5 text-sm font-semibold text-white hover:bg-[#5E2EC0]"
          >
            + Save Current Document Now
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-3">
          {savedList.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-300 p-8 text-center">
              <p className="text-sm font-medium text-slate-600">No saved quotations yet.</p>
              <p className="mt-1 text-xs text-slate-400">Save your active quote to track statuses here.</p>
            </div>
          ) : (
            savedList.map((rec) => (
              <div key={rec.id} className="rounded-xl border border-slate-200 p-4 hover:border-[#733DD9]/50 transition-colors">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-bold text-[#1E293B]">{rec.docNumber}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{rec.clientName}</p>
                  </div>
                  <select
                    value={rec.status}
                    onChange={(e) => updateSavedStatus(rec.id, e.target.value as QuoteStatus)}
                    className={`rounded-md px-2 py-1 text-xs font-semibold border border-slate-200 ${statusStyles[rec.status]}`}
                  >
                    {(['Draft', 'Sent', 'Viewed', 'Accepted', 'Rejected'] as QuoteStatus[]).map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mt-3 flex items-center justify-between pt-3 border-t border-slate-100">
                  <span className="text-sm font-bold tabular-nums text-[#1E293B]">
                    {formatMoney(rec.grandTotal, rec.currencyCode)}
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => loadSavedQuotation(rec)}
                      className="flex items-center gap-1 rounded-md bg-[#F3EEFF] px-2.5 py-1 text-xs font-semibold text-[#733DD9] hover:bg-[#733DD9] hover:text-white transition-colors"
                    >
                      <Copy className="h-3 w-3" />
                      <span>Load</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteSavedQuotation(rec.id)}
                      className="rounded-md p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600"
                      aria-label="Delete saved quotation"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

/* 5. QUICK GST CALCULATOR MODAL */
export const GstCalculatorModal: React.FC<{ open: boolean; onClose: () => void }> = ({ open, onClose }) => {
  const [amount, setAmount] = useState(10000);
  const [rate, setRate] = useState(18);
  const [inclusive, setInclusive] = useState(false);

  if (!open) return null;

  const base = inclusive ? round2(amount / (1 + rate / 100)) : round2(amount);
  const gst = inclusive ? round2(amount - base) : round2((amount * rate) / 100);
  const total = inclusive ? round2(amount) : round2(base + gst);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-[#1E293B]">Free GST Calculator</h3>
          <button type="button" onClick={onClose} className="rounded-lg p-1 text-slate-400 hover:bg-slate-100">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">Amount (₹)</label>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm tabular-nums focus:border-[#733DD9] focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-2">GST Slab</label>
            <div className="grid grid-cols-5 gap-1.5">
              {[5, 12, 18, 28, 0].map((slab) => (
                <button
                  key={slab}
                  type="button"
                  onClick={() => setRate(slab)}
                  className={`rounded-lg border py-1.5 text-xs font-semibold ${
                    rate === slab ? 'border-[#733DD9] bg-[#F3EEFF] text-[#733DD9]' : 'border-slate-200 text-slate-600'
                  }`}
                >
                  {slab}%
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setInclusive(false)}
              className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${
                !inclusive ? 'border-[#733DD9] bg-[#F3EEFF] text-[#733DD9]' : 'border-slate-200 text-slate-600'
              }`}
            >
              GST Exclusive
            </button>
            <button
              type="button"
              onClick={() => setInclusive(true)}
              className={`flex-1 rounded-lg border py-2 text-xs font-semibold ${
                inclusive ? 'border-[#733DD9] bg-[#F3EEFF] text-[#733DD9]' : 'border-slate-200 text-slate-600'
              }`}
            >
              GST Inclusive
            </button>
          </div>

          <div className="rounded-xl bg-slate-50 p-4 space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-slate-600">Net Taxable Value</span>
              <span className="font-semibold tabular-nums">{formatMoney(base, 'INR')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-600">CGST ({rate / 2}%) + SGST ({rate / 2}%)</span>
              <span className="font-semibold tabular-nums">{formatMoney(gst, 'INR')}</span>
            </div>
            <div className="flex justify-between pt-2 border-t border-slate-200 text-base font-bold text-[#733DD9]">
              <span>Gross Total</span>
              <span className="tabular-nums">{formatMoney(total, 'INR')}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

/* 6. QUICK DEMO AUTH MODAL */
export const AuthModal: React.FC = () => {
  const { authModalMode, setAuthModalMode, showToast } = useQuotation();
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [done, setDone] = useState(false);

  if (!authModalMode) return null;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setDone(true);
    showToast(
      authModalMode === 'login'
        ? `Signed in as ${email}. Your quotations remain synced locally.`
        : `Account workspace created for ${company || email}.`,
      'success'
    );
    window.setTimeout(() => {
      setDone(false);
      setAuthModalMode(null);
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
      <form onSubmit={submit} className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <h3 className="text-lg font-bold text-[#1E293B]">
            {authModalMode === 'login' ? 'Sign in to Refrens' : 'Create Free Business Account'}
          </h3>
          <button
            type="button"
            onClick={() => setAuthModalMode(null)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {done ? (
          <div className="py-10 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
            <p className="mt-3 text-sm font-semibold text-slate-800">Workspace Ready!</p>
          </div>
        ) : (
          <div className="mt-4 space-y-3">
            {authModalMode === 'signup' && (
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1">Business Name</label>
                <input
                  type="text"
                  required
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder="Acme Studio Pvt Ltd"
                  className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
                />
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Work Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Password</label>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm focus:border-[#733DD9] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="mt-2 w-full rounded-lg bg-[#733DD9] py-2.5 text-sm font-semibold text-white hover:bg-[#5E2EC0]"
            >
              {authModalMode === 'login' ? 'Sign In' : 'Create Free Account'}
            </button>
            <p className="text-center text-xs text-slate-500">
              No credit card required · Use the Quotation Generator free anytime without login.
            </p>
          </div>
        )}
      </form>
    </div>
  );
};

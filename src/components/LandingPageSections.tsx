import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  CalendarClock,
  Check,
  ChevronDown,
  FileCheck2,
  Globe2,
  Minus,
  Plane,
  Send,
  Sparkles,
  Star,
} from 'lucide-react';
import { useQuotation } from '../context/QuotationContext';
import { FormatPresetKey, IndustryPresetKey } from '../data/presets';

const TOP_INVESTORS = [
  {
    name: 'Vijay Shekhar Sharma',
    role: 'Founder, Paytm',
    initials: 'VS',
    image: '/assets/investors/vijay-shekhar-sharma.webp',
  },
  {
    name: 'Anupam Mittal',
    role: 'Founder, Shaadi.com',
    initials: 'AM',
    image: '/assets/investors/anupam-mittal.webp',
  },
  {
    name: 'Kunal Shah',
    role: 'Founder, CRED',
    initials: 'KS',
    image: '/assets/investors/kunal-shah.webp',
  },
];

const FounderPhoto: React.FC<{
  src: string;
  alt: string;
  initials: string;
}> = ({ src, alt, initials }) => {
  const [failed, setFailed] = useState(false);
  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F3EEFF] to-slate-100 text-2xl font-bold text-[#733DD9]">
        {initials}
      </div>
    );
  }
  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="h-full w-full object-cover object-top"
    />
  );
};

const COMPARISON_ROWS: { feature: string; free: boolean; suite: boolean }[] = [
  { feature: 'Creating Unlimited Watermark-Free Quotations', free: true, suite: true },
  { feature: 'Auto Tax, GST (CGST/SGST/IGST) & 150+ Currencies', free: true, suite: true },
  { feature: 'Custom Columns, Formulas, Logo & Digital Signature', free: true, suite: true },
  { feature: 'Instant PDF Download, Print & WhatsApp Sharing', free: true, suite: true },
  { feature: 'Real-Time Open, Delivery & View Tracking', free: false, suite: true },
  { feature: 'Direct Gmail Integration & Custom Reply-To Routing', free: false, suite: true },
  { feature: 'Online Client Acceptance & Scope Revision Workflow', free: false, suite: true },
  { feature: 'Multi-Level Pricing & Discount Approval Chains', free: false, suite: true },
  { feature: 'Scheduled Emails & Automated Follow-Up Reminders', free: false, suite: true },
  { feature: '1-Click Convert to Tax Invoice, Proforma & Sales Order', free: false, suite: true },
];

const INDUSTRY_TABS: {
  key: IndustryPresetKey;
  label: string;
  headline: string;
  summary: string;
  bullets: string[];
}[] = [
  {
    key: 'agencies',
    label: 'Freelancers & Agencies',
    headline: 'Scope creative retainers, sprint milestones, and deliverables cleanly.',
    summary:
      'Break down brand identity, UI/UX, and development sprints with itemized descriptions, SAC codes, and clear payment terms.',
    bullets: [
      'Itemized descriptions & deliverable thumbnails',
      'Flexible % or flat client discounts',
      'Instant conversion to Tax Invoice on sign-off',
    ],
  },
  {
    key: 'wholesale',
    label: 'Product & Wholesale',
    headline: 'Quote bulk SKU quantities, freight charges, and HSN codes effortlessly.',
    summary:
      'Handle high-volume B2B orders with unit tracking, batch discounts, insured shipping charges, and automatic inter-state IGST.',
    bullets: [
      'Automatic HSN/SAC summary grid for GST audits',
      'Ship-to warehouse address support',
      'Total quantity summary for dispatch teams',
    ],
  },
  {
    key: 'consultants',
    label: 'Consultants & Coaches',
    headline: 'Present international advisory engagements in USD, GBP, EUR, or AED.',
    summary:
      'Bill global clients in 150+ currencies with clean minimalist layouts, tax-exempt export modes, and custom milestone schedules.',
    bullets: [
      'Zero-tax or VAT-compliant export quotes',
      'International millions/thousands amount-in-words',
      'Digital signature & validity expiry dates',
    ],
  },
  {
    key: 'construction',
    label: 'Construction & Interiors',
    headline: 'Group estimates room-by-room or phase-by-phase with section headers.',
    summary:
      'Organize living room millwork, modular kitchen, and civil material estimates using draggable section headers and square-foot units.',
    bullets: [
      'Phase-wise & room-wise group section headers',
      'Custom Sq.Ft / Lot / Meter unit columns',
      'Round-off totals for clean milestone billing',
    ],
  },
  {
    key: 'sales',
    label: 'Sales Teams',
    headline: 'Close enterprise deals faster with scheduled emails and WhatsApp summaries.',
    summary:
      'Standardize enterprise pricing sheets, track quote statuses from Draft to Accepted, and convert winning proposals in one click.',
    bullets: [
      'Status tracking: Draft, Sent, Viewed, Accepted',
      'Email scheduling for client business hours',
      'One-click transition from Quote to Invoice',
    ],
  },
];

const FORMAT_CARDS: { title: string; desc: string; preset: FormatPresetKey }[] = [
  {
    title: 'GST Quotation Format',
    desc: 'Includes HSN/SAC summary table and automatic CGST/SGST vs IGST split.',
    preset: 'gst_quotation',
  },
  {
    title: 'Interior Design Quotation',
    desc: 'Phase-wise room headers, Sq.Ft units, and executive letterhead styling.',
    preset: 'interior_design',
  },
  {
    title: 'Construction Quote Template',
    desc: 'Structured labor and material estimates with clear payment milestones.',
    preset: 'construction',
  },
  {
    title: 'Proforma Invoice',
    desc: 'Pre-shipment commercial estimate ready for advance payment approvals.',
    preset: 'proforma',
  },
  {
    title: 'Purchase Order',
    desc: 'Formal buyer-to-supplier order sheet with expected delivery dates.',
    preset: 'purchase_order',
  },
  {
    title: 'Delivery Challan',
    desc: 'Goods dispatch note with consignee shipping block and unit totals.',
    preset: 'delivery_challan',
  },
  {
    title: 'Online Invoice Generator',
    desc: 'Switch directly into a Tax Invoice with due dates and GST compliance.',
    preset: 'invoice',
  },
];

const TESTIMONIALS = [
  {
    name: 'Arjun Malhotra',
    role: 'Founder',
    company: 'Craftline Interiors, Bengaluru',
    initials: 'AM',
    quote:
      'We used to spend two hours formatting room-wise Excel sheets before every client pitch. With section headers and instant GST summaries, we send polished PDF quotes in under five minutes.',
  },
  {
    name: 'Priya Subramanian',
    role: 'Managing Partner',
    company: 'Veridian Digital Studio',
    initials: 'PS',
    quote:
      'Converting an approved quotation into a Tax Invoice in one click saves our finance team from re-entering HSN codes and line items every single week.',
  },
  {
    name: 'Daniel Vance',
    role: 'Principal Consultant',
    company: 'Northstar Advisory LLC, Austin',
    initials: 'DV',
    quote:
      'No watermarks, zero forced signups, and clean multi-currency formatting in USD and GBP. Clients compliment the clarity of our engagement proposals.',
  },
];

const FAQS = [
  {
    q: 'Is the Refrens quotation generator completely free with no watermark?',
    a: 'Yes. You can create, customize, and share unlimited quotations completely free with zero watermarks and no mandatory login. Download clean A4 or US Letter PDFs or share via WhatsApp and Email anytime.',
  },
  {
    q: 'What is the difference between an estimate and a quotation on Refrens?',
    a: 'An estimate gives a rough, non-binding cost approximation during early project discovery when scope may still shift. A quotation is a fixed, itemized, and legally binding commercial offer sent once specifications and deliverables are agreed upon.',
  },
  {
    q: 'Can I convert an accepted quotation into an invoice or proforma invoice?',
    a: 'Yes. In Step 2 (Design & Share Studio), click "Convert to Invoice (1-Click)" to carry all line items, HSN/SAC codes, discounts, and GSTIN details directly into a Tax Invoice or Proforma Invoice without re-entering data.',
  },
  {
    q: 'How does real-time quotation tracking and Gmail integration work?',
    a: 'Inside the full Refrens Quotation Suite, you can connect your own Gmail or custom domain, configure Reply-To addresses for your sales team, schedule future email sends, and see real-time alerts when a client delivers or opens your quote.',
  },
  {
    q: 'How do GST (CGST/SGST vs IGST) and multi-currency quotes work?',
    a: 'When your business and client are in the same Indian state, GST automatically splits into CGST and SGST; across states, it applies IGST. For international clients, choose from 150+ countries and currencies with optional VAT or zero-tax export mode.',
  },
];

export const LandingPageSections: React.FC = () => {
  const {
    updateDoc,
    loadSample,
    loadFormatPreset,
    scrollToGenerator,
    convertToInvoice,
    setStep,
    setViewMode,
    setAuthModalMode,
    showToast,
  } = useQuotation();

  const [activeIndustry, setActiveIndustry] = useState<IndustryPresetKey>('agencies');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [clientDemoState, setClientDemoState] = useState<'pending' | 'accepted' | 'changes'>('pending');

  const activeIndObj = INDUSTRY_TABS.find((t) => t.key === activeIndustry) || INDUSTRY_TABS[0];

  return (
    <div className="no-print mt-20 border-t border-slate-200 bg-white">
      {/* 1. SOCIAL PROOF & TRUST STRIP */}
      <section className="border-b border-slate-100 bg-[#FAFBFD] py-12">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 text-center">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12">
            <div>
              <p className="text-lg sm:text-xl font-bold text-[#1E293B]">
                Trusted by <span className="text-[#733DD9]">150,000+ Businesses</span> across 178+ Countries
              </p>
            </div>
            <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-5 py-2.5">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-amber-400" />
                ))}
              </div>
              <span className="text-sm font-bold text-[#1E293B] tabular-nums">4.8 / 5</span>
              <span className="text-xs text-[#475569]">11,700+ Reviews · Capterra · G2 · GetApp · SoftwareSuggest</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-xs font-bold uppercase tracking-widest text-slate-400">
            <span>Agencies & Studios</span>
            <span>·</span>
            <span>Wholesale & Manufacturing</span>
            <span>·</span>
            <span>Architecture & Interiors</span>
            <span>·</span>
            <span>SaaS & Enterprise Sales</span>
            <span>·</span>
            <span>Independent Consultants</span>
          </div>
        </div>
      </section>

      {/* 2. COMPARISON TABLE */}
      <section id="suite-comparison" className="py-16 sm:py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
              Basic Quotation Generator vs. Full Quotation Management
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#475569]">
              Start instantly with zero signup, or scale your sales pipeline with tracking, automated follow-ups, and CRM workflows.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-50">
                  <th className="px-6 py-4 font-bold text-[#1E293B]">Feature</th>
                  <th className="px-6 py-4 text-center font-bold text-[#1E293B]">
                    Free Quotation Generator
                  </th>
                  <th className="px-6 py-4 text-center font-bold text-[#733DD9] bg-[#F3EEFF]/60">
                    Refrens Quotation Suite
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {COMPARISON_ROWS.map((row) => (
                  <tr key={row.feature} className="hover:bg-slate-50/70">
                    <td className="px-6 py-3.5 font-medium text-[#1E293B]">{row.feature}</td>
                    <td className="px-6 py-3.5 text-center">
                      {row.free ? (
                        <Check className="mx-auto h-5 w-5 text-emerald-600" />
                      ) : (
                        <Minus className="mx-auto h-4 w-4 text-slate-300" />
                      )}
                    </td>
                    <td className="px-6 py-3.5 text-center bg-[#F3EEFF]/25">
                      <Check className="mx-auto h-5 w-5 text-[#733DD9]" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. CORE CAPABILITIES SHOWCASE */}
      <section className="border-t border-slate-100 bg-[#F7F8FA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-12">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
              Built to Turn Estimates Into Closed Revenue
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              Every workflow from initial quote drafting to GST compliance and final invoicing works seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Card 1: 1-Click Conversion */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#1E293B]">
                  1-Click Conversion to Invoice & Sales Order
                </h3>
                <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                  Once your client approves, carry over every line item, HSN code, tax rate, and GSTIN directly into a Tax Invoice without retyping a single digit.
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-[#FAFBFD] p-4">
                  <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-bold text-[#1E293B]">
                    Quotation (QTN-00142)
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#733DD9]" />
                  <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
                    Approved
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#733DD9]" />
                  <div className="rounded-lg bg-[#733DD9] px-3 py-2 text-xs font-bold text-white">
                    Tax Invoice (INV-00142)
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  convertToInvoice();
                  setStep(2);
                  scrollToGenerator();
                }}
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#733DD9] hover:text-[#5E2EC0]"
              >
                <span>Try 1-Click Conversion Live</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Card 2: Interactive Client Acceptance Mockup */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7">
              <h3 className="text-xl font-bold text-[#1E293B]">
                Real-Time Tracking & Online Acceptance
              </h3>
              <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                Give clients a crisp review link to approve immediately or request scope adjustments, complete with timestamped activity logs.
              </p>

              <div className="mt-5 rounded-xl border border-slate-200 bg-[#FAFBFD] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
                  <div>
                    <p className="text-xs font-bold text-[#1E293B]">Client Portal Preview · QTN-00142</p>
                    <p className="text-[11px] text-slate-500">
                      Status:{' '}
                      <strong className="text-[#733DD9]">
                        {clientDemoState === 'pending'
                          ? 'Viewed by Client'
                          : clientDemoState === 'accepted'
                          ? 'Accepted Online'
                          : 'Changes Requested'}
                      </strong>
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setClientDemoState('accepted');
                        showToast('Demo client accepted quotation QTN-00142!', 'success');
                      }}
                      className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                    >
                      Accept Quotation
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setClientDemoState('changes');
                        showToast('Demo client requested scope changes.', 'info');
                      }}
                      className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#1E293B] hover:bg-slate-50"
                    >
                      Request Changes
                    </button>
                  </div>
                </div>
                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <p>10:14 AM · Quotation sent to accounts@veridiancommerce.com</p>
                  <p>10:42 AM · Opened by recipient (Bengaluru, IN)</p>
                  {clientDemoState === 'accepted' && (
                    <p className="font-semibold text-emerald-700">
                      10:45 AM · Quotation formally accepted online
                    </p>
                  )}
                  {clientDemoState === 'changes' && (
                    <p className="font-semibold text-amber-700">
                      10:45 AM · Client requested revision on Sprint 2 timeline
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Card 3: Multi-Currency & GST */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 flex items-start gap-4">
              <div className="rounded-xl bg-[#F3EEFF] p-3 text-[#733DD9] shrink-0">
                <Globe2 className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1E293B]">
                  Multi-Currency & GST Compliance
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Quote in INR, USD, GBP, EUR, AED, AUD, SGD, and more. Automatic intra-state CGST/SGST vs inter-state IGST detection, tax-inclusive math, and HSN/SAC summary grids.
                </p>
              </div>
            </div>

            {/* Card 4: Email Scheduling, Gmail Reply-To & WhatsApp */}
            <div className="rounded-2xl border border-slate-200 bg-white p-7 flex items-start gap-4">
              <div className="rounded-xl bg-[#F3EEFF] p-3 text-[#733DD9] shrink-0">
                <CalendarClock className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-[#1E293B]">
                  Gmail Sending, Reply-To Routing &amp; WhatsApp
                </h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">
                  Deliver formatted summaries over WhatsApp in one tap, route client replies straight to your sales inbox, or schedule PDF-attached emails for optimal client business hours.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BUILT FOR EVERY BUSINESS — INTERACTIVE INDUSTRY TABS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
              Built for Every Business
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-[#475569]">
              Select your industry to preview tailored quotation workflows and load a pre-configured sample directly into the generator.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {INDUSTRY_TABS.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveIndustry(tab.key)}
                className={`rounded-xl px-4 py-2.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  activeIndustry === tab.key
                    ? 'bg-[#733DD9] text-white'
                    : 'bg-slate-100 text-[#475569] hover:bg-slate-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="rounded-2xl border border-slate-200 bg-[#FAFBFD] p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <h3 className="text-xl sm:text-2xl font-bold text-[#1E293B]">
                {activeIndObj.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                {activeIndObj.summary}
              </p>
              <ul className="mt-5 grid grid-cols-1 sm:grid-cols-3 gap-3">
                {activeIndObj.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2 text-xs sm:text-sm text-[#1E293B]">
                    <Check className="h-4 w-4 text-[#733DD9] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={() => loadSample(activeIndObj.key)}
                className="w-full lg:w-auto flex items-center justify-center gap-2 rounded-xl bg-[#E21C79] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#C81469] transition-colors"
              >
                <Sparkles className="h-4 w-4" />
                <span>Load {activeIndObj.label} Sample</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 5. HOW TO MAKE A QUOTATION IN 6 EASY STEPS */}
      <section className="border-t border-slate-100 bg-[#F7F8FA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
              How to Make a Quotation in 6 Easy Steps
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                num: '01',
                title: 'Add Business & Logo',
                desc: 'Enter your company name, GSTIN/Tax ID, address, and drag-and-drop your logo.',
              },
              {
                num: '02',
                title: 'Add Client Details',
                desc: 'Fill in client billing details, country, state (for GST split), and optional shipping address.',
              },
              {
                num: '03',
                title: 'Set Quotation No & Valid Till Date',
                desc: 'Keep the sequential QTN number or customize labels and add reference fields.',
              },
              {
                num: '04',
                title: 'Add Itemized Products & Taxes',
                desc: 'Add services, quantities, HSN/SAC codes, discounts, and group section headers.',
              },
              {
                num: '05',
                title: 'Add Terms & Signature',
                desc: 'Include payment milestones, client notes, attachments, and a drawn or uploaded signature.',
              },
              {
                num: '06',
                title: 'Customize Template & Share',
                desc: 'Pick from 5 templates, download a watermark-free PDF, or send via Email or WhatsApp.',
              },
            ].map((s) => (
              <div key={s.num} className="rounded-2xl border border-slate-200 bg-white p-6">
                <span className="text-xs font-extrabold tracking-widest text-[#733DD9]">
                  STEP {s.num}
                </span>
                <h3 className="mt-2 text-base font-bold text-[#1E293B]">{s.title}</h3>
                <p className="mt-1.5 text-sm text-[#475569] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. MORE FREE TOOLS & QUOTATION FORMATS */}
      <section className="py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
                More Free Tools & Quotation Formats
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Click any format below to configure the generator immediately for that document type.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setViewMode('fantasy');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#B58E43]/60 bg-[#FAF7F2] px-4 py-2.5 text-xs font-bold text-[#524E38] hover:bg-[#524E38] hover:text-white transition-colors shrink-0"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#B58E43]" />
                <span>Fantasy Editorial UI →</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setViewMode('airline');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-xl border border-[#2563EB]/40 bg-blue-50 px-4 py-2.5 text-xs font-bold text-[#2563EB] hover:bg-[#2563EB] hover:text-white transition-colors shrink-0"
              >
                <Plane className="h-3.5 w-3.5" />
                <span>Airline Booking UI →</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {FORMAT_CARDS.map((card) => (
              <button
                key={card.title}
                type="button"
                onClick={() => loadFormatPreset(card.preset)}
                className="group rounded-2xl border border-slate-200 bg-white p-5 text-left hover:border-[#733DD9] hover:shadow-sm transition-all"
              >
                <div className="flex items-center justify-between">
                  <FileCheck2 className="h-5 w-5 text-[#733DD9]" />
                  <ArrowRight className="h-4 w-4 text-slate-300 group-hover:text-[#733DD9] transition-colors" />
                </div>
                <h3 className="mt-3 text-sm font-bold text-[#1E293B]">{card.title}</h3>
                <p className="mt-1 text-xs text-[#475569] leading-relaxed">{card.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS & FAQ ACCORDION */}
      <section className="border-t border-slate-100 bg-[#F7F8FA] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-16">
          <div>
            <h2 className="text-center text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B] mb-10">
              Loved by Growing Businesses Worldwide
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="rounded-2xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
                  <p className="text-sm text-[#475569] leading-relaxed">“{t.quote}”</p>
                  <div className="mt-6 flex items-center gap-3 pt-4 border-t border-slate-100">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EEFF] text-xs font-bold text-[#733DD9]">
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#1E293B]">{t.name}</p>
                      <p className="text-xs text-slate-500">
                        {t.role} · {t.company}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mx-auto max-w-4xl rounded-2xl border border-slate-200 bg-white p-6 sm:p-8">
            <div className="text-center max-w-2xl mx-auto mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
                Quotation vs. Estimate: Which Should You Send?
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Refrens recommends matching the document type to how finalized your project scope is. Switch your live sheet between either format in one click.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-slate-200 bg-[#FAFBFD] p-5 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#1E293B]">Project Estimate</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    A rough, non-binding cost and timeline approximation shared during early discovery before all technical specifications are locked in.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateDoc({
                      title: 'Project Estimate',
                      quotationNoLabel: 'Estimate No*',
                      dateLabel: 'Estimate Date*',
                    });
                    setStep(1);
                    scrollToGenerator();
                    showToast('Switched generator sheet to Estimate format.', 'info');
                  }}
                  className="w-fit rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-[#1E293B] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
                >
                  Use Estimate Format →
                </button>
              </div>
              <div className="rounded-xl border border-[#733DD9]/30 bg-[#F3EEFF]/40 p-5 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="text-base font-bold text-[#733DD9]">Formal Quotation</h3>
                  <p className="mt-2 text-sm text-[#475569] leading-relaxed">
                    A fixed, itemized commercial offer with agreed rates, taxes, and validity dates—becoming a binding commitment once accepted by your client.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    updateDoc({
                      title: 'Quotation',
                      quotationNoLabel: 'Quotation No*',
                      dateLabel: 'Quotation Date*',
                    });
                    setStep(1);
                    scrollToGenerator();
                    showToast('Switched generator sheet to Formal Quotation.', 'success');
                  }}
                  className="w-fit rounded-lg bg-[#733DD9] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5E2EC0] transition-colors"
                >
                  Use Formal Quotation →
                </button>
              </div>
            </div>
          </div>

          <div className="mx-auto max-w-3xl">
            <h2 className="text-center text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B] mb-8">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={faq.q} className="rounded-xl border border-slate-200 bg-white">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#1E293B]"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 text-slate-400 transition-transform ${
                          isOpen ? 'rotate-180 text-[#733DD9]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div className="border-t border-slate-100 px-5 py-4 text-sm text-[#475569] leading-relaxed">
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT REFRENS & BACKED BY FOUNDERS */}
      <section id="about-founders" className="border-t border-slate-200 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="mx-auto max-w-3xl text-center space-y-4">
            <p className="text-xs font-semibold tracking-wide text-[#733DD9]">
              About Refrens · Founded 2018
            </p>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B] text-balance">
              Built for freelancers, agencies &amp; growing businesses
            </h2>
            <p className="text-sm sm:text-base text-[#475569] leading-relaxed">
              Founded in 2018 by Naman Sarawagi and Mohit Jain and launched in July 2019 in Bengaluru (with offices in Bengaluru and Surat), Refrens grew from a free quotation and invoicing tool into a connected business platform trusted by 150,000+ businesses in 178+ countries.
            </p>
            <div className="pt-1 flex flex-wrap items-center justify-center gap-4 text-xs text-[#64748B]">
              <span>150,000+ Businesses</span>
              <span aria-hidden="true">·</span>
              <span>178+ Countries</span>
              <span aria-hidden="true">·</span>
              <span>4.8 / 5 Rating</span>
            </div>
            <div className="pt-2 flex justify-center">
              <button
                type="button"
                onClick={() => {
                  setStep(1);
                  scrollToGenerator();
                }}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E21C79] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#C81469] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Create Quotation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Top Investors & Startup Founders (from refrens.com/free-online-quotation-generator) */}
          <div className="mt-14 pt-12 border-t border-slate-200">
            <div className="text-center max-w-2xl mx-auto mb-10">
              <p className="text-xs font-semibold tracking-wide text-[#733DD9]">
                Backed by Industry Pioneers
              </p>
              <h3 className="mt-1.5 text-2xl sm:text-3xl font-bold tracking-tight text-[#1E293B]">
                Top investors trust our vision
              </h3>
              <p className="mt-2 text-sm text-[#475569]">
                People who understand money, match-making, and all things Internet.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {TOP_INVESTORS.map((investor) => (
                <article
                  key={investor.name}
                  className="overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#FAFBFD] text-center flex flex-col"
                >
                  <div className="aspect-square w-full overflow-hidden bg-slate-100">
                    <FounderPhoto
                      src={investor.image}
                      alt={`${investor.name}, ${investor.role}`}
                      initials={investor.initials}
                    />
                  </div>
                  <div className="p-4">
                    <h4 className="text-base font-bold text-[#1E293B]">{investor.name}</h4>
                    <p className="mt-0.5 text-xs font-medium text-[#64748B]">{investor.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. FINAL CTA BANNER & MULTI-COLUMN FOOTER */}
      <section className="bg-gradient-to-r from-[#2E1065] via-[#4C1D95] to-[#733DD9] py-14 text-white">
        <div className="mx-auto max-w-4xl px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Ready to close deals faster? Create your first professional quotation in 60 seconds.
          </h2>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <button
              type="button"
              onClick={() => {
                setStep(1);
                scrollToGenerator();
              }}
              className="flex items-center gap-2 rounded-xl bg-[#E21C79] px-6 py-3 text-sm font-bold text-white hover:bg-[#C81469] transition-colors"
            >
              <ArrowUp className="h-4 w-4" />
              <span>Create Free Quotation</span>
            </button>
            <button
              type="button"
              onClick={() => setAuthModalMode('signup')}
              className="flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <Send className="h-4 w-4" />
              <span>Create Free Account</span>
            </button>
          </div>
        </div>
      </section>

      <footer className="bg-[#F7F8FA] border-t border-[#E2E8F0] text-[#475569] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-2 md:grid-cols-5 gap-8 text-xs">
          <div>
            <p className="font-bold text-[#1E293B] uppercase tracking-wider mb-3">Products</p>
            <ul className="space-y-2">
              {['Accounting Software', 'Invoicing Software', 'Quotation Software', 'Sales CRM', 'Expense Management'].map((i) => (
                <li key={i}>
                  <button type="button" onClick={scrollToGenerator} className="hover:text-[#733DD9] transition-colors">
                    {i}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-bold text-[#1E293B] uppercase tracking-wider mb-3">Free Tools</p>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={scrollToGenerator} className="hover:text-[#733DD9] transition-colors">
                  Online Quotation Generator
                </button>
              </li>
              <li>
                <button type="button" onClick={() => loadFormatPreset('invoice')} className="hover:text-[#733DD9] transition-colors">
                  Online Invoice Generator
                </button>
              </li>
              <li>
                <button type="button" onClick={() => loadFormatPreset('proforma')} className="hover:text-[#733DD9] transition-colors">
                  Proforma Invoice Maker
                </button>
              </li>
              <li>
                <button type="button" onClick={() => loadFormatPreset('purchase_order')} className="hover:text-[#733DD9] transition-colors">
                  Purchase Order Generator
                </button>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-bold text-[#1E293B] uppercase tracking-wider mb-3">Templates</p>
            <ul className="space-y-2">
              <li>
                <button type="button" onClick={() => loadFormatPreset('gst_quotation')} className="hover:text-[#733DD9] transition-colors">
                  GST Quotation Format
                </button>
              </li>
              <li>
                <button type="button" onClick={() => loadFormatPreset('interior_design')} className="hover:text-[#733DD9] transition-colors">
                  Interior Design Quote
                </button>
              </li>
              <li>
                <button type="button" onClick={() => loadFormatPreset('construction')} className="hover:text-[#733DD9] transition-colors">
                  Construction Quote
                </button>
              </li>
              <li>
                <button type="button" onClick={() => loadFormatPreset('delivery_challan')} className="hover:text-[#733DD9] transition-colors">
                  Delivery Challan Format
                </button>
              </li>
            </ul>
          </div>
          <div>
            <p className="font-bold text-[#1E293B] uppercase tracking-wider mb-3">Company</p>
            <ul className="space-y-2">
              <li>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('about-founders')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-[#733DD9] transition-colors"
                >
                  Founders &amp; Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('features-showcase')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="hover:text-[#733DD9] transition-colors"
                >
                  Interactive Features
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setViewMode('fantasy')} className="hover:text-[#733DD9] transition-colors">
                  Fantasy Editorial Showcase
                </button>
              </li>
              <li>
                <button type="button" onClick={() => setAuthModalMode('login')} className="hover:text-[#733DD9] transition-colors">
                  Customer Portal
                </button>
              </li>
            </ul>
            <p className="mt-4 text-[11px] leading-relaxed text-[#64748B]">
              178+ countries supported: India (GST), US, UK, UAE (VAT), Singapore, Australia &amp; EU.
            </p>
          </div>
          <div className="col-span-2 md:col-span-1">
            <p className="font-bold text-[#1E293B] uppercase tracking-wider mb-3">Contact &amp; Social</p>
            <div className="space-y-2 leading-relaxed">
              <p>
                <a href="mailto:care@refrens.com" className="font-semibold text-[#1E293B] hover:text-[#733DD9] transition-colors">
                  care@refrens.com
                </a>
              </p>
              <p className="tabular-nums">
                <a href="tel:+919104043036" className="hover:text-[#733DD9] transition-colors">
                  +91-9104043036
                </a>
                <span aria-hidden="true"> · </span>
                <a href="tel:+919739432668" className="hover:text-[#733DD9] transition-colors">
                  +91-9739432668
                </a>
              </p>
              <p className="text-[11px] text-[#64748B]">
                Bengaluru HQ: 301/302, Saket Callipolis, Sarjapur Road, Bengaluru 560035
              </p>
              <p className="text-[11px] text-[#64748B]">
                Surat Office: 2108, The Junomoneta Tower, Pal Gam, Surat 394510
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-2.5" aria-label="Official Refrens Social Media">
              <a
                href="https://www.linkedin.com/company/refrens/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Refrens on LinkedIn"
                title="LinkedIn"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                </svg>
              </a>
              <a
                href="https://x.com/refrensApp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Refrens on X (Twitter)"
                title="X (Twitter)"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/refrens_app/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Refrens on Instagram"
                title="Instagram"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6m9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8 1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5 5 5 0 0 1-5 5 5 5 0 0 1-5-5 5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3 3 3 0 0 0 3 3 3 3 0 0 0 3-3 3 3 0 0 0-3-3z" />
                </svg>
              </a>
              <a
                href="https://www.facebook.com/refrensApp"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Refrens on Facebook"
                title="Facebook"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M12 2.04c-5.5 0-10 4.49-10 10.02 0 5 3.66 9.15 8.44 9.9v-7H7.9v-2.9h2.54V9.85c0-2.51 1.49-3.89 3.78-3.89 1.09 0 2.23.19 2.23.19v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.45 2.9h-2.33v7a10 10 0 0 0 8.44-9.9c0-5.53-4.5-10.02-10-10.02z" />
                </svg>
              </a>
              <a
                href="https://www.youtube.com/@refrens"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Refrens on YouTube"
                title="YouTube"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#475569] hover:border-[#733DD9] hover:text-[#733DD9] transition-colors"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-10 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div className="flex flex-wrap items-center gap-3">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-16_at_2.13.13_PM_c0a431ea.jpeg"
              alt="Refrens"
              referrerPolicy="no-referrer"
              className="h-7 w-auto rounded-md object-contain"
            />
            <p>
              Copyright © {new Date().getFullYear()} Refrens Internet Pvt. Ltd. All rights reserved.
            </p>
          </div>
          <p className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
            <span>Zero watermarks · Powered by</span>
            <a
              href="https://shriprocraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#733DD9] underline decoration-[#733DD9]/40 underline-offset-4 hover:text-[#E21C79] transition-colors"
            >
              Shriprocraft
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
};

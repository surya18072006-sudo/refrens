import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Copy,
  Play,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { useQuotation } from '../context/QuotationContext';
import { DEFAULT_FANTASY_BRAND } from '../data/presets';

const HERO_ART = '/src/assets/images/fantasy_hero_citadel_1797409377121.jpg';
const REGION_FOREST = '/src/assets/images/region_sunlit_forest_1797409373865.jpg';
const REGION_CITADEL = '/src/assets/images/region_snowy_citadel_1797409374914.jpg';
const REGION_FORTRESS = '/src/assets/images/region_sunset_fortress_1797409376569.jpg';

const CrownMark: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 32 24" fill="none" className={className} aria-hidden="true">
    <path
      d="M3 19L5.5 7.5L12 13L16 4L20 13L26.5 7.5L29 19H3Z"
      stroke="#B58E43"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <path d="M5 22H27" stroke="#B58E43" strokeWidth="1.5" strokeLinecap="round" />
    <circle cx="16" cy="2.5" r="1.2" fill="#B58E43" />
    <circle cx="5.2" cy="6" r="1" fill="#B58E43" />
    <circle cx="26.8" cy="6" r="1" fill="#B58E43" />
  </svg>
);

const ArchDomainIcon: React.FC<{ variant: number }> = ({ variant }) => (
  <svg viewBox="0 0 48 56" fill="none" className="w-10 h-12 mx-auto" aria-hidden="true">
    <path
      d="M8 52V24C8 14.0589 15.1634 6 24 6C32.8366 6 40 14.0589 40 24V52"
      stroke="#B58E43"
      strokeWidth="1.25"
    />
    <path
      d="M14 52V25C14 18.3726 18.4772 13 24 13C29.5228 13 34 18.3726 34 25V52"
      stroke="#B58E43"
      strokeWidth="0.9"
      strokeOpacity="0.65"
    />
    {variant === 0 && (
      <path d="M24 18V38M19 25H29" stroke="#524E38" strokeWidth="1.2" strokeLinecap="round" />
    )}
    {variant === 1 && (
      <>
        <circle cx="24" cy="27" r="5" stroke="#524E38" strokeWidth="1.2" />
        <path d="M24 17V20M24 34V37" stroke="#524E38" strokeWidth="1.1" strokeLinecap="round" />
      </>
    )}
    {variant === 2 && (
      <path
        d="M24 38C24 38 18 31 18 25C18 21.5 20.5 19 24 19C27.5 19 30 21.5 30 25C30 31 24 38 24 38Z"
        stroke="#524E38"
        strokeWidth="1.2"
      />
    )}
    {variant === 3 && (
      <path
        d="M19 22H29V36H19V22ZM21 26H27M21 30H27"
        stroke="#524E38"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
    )}
    <path d="M4 52H44" stroke="#B58E43" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

export const FantasyEditorialSite: React.FC = () => {
  const { fantasyBrand, setFantasyBrand, showToast } = useQuotation();
  const [activeNav, setActiveNav] = useState('Home');
  const [selectedDomainIdx, setSelectedDomainIdx] = useState(0);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [trailerOpen, setTrailerOpen] = useState(false);
  const [activeRegionModal, setActiveRegionModal] = useState<number | null>(null);
  const [studioOpen, setStudioOpen] = useState(false);

  const domains = [
    {
      title: fantasyBrand.domain1,
      lore: 'Ivory bastions carved into living basalt cliffs, connected by sky-bridges and sunlit aqueducts.',
    },
    {
      title: fantasyBrand.domain2,
      lore: 'Astral observatories preserving star-charted manuscripts and silent resonance wards.',
    },
    {
      title: fantasyBrand.domain3,
      lore: 'Primeval emerald canopies where silver brooks wind past mossy monoliths of elder kings.',
    },
    {
      title: fantasyBrand.domain4,
      lore: 'Living annals recorded by wandering scribes across three hundred cycles of the pale moon.',
    },
  ];

  const regions = [
    {
      name: 'The Verdant Sanctum',
      subtitle: 'Sunlit Ancient Forest',
      image: REGION_FOREST,
      desc: 'Towering mossy oaks frame forgotten stone archways beside crystal mountain streams lit by golden morning shafts.',
    },
    {
      name: 'Highspire Bastion',
      subtitle: 'Snowy Mountain Citadel',
      image: REGION_CITADEL,
      desc: 'A fortified alpine sanctuary suspended between jagged peaks with lantern-warmed bridges spanning misty chasms.',
    },
    {
      name: 'Beacon of Aurelia',
      subtitle: 'Sunset Sea Fortress',
      image: REGION_FORTRESS,
      desc: 'Perched above gilded coastal breakers, its amber lighthouse guides returning fleets home before twilight.',
    },
  ];

  const searchableEntries = [
    ...regions.map((r) => ({ title: r.name, category: r.subtitle, detail: r.desc })),
    ...domains.map((d) => ({ title: d.title, category: 'Domain', detail: d.lore })),
  ].filter(
    (entry) =>
      entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.detail.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const generatedPromptText = `High-end editorial web interface design and landing page presentation for an original fantasy brand named "${fantasyBrand.brandWord1} ${fantasyBrand.brandWord2}", formatted in ${fantasyBrand.aspectRatio === 'full' ? '16:9' : fantasyBrand.aspectRatio} aspect ratio. Warm ivory-parchment background (#FAF7F2), antique gold line accents (#B58E43), deep olive-slate buttons (#524E38), crisp charcoal editorial serif typography, 8K ultra-sharp digital UI quality.`;

  return (
    <div className="min-h-screen bg-[#FAF7F2] text-[#22201C] selection:bg-[#B58E43]/20">
      <div
        className={`mx-auto bg-[#FAF7F2] ${
          fantasyBrand.aspectRatio === '4:3'
            ? 'max-w-[1160px] border-x border-[#B58E43]/20 shadow-sm'
            : 'max-w-[1440px]'
        }`}
      >
        {/* Editorial Header */}
        <header className="relative z-20 flex items-center justify-between gap-6 px-6 sm:px-12 py-6 border-b border-[#B58E43]/20">
          {/* Left: Minimalist Crown + Stacked Serif Logo */}
          <div className="flex items-center gap-3 shrink-0">
            <CrownMark className="w-7 h-7" />
            <div className="font-editorial leading-none tracking-[0.14em] uppercase">
              <div className="text-sm sm:text-base font-semibold text-[#22201C]">
                {fantasyBrand.brandWord1}
              </div>
              <div className="text-xs sm:text-sm font-medium italic text-[#B58E43]">
                {fantasyBrand.brandWord2}
              </div>
            </div>
          </div>

          {/* Center Nav Links */}
          <nav className="hidden md:flex items-center gap-5 text-sm font-editorial tracking-wide">
            {['Home', 'Worlds', 'Heroes', 'Codex', 'Gallery'].map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => {
                  setActiveNav(item);
                  if (item === 'Worlds' || item === 'Gallery') {
                    document
                      .getElementById('fantasy-regions')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  } else if (item === 'Codex') {
                    document
                      .getElementById('fantasy-domains')
                      ?.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className={`px-4 py-1.5 rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  activeNav === item
                    ? 'bg-[#EFE9DE] text-[#22201C] font-semibold'
                    : 'text-[#524E38] hover:text-[#B58E43]'
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          {/* Right: Search Icon + Outlined CTA */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="rounded-full p-2 text-[#524E38] hover:bg-[#EFE9DE] transition-colors"
              aria-label="Search Codex & Regions"
            >
              <Search className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setTrailerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#524E38] px-4 py-1.5 text-xs sm:text-sm font-medium text-[#524E38] hover:bg-[#524E38] hover:text-[#FAF7F2] transition-colors whitespace-nowrap shrink-0"
            >
              <span>{fantasyBrand.buttonText}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="relative overflow-hidden">
          {/* Delicate White Flowering Branch Ornaments framing left corners */}
          <svg
            viewBox="0 0 220 180"
            fill="none"
            className="pointer-events-none absolute left-0 top-0 w-44 sm:w-56 opacity-75"
            aria-hidden="true"
          >
            <path
              d="M-10 10C40 28 75 58 128 74M45 36C62 18 88 12 110 14M68 50C74 78 96 102 124 114"
              stroke="#B58E43"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />
            {[
              [48, 34],
              [92, 54],
              [124, 74],
              [106, 15],
              [118, 110],
            ].map(([cx, cy], idx) => (
              <g key={idx} transform={`translate(${cx}, ${cy})`}>
                <circle r="7" fill="#FFFFFF" stroke="#B58E43" strokeOpacity="0.35" strokeWidth="0.8" />
                <circle r="2" fill="#B58E43" fillOpacity="0.6" />
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Left Editorial Text Block */}
            <div className="lg:col-span-5 relative z-10 flex flex-col justify-center px-6 sm:px-12 py-14 lg:py-20">
              <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#7D7563]">
                DISCOVER THE
              </p>

              <div className="relative mt-3">
                <h1 className="font-editorial-display text-5xl sm:text-6xl font-semibold tracking-tight leading-[0.95] text-[#22201C]">
                  {fantasyBrand.brandWord1}
                </h1>
                <div className="relative inline-block mt-1">
                  <span className="font-editorial text-5xl sm:text-6xl italic font-semibold tracking-wide text-[#B58E43]">
                    {fantasyBrand.brandWord2}
                  </span>
                  {/* Sweeping Gold Star Flourish SVG */}
                  <svg
                    viewBox="0 0 260 36"
                    fill="none"
                    className="w-56 sm:w-64 -mt-1"
                    aria-hidden="true"
                  >
                    <path
                      d="M4 18C68 30 164 26 246 8"
                      stroke="#B58E43"
                      strokeWidth="1.3"
                      strokeLinecap="round"
                    />
                    <path
                      d="M248 4L250 8L254 10L250 12L248 16L246 12L242 10L246 8L248 4Z"
                      fill="#B58E43"
                    />
                  </svg>
                </div>
              </div>

              <p className="mt-6 font-editorial italic text-lg sm:text-xl text-[#524E38] leading-relaxed max-w-md">
                {fantasyBrand.taglineLine1}
                <br />
                {fantasyBrand.taglineLine2}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setTrailerOpen(true)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#524E38] px-6 py-3 text-sm font-medium text-[#FAF7F2] hover:bg-[#3D3A29] transition-colors whitespace-nowrap shrink-0"
                >
                  <Play className="h-3.5 w-3.5 fill-current" />
                  <span>Watch Trailer</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    document.getElementById('fantasy-regions')?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-2 rounded-full border border-[#524E38] px-6 py-3 text-sm font-medium text-[#524E38] hover:bg-[#EFE9DE] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Explore Worlds</span>
                </button>
              </div>
            </div>

            {/* Right Atmospheric Matte Painting */}
            <div className="lg:col-span-7 relative min-h-[360px] lg:min-h-[540px]">
              <img
                src={HERO_ART}
                alt="Cloaked wanderer overlooking an ivory cliffside castle, waterfalls, pale moon, and soaring dragon"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              {/* Soft Parchment Blend on Left Edge */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#FAF7F2] to-transparent hidden lg:block"
              />
            </div>
          </div>

          {/* Smooth Curved Wave Separator */}
          <svg
            viewBox="0 0 1440 72"
            fill="none"
            preserveAspectRatio="none"
            className="block w-full h-10 sm:h-14 -mt-8 sm:-mt-12 relative z-10"
            aria-hidden="true"
          >
            <path
              d="M0 36C360 76 1080 0 1440 42V72H0V36Z"
              fill="#FAF7F2"
            />
          </svg>
        </section>

        {/* THE DOMAINS — 4-Column Minimalist Arch Line Icons */}
        <section id="fantasy-domains" className="px-6 sm:px-12 py-12 sm:py-16">
          <div className="flex flex-col items-center text-center mb-10">
            <CrownMark className="w-7 h-7 mb-2" />
            <div className="flex items-center gap-4 w-full max-w-md">
              <div className="h-px flex-1 bg-[#B58E43]/40" />
              <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-[#524E38]">
                THE DOMAINS
              </h2>
              <div className="h-px flex-1 bg-[#B58E43]/40" />
            </div>
          </div>

          <div className="mx-auto max-w-5xl grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-[#B58E43]/30 border-y border-[#B58E43]/25">
            {domains.map((dom, idx) => {
              const active = selectedDomainIdx === idx;
              return (
                <button
                  key={dom.title + idx}
                  type="button"
                  onClick={() => setSelectedDomainIdx(idx)}
                  className={`px-6 py-8 text-center transition-colors ${
                    active ? 'bg-[#EFE9DE]/60' : 'hover:bg-[#EFE9DE]/30'
                  }`}
                >
                  <ArchDomainIcon variant={idx} />
                  <p className="mt-4 font-editorial text-sm sm:text-base font-semibold tracking-[0.18em] uppercase text-[#22201C]">
                    {dom.title}
                  </p>
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-center font-editorial italic text-base sm:text-lg text-[#524E38] max-w-2xl mx-auto">
            “{domains[selectedDomainIdx]?.lore}”
          </p>
        </section>

        {/* FEATURED REGIONS — 3-Card Showcase */}
        <section id="fantasy-regions" className="px-6 sm:px-12 pb-20 pt-4">
          <div className="text-center mb-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.28em] text-[#524E38]">
              FEATURED REGIONS
            </h2>
          </div>

          <div className="mx-auto max-w-6xl grid grid-cols-1 md:grid-cols-3 gap-7">
            {regions.map((region, idx) => (
              <div
                key={region.name}
                className="group relative overflow-hidden rounded-2xl border border-[#B58E43]/30 bg-white shadow-xs"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={region.image}
                    alt={region.name}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C16]/75 via-[#1E1C16]/15 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-3 text-[#FAF7F2]">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.22em] text-[#E6D2A2]">
                        {region.subtitle}
                      </p>
                      <h3 className="font-editorial text-xl font-semibold mt-0.5">
                        {region.name}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveRegionModal(idx)}
                      aria-label={`Explore ${region.name}`}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#FAF7F2]/60 bg-[#524E38]/85 text-[#FAF7F2] hover:bg-[#B58E43] hover:border-[#B58E43] transition-colors"
                    >
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Floating Prompt & Brand Customizer Trigger */}
      <button
        type="button"
        onClick={() => setStudioOpen(true)}
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#524E38] px-4 py-2.5 text-xs font-semibold text-[#FAF7F2] shadow-lg hover:bg-[#3D3A29] transition-colors"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-[#E6D2A2]" />
        <span>Customize Fantasy Brand & Prompt</span>
      </button>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-[#22201C]/50 pt-20 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-2xl border border-[#B58E43]/40 bg-[#FAF7F2] p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#B58E43]/25">
              <span className="font-editorial text-lg font-semibold text-[#22201C]">
                Search Codex & Regions
              </span>
              <button type="button" onClick={() => setSearchOpen(false)} className="text-[#524E38]">
                <X className="h-5 w-5" />
              </button>
            </div>
            <input
              type="text"
              autoFocus
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search regions, domains, lore..."
              className="mt-4 w-full rounded-xl border border-[#B58E43]/40 bg-white px-3.5 py-2.5 text-sm focus:border-[#B58E43] focus:outline-none"
            />
            <div className="mt-4 max-h-64 overflow-y-auto space-y-2">
              {searchableEntries.map((e) => (
                <div key={e.title} className="rounded-xl border border-[#B58E43]/20 bg-white p-3">
                  <p className="text-[10px] uppercase tracking-widest text-[#B58E43]">
                    {e.category}
                  </p>
                  <p className="font-editorial text-base font-semibold text-[#22201C]">{e.title}</p>
                  <p className="text-xs text-[#524E38] mt-1">{e.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Trailer / Realm Modal */}
      {trailerOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201C]/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl border border-[#B58E43]/50 bg-[#FAF7F2] shadow-2xl">
            <div className="relative aspect-video">
              <img
                src={HERO_ART}
                alt="Realm Preview"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1C16]/85 via-transparent to-transparent flex items-end p-6 text-[#FAF7F2]">
                <div>
                  <p className="text-xs uppercase tracking-[0.25em] text-[#E6D2A2]">
                    Chronicle Preview
                  </p>
                  <h3 className="font-editorial text-3xl font-semibold mt-1">
                    {fantasyBrand.brandWord1} {fantasyBrand.brandWord2}
                  </h3>
                  <p className="mt-1 text-sm text-[#FAF7F2]/85">
                    {fantasyBrand.taglineLine1} {fantasyBrand.taglineLine2}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTrailerOpen(false)}
                className="absolute right-4 top-4 rounded-full bg-[#22201C]/70 p-2 text-white hover:bg-[#22201C]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Region Lore Modal */}
      {activeRegionModal !== null && regions[activeRegionModal] && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#22201C]/60 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#B58E43]/50 bg-[#FAF7F2] shadow-2xl">
            <img
              src={regions[activeRegionModal].image}
              alt={regions[activeRegionModal].name}
              className="h-56 w-full object-cover"
            />
            <div className="p-6">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#B58E43]">
                {regions[activeRegionModal].subtitle}
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#22201C] mt-1">
                {regions[activeRegionModal].name}
              </h3>
              <p className="mt-3 text-sm text-[#524E38] leading-relaxed">
                {regions[activeRegionModal].desc}
              </p>
              <div className="mt-6 flex justify-end">
                <button
                  type="button"
                  onClick={() => setActiveRegionModal(null)}
                  className="rounded-full bg-[#524E38] px-5 py-2 text-xs font-semibold text-[#FAF7F2]"
                >
                  Close Region
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Brand & Master Prompt Customizer Drawer */}
      {studioOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-[#22201C]/40 backdrop-blur-xs">
          <div className="h-full w-full max-w-md overflow-y-auto bg-[#FAF7F2] border-l border-[#B58E43]/40 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-[#B58E43]/25">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#B58E43]" />
                <h3 className="font-editorial text-xl font-semibold text-[#22201C]">
                  Brand & Prompt Variables
                </h3>
              </div>
              <button type="button" onClick={() => setStudioOpen(false)} className="text-[#524E38]">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-semibold text-[#524E38]">BRAND_WORD_1</label>
                  <input
                    type="text"
                    value={fantasyBrand.brandWord1}
                    onChange={(e) =>
                      setFantasyBrand({ ...fantasyBrand, brandWord1: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#524E38]">BRAND_WORD_2</label>
                  <input
                    type="text"
                    value={fantasyBrand.brandWord2}
                    onChange={(e) =>
                      setFantasyBrand({ ...fantasyBrand, brandWord2: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-semibold text-[#524E38]">BUTTON_TEXT</label>
                  <input
                    type="text"
                    value={fantasyBrand.buttonText}
                    onChange={(e) =>
                      setFantasyBrand({ ...fantasyBrand, buttonText: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#524E38]">ASPECT_RATIO</label>
                  <select
                    value={fantasyBrand.aspectRatio}
                    onChange={(e) =>
                      setFantasyBrand({
                        ...fantasyBrand,
                        aspectRatio: e.target.value as '16:9' | '4:3' | 'full',
                      })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  >
                    <option value="16:9">16:9 Widescreen</option>
                    <option value="4:3">4:3 Editorial Frame</option>
                    <option value="full">Full Viewport</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-semibold text-[#524E38]">DOMAIN_1</label>
                  <input
                    type="text"
                    value={fantasyBrand.domain1}
                    onChange={(e) =>
                      setFantasyBrand({ ...fantasyBrand, domain1: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#524E38]">DOMAIN_2</label>
                  <input
                    type="text"
                    value={fantasyBrand.domain2}
                    onChange={(e) =>
                      setFantasyBrand({ ...fantasyBrand, domain2: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#524E38]">DOMAIN_3</label>
                  <input
                    type="text"
                    value={fantasyBrand.domain3}
                    onChange={(e) =>
                      setFantasyBrand({ ...fantasyBrand, domain3: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  />
                </div>
                <div>
                  <label className="font-semibold text-[#524E38]">DOMAIN_4</label>
                  <input
                    type="text"
                    value={fantasyBrand.domain4}
                    onChange={(e) =>
                      setFantasyBrand({ ...fantasyBrand, domain4: e.target.value })
                    }
                    className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white px-3 py-2"
                  />
                </div>
              </div>

              <div className="pt-2">
                <label className="font-semibold text-[#524E38]">Compiled Master Prompt</label>
                <textarea
                  readOnly
                  rows={5}
                  value={generatedPromptText}
                  className="mt-1 w-full rounded-lg border border-[#B58E43]/40 bg-white p-2.5 text-[11px] text-[#524E38]"
                />
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(generatedPromptText);
                      showToast('Copied compiled fantasy master prompt!', 'success');
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-lg bg-[#524E38] py-2 font-semibold text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Prompt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setFantasyBrand(DEFAULT_FANTASY_BRAND)}
                    className="rounded-lg border border-[#B58E43]/40 px-3 py-2 font-semibold text-[#524E38]"
                  >
                    Reset
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

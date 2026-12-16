import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Compass,
  Copy,
  CreditCard,
  MapPin,
  Plane,
  Play,
  SlidersHorizontal,
  Sparkles,
  Star,
  Ticket,
  X,
} from 'lucide-react';
import { useQuotation } from '../context/QuotationContext';
import { DEFAULT_AIRLINE_BRAND } from '../data/presets';

const HERO_JET_ART = '/src/assets/images/airline_hero_jetliner_1797412123789.jpg';
const DEST_RAJA = '/src/assets/images/dest_raja_ampat_1797412123490.jpg';
const DEST_SANTORINI = '/src/assets/images/dest_santorini_oia_1797412122924.jpg';
const DEST_PALAWAN = '/src/assets/images/dest_palawan_beach_1797412124471.jpg';
const PROMO_BEACH = '/src/assets/images/promo_sunlit_beach_1797412124793.jpg';

const DESTINATIONS = [
  {
    id: 'raja',
    title: 'Island Lagoon Cruise',
    location: 'Raja Ampat, Indonesia',
    rating: '4.9',
    price: '$840',
    image: DEST_RAJA,
  },
  {
    id: 'oia',
    title: 'Santorini Caldera View',
    location: 'Oia, Greece',
    rating: '4.8',
    price: '$960',
    image: DEST_SANTORINI,
  },
  {
    id: 'palawan',
    title: 'Emerald Cove Retreat',
    location: 'Palawan, Philippines',
    rating: '4.9',
    price: '$790',
    image: DEST_PALAWAN,
  },
];

const HERO_STEPS = [
  {
    step: 1,
    eyebrow: 'ELEVATE YOUR TRAVEL JOURNEY',
    headline: 'Experience The Magic Of Flight!',
  },
  {
    step: 2,
    eyebrow: 'CURATED GLOBAL ROUTES',
    headline: 'Fly Direct To Iconic Coastlines!',
  },
  {
    step: 3,
    eyebrow: 'EFFORTLESS BOARDING PASS',
    headline: 'Seamless Skies From Gate To Shore!',
  },
];

export const AirlineBookingSite: React.FC = () => {
  const { airlineBrand, setAirlineBrand, showToast } = useQuotation();
  const [heroStep, setHeroStep] = useState(0);
  const [carouselOffset, setCarouselOffset] = useState(0);
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [selectedDest, setSelectedDest] = useState(DESTINATIONS[0].location);
  const [flightDate, setFlightDate] = useState('2027-02-14');
  const [passengers, setPassengers] = useState(2);
  const [bookingDone, setBookingDone] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [studioOpen, setStudioOpen] = useState(false);

  const brand = airlineBrand.brandName.trim() || 'SKYWARD';
  const isVertical916 = airlineBrand.framing === '9:16';

  const orderedDestinations = [
    DESTINATIONS[carouselOffset % 3],
    DESTINATIONS[(carouselOffset + 1) % 3],
    DESTINATIONS[(carouselOffset + 2) % 3],
  ];

  const openBookFor = (location?: string) => {
    if (location) setSelectedDest(location);
    setBookingDone(false);
    setBookingModalOpen(true);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingDone(true);
    showToast(`Trip inquiry confirmed with ${brand} for ${selectedDest}!`, 'success');
    window.setTimeout(() => {
      setBookingModalOpen(false);
      setBookingDone(false);
    }, 1100);
  };

  const compiledMasterPrompt = `Ultra-clean, 4K high-resolution modern airline and travel booking web landing page UI design for "${brand}", redesigning the reference layout with elevated visual quality, crisp editorial copy, and cohesive branding. Pure white (#FFFFFF) background, obsidian text (#0F172A), electric sky blue (#2563EB) accents, Plus Jakarta Sans typography, ${airlineBrand.framing} framing.`;

  return (
    <div className="min-h-screen bg-[#FFFFFF] text-[#0F172A]">
      <div
        className={`mx-auto bg-[#FFFFFF] ${
          isVertical916 ? 'max-w-[540px] border-x border-slate-100' : 'w-full max-w-[1440px]'
        }`}
      >
        {/* [BRANDING & HEADER] */}
        <header className="flex items-center justify-between gap-4 px-5 sm:px-10 py-5 bg-[#FFFFFF]">
          {/* Left: Minimalist Geometric Aviation Logo Mark + Bold [BRAND NAME] */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 text-left"
          >
            <svg viewBox="0 0 36 36" fill="none" className="h-8 w-8" aria-hidden="true">
              <rect width="36" height="36" rx="10" fill="#0F172A" />
              <path
                d="M9 22.5L27 11.5L21 25L17.5 19.5L9 22.5Z"
                fill="#2563EB"
              />
              <path d="M17.5 19.5L27 11.5" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
            <span className="text-lg font-extrabold tracking-tight text-[#0F172A] uppercase">
              {brand}
            </span>
          </button>

          {/* Center Nav Links */}
          {!isVertical916 && (
            <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-[0.12em] text-[#0F172A]/80">
              <a href="#airline-hero" className="hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0">
                About
              </a>
              <a href="#airline-destinations" className="hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0">
                Tour
              </a>
              <a href="#airline-steps" className="hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0">
                Package
              </a>
              <a href="#airline-promo" className="hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0">
                Contact
              </a>
            </nav>
          )}

          {/* Right: Solid Matte-Black Pill CTA */}
          <button
            type="button"
            onClick={() => openBookFor()}
            className="rounded-full bg-[#0F172A] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white hover:bg-[#1E293B] transition-colors whitespace-nowrap shrink-0"
          >
            Book Trip
          </button>
        </header>

        {/* [HERO SECTION] */}
        <section id="airline-hero" className="px-4 sm:px-8 pt-1 pb-6">
          <div className="relative overflow-hidden rounded-[28px] bg-[#3898EC] min-h-[480px] sm:min-h-[540px] flex items-center">
            {/* Background Jetliner Photography */}
            <img
              src={HERO_JET_ART}
              alt="Modern commercial jetliner ascending diagonally through sunlit cumulus clouds"
              referrerPolicy="no-referrer"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            {/* Measured Left Scrim for Crisp Text Contrast */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#0F172A]/75 via-[#0F172A]/35 to-transparent"
            />

            {/* Hero Content */}
            <div className="relative z-10 flex items-center gap-5 sm:gap-8 px-6 sm:px-12 py-14 max-w-2xl">
              {/* Vertical 3-Step Progress Indicator (1, 2, 3) */}
              <div className="hidden sm:flex flex-col items-center gap-2 shrink-0">
                {HERO_STEPS.map((item, idx) => (
                  <React.Fragment key={item.step}>
                    <button
                      type="button"
                      onClick={() => setHeroStep(idx)}
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold transition-all ${
                        heroStep === idx
                          ? 'bg-white text-[#0F172A] scale-110 shadow'
                          : 'border border-white/50 text-white/80 hover:bg-white/20'
                      }`}
                    >
                      {item.step}
                    </button>
                    {idx < 2 && <div className="h-7 w-px bg-white/40" />}
                  </React.Fragment>
                ))}
              </div>

              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.24em] text-sky-100">
                  {HERO_STEPS[heroStep].eyebrow}
                </p>
                <h1 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight text-white leading-[1.08] text-balance">
                  {HERO_STEPS[heroStep].headline}
                </h1>
                <p className="mt-3 text-sm sm:text-base text-white/85 max-w-md">
                  Fly effortlessly with {brand} across sun-drenched archipelagos, coastal sanctuaries, and premier international hubs.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => openBookFor()}
                    className="rounded-full bg-[#2563EB] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-900/30 hover:bg-[#1D4ED8] transition-colors whitespace-nowrap shrink-0"
                  >
                    Book A Trip Now
                  </button>
                  <button
                    type="button"
                    onClick={() => setVideoModalOpen(true)}
                    aria-label="Watch flight experience video"
                    className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#2563EB] shadow-md hover:scale-105 transition-transform shrink-0"
                  >
                    <Play className="h-4 w-4 fill-current ml-0.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom-Right Sculpted White Cutout Notch */}
            <div className="hidden md:flex absolute bottom-0 right-0 z-20 items-center gap-4 rounded-tl-[28px] bg-[#FFFFFF] pl-6 pr-6 pt-4 pb-3.5 shadow-sm">
              <div className="flex -space-x-2.5 shrink-0">
                {[DEST_RAJA, DEST_SANTORINI, DEST_PALAWAN].map((src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt="Featured destination preview"
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>
              <div className="max-w-[200px]">
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('airline-destinations')
                      ?.scrollIntoView({ behavior: 'smooth' })
                  }
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#2563EB] hover:underline"
                >
                  <span>Know More</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <p className="text-[11px] font-bold text-[#0F172A] leading-tight mt-0.5">
                  Awesome Places
                </p>
                <p className="text-[10px] text-slate-500 leading-snug">
                  Discover the world one adventure at a time.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* [SOCIAL & PARTNER STRIP] */}
        <section className="px-6 sm:px-10 py-6 border-b border-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-6">
            {/* Follow social group */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-500">Follow</span>
              <div className="flex items-center gap-2">
                {['IG', 'X', 'YT'].map((label) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => showToast(`Following ${brand} on ${label}`, 'info')}
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 text-[10px] font-bold text-slate-600 hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {/* Monochrome Partner Wordmarks */}
            <div className="flex flex-wrap items-center gap-7 sm:gap-12 text-sm sm:text-base font-bold tracking-tight text-slate-400">
              <span>Airbnb</span>
              <span>Booking.com</span>
              <span>Trivago</span>
              <span>Expedia</span>
            </div>
          </div>
        </section>

        {/* [POPULAR DESTINATIONS] */}
        <section id="airline-destinations" className="px-6 sm:px-10 py-14">
          <div className="flex items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
                Popular Destination
              </h2>
              <p className="mt-1.5 text-sm text-slate-500">
                Unleash your wanderlust with {brand}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setCarouselOffset((c) => (c + 2) % 3)}
                aria-label="Previous destination"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-[#0F172A] hover:border-[#2563EB] hover:text-[#2563EB] transition-colors"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setCarouselOffset((c) => (c + 1) % 3)}
                aria-label="Next destination"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0F172A] text-white hover:bg-[#2563EB] transition-colors"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div
            className={`grid gap-6 ${
              isVertical916 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {orderedDestinations.map((dest) => (
              <div
                key={dest.id}
                onClick={() => openBookFor(dest.location)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') openBookFor(dest.location);
                }}
                className="group cursor-pointer rounded-[22px] border border-slate-200/80 bg-white p-3 shadow-xs hover:shadow-md transition-all"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-[16px]">
                  <img
                    src={dest.image}
                    alt={dest.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 px-2 pt-4 pb-2">
                  <div>
                    <h3 className="text-base font-bold text-[#0F172A]">{dest.title}</h3>
                    <p className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span>{dest.location}</span>
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-3 py-1 text-xs font-bold text-white tabular-nums shrink-0">
                    <Star className="h-3 w-3 fill-white" />
                    <span>{dest.rating}</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* [HOW IT WORKS — 3-STEP SECTION] */}
        <section id="airline-steps" className="px-6 sm:px-10 py-14 bg-[#FFFFFF]">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A] text-balance">
              Journey To The Skies Made Simple!
            </h2>
            <p className="mt-2.5 text-sm text-slate-500">
              Seamless planning, instant booking, and effortless boarding from start to finish.
            </p>
          </div>

          <div
            className={`grid gap-6 items-stretch ${
              isVertical916 ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-3'
            }`}
          >
            {/* Left Soft-Gray Card */}
            <div className="rounded-[24px] bg-[#F8FAFC] border border-slate-200/70 p-7 flex flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#2563EB] shadow-xs">
                  <Compass className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#0F172A]">
                  Find Your Destination
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Explore curated tropical routes, coastal escapes, and direct flight windows tailored to your dates.
                </p>
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">
                Step 01
              </p>
            </div>

            {/* Center Elevated Vibrant-Blue Card */}
            <div className="relative overflow-hidden rounded-[24px] bg-[#2563EB] p-7 text-white shadow-xl shadow-blue-600/20 md:-translate-y-2 flex flex-col justify-between">
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/15 text-white">
                  <Ticket className="h-5 w-5" />
                </div>
                {/* Circular Aerial Ocean/Boat Graphic Overlay */}
                <img
                  src={DEST_RAJA}
                  alt="Aerial lagoon boat tour"
                  referrerPolicy="no-referrer"
                  className="h-16 w-16 rounded-full border-2 border-white/60 object-cover shadow-md shrink-0"
                />
              </div>

              <div className="mt-5">
                <h3 className="text-xl font-extrabold">Book A Ticket</h3>
                <p className="mt-2 text-sm text-blue-100 leading-relaxed">
                  Lock in transparent fares, preferred cabin seating, and flexible date protection in under 60 seconds.
                </p>
              </div>

              <button
                type="button"
                onClick={() => openBookFor()}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white hover:underline"
              >
                <span>LEARN MORE &gt;</span>
              </button>
            </div>

            {/* Right Soft-Gray Card */}
            <div className="rounded-[24px] bg-[#F8FAFC] border border-slate-200/70 p-7 flex flex-col justify-between">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-[#2563EB] shadow-xs">
                  <CreditCard className="h-5 w-5" />
                </div>
                <h3 className="mt-6 text-lg font-bold text-[#0F172A]">
                  Pay & Start Journey
                </h3>
                <p className="mt-2 text-sm text-slate-500 leading-relaxed">
                  Receive your instant mobile boarding pass, priority gate updates, and 24/7 concierge support.
                </p>
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-widest text-slate-400">
                Step 03
              </p>
            </div>
          </div>
        </section>

        {/* [PROMO BANNER] */}
        <section id="airline-promo" className="px-6 sm:px-10 pt-4 pb-14">
          <div className="rounded-[28px] border border-slate-200/80 bg-[#F8FAFC] p-5 sm:p-8">
            <div
              className={`grid gap-8 items-center ${
                isVertical916 ? 'grid-cols-1' : 'grid-cols-1 lg:grid-cols-12'
              }`}
            >
              <div className={isVertical916 ? '' : 'lg:col-span-5'}>
                <img
                  src={PROMO_BEACH}
                  alt="Vibrant sunlit tropical beach shoreline"
                  referrerPolicy="no-referrer"
                  className="h-64 sm:h-72 w-full rounded-[22px] object-cover"
                />
              </div>

              <div className={isVertical916 ? '' : 'lg:col-span-7'}>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A] leading-tight">
                  UNLEASH WANDERLUST WITH {brand}
                </h2>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed max-w-xl">
                  Reserve round-trip island escapes and coastal retreats with complimentary seat selection and generous cabin baggage included.
                </p>

                {/* Bottom Offer Bar */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white px-5 py-4">
                  <div className="flex items-baseline gap-3">
                    <span className="text-2xl sm:text-3xl font-extrabold text-[#2563EB] tabular-nums">
                      20% OFF
                    </span>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Limited Season Offer
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBookFor()}
                    className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#EFF6FF] via-[#FFFFFF] to-[#DBEAFE] border border-[#2563EB]/30 px-6 py-3 text-sm font-bold text-[#0F172A] shadow-xs hover:border-[#2563EB] hover:text-[#2563EB] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Book A Flight Now</span>
                    <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Floating [BRAND NAME] & Framing Customizer */}
      <button
        type="button"
        onClick={() => setStudioOpen(true)}
        className="fixed bottom-5 right-5 z-30 flex items-center gap-2 rounded-full bg-[#0F172A] px-4 py-2.5 text-xs font-semibold text-white shadow-lg hover:bg-[#2563EB] transition-colors"
      >
        <SlidersHorizontal className="h-3.5 w-3.5 text-sky-300" />
        <span>Customize [BRAND NAME] & Prompt</span>
      </button>

      {/* Flight Booking Modal */}
      {bookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <form
            onSubmit={handleBookSubmit}
            className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Plane className="h-5 w-5 text-[#2563EB]" />
                <h3 className="text-lg font-bold text-[#0F172A]">Book Flight with {brand}</h3>
              </div>
              <button
                type="button"
                onClick={() => setBookingModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {bookingDone ? (
              <div className="py-10 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
                <p className="mt-3 text-sm font-bold text-[#0F172A]">Itinerary Reserved!</p>
                <p className="mt-1 text-xs text-slate-500">
                  20% seasonal discount applied for {selectedDest}.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3.5 text-sm">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 mb-1">
                    Destination
                  </label>
                  <select
                    value={selectedDest}
                    onChange={(e) => setSelectedDest(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm focus:border-[#2563EB] focus:outline-none"
                  >
                    {DESTINATIONS.map((d) => (
                      <option key={d.id} value={d.location}>
                        {d.title} — {d.location} ({d.price})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Departure Date
                    </label>
                    <div className="relative">
                      <input
                        type="date"
                        value={flightDate}
                        onChange={(e) => setFlightDate(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm tabular-nums focus:border-[#2563EB] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 mb-1">
                      Travelers
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={9}
                      value={passengers}
                      onChange={(e) => setPassengers(Number(e.target.value) || 1)}
                      className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm tabular-nums focus:border-[#2563EB] focus:outline-none"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full rounded-full bg-[#2563EB] py-3 text-sm font-bold text-white hover:bg-[#1D4ED8] transition-colors flex items-center justify-center gap-2"
                >
                  <Calendar className="h-4 w-4" />
                  <span>Confirm 20% OFF Booking</span>
                </button>
              </div>
            )}
          </form>
        </div>
      )}

      {/* Video Reel Modal */}
      {videoModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/70 p-4 backdrop-blur-xs">
          <div className="w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="relative aspect-video">
              <img src={HERO_JET_ART} alt="In-flight preview" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent flex items-end p-6 text-white">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-sky-300">
                    {brand} Cabin Experience
                  </p>
                  <h3 className="text-2xl font-extrabold mt-1">Experience The Magic Of Flight!</h3>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setVideoModalOpen(false)}
                className="absolute right-4 top-4 rounded-full bg-slate-900/70 p-2 text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Master Prompt & Brand Customizer Drawer */}
      {studioOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/40 backdrop-blur-xs">
          <div className="h-full w-full max-w-md overflow-y-auto bg-white border-l border-slate-200 p-6 shadow-2xl">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-[#2563EB]" />
                <h3 className="text-base font-bold text-[#0F172A]">
                  Airline Brand & Prompt Studio
                </h3>
              </div>
              <button type="button" onClick={() => setStudioOpen(false)} className="text-slate-500">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-4 space-y-4 text-xs">
              <div>
                <label className="font-semibold text-slate-700">[BRAND NAME]</label>
                <input
                  type="text"
                  value={airlineBrand.brandName}
                  onChange={(e) =>
                    setAirlineBrand({ ...airlineBrand, brandName: e.target.value })
                  }
                  placeholder="e.g. SKYWARD"
                  className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2 text-sm font-semibold focus:border-[#2563EB] focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700">Aspect Ratio & Framing</label>
                <div className="mt-1.5 grid grid-cols-2 gap-2">
                  {[
                    { id: '16:9', label: '16:9 Widescreen' },
                    { id: '9:16', label: '9:16 Vertical Full-Page' },
                  ].map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setAirlineBrand({
                          ...airlineBrand,
                          framing: opt.id as '16:9' | '9:16',
                        })
                      }
                      className={`rounded-xl border py-2 px-3 font-semibold transition-colors ${
                        airlineBrand.framing === opt.id
                          ? 'border-[#2563EB] bg-blue-50 text-[#2563EB]'
                          : 'border-slate-200 text-slate-600'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="font-semibold text-slate-700">Compiled Master Prompt</label>
                <textarea
                  readOnly
                  rows={6}
                  value={compiledMasterPrompt}
                  className="mt-1 w-full rounded-xl border border-slate-200 bg-slate-50 p-3 text-[11px] text-slate-700"
                />
                <div className="mt-2 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(compiledMasterPrompt);
                      showToast('Copied Airline Master Prompt!', 'success');
                    }}
                    className="flex-1 flex items-center justify-center gap-1.5 rounded-xl bg-[#2563EB] py-2.5 font-semibold text-white"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    <span>Copy Prompt</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setAirlineBrand(DEFAULT_AIRLINE_BRAND)}
                    className="rounded-xl border border-slate-200 px-4 py-2.5 font-semibold text-slate-600"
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

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ArrowRight,
  Compass,
  BookOpenCheck,
  Coins,
  Repeat2,
  ShieldCheck,
  Users,
  Clock,
  Award,
  Star,
  RotateCcw,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { SkillCard } from '../components/SkillCard';
import { DemoMemberSelector } from '../components/DemoMemberSelector';
import { Avatar } from '../components/Avatar';

const TESTIMONIALS = [
  {
    name: 'Aarav Sharma',
    role: 'CS Junior • Taught Python, Learned UI/UX',
    quote:
      'I taught two 1-hour Python basics sessions and used those 4 credits to learn Figma auto-layout from Ananya. Zero cost, huge growth!',
    initials: 'AS',
    gradient: 'from-[#7C5CFC] to-[#58B8F5]',
  },
  {
    name: 'Ananya Patel',
    role: 'Design Student • Taught Figma, Learned Calculus',
    quote:
      'Every transaction is tracked transparently in the Credit Wallet. Booking a study session feels like a real modern learning platform.',
    initials: 'AP',
    gradient: 'from-[#FFAA5C] to-[#7C5CFC]',
  },
  {
    name: 'Priya Nair',
    role: 'Literature Major • Taught Speaking, Learned Reels Editing',
    quote:
      'Being able to teach communication skills and trade my time for video editing unlocked creative projects I never thought I could afford.',
    initials: 'PN',
    gradient: 'from-[#58B8F5] to-[#54CBA5]',
  },
];

export function LandingPage() {
  const { enrichedOffers, currentMember, state, resetDemoData } = useSkillSwap();

  const featuredOffers = enrichedOffers
    .filter((o) => !o.isFullyBooked)
    .slice(0, 3);

  const completedCount = state.bookings.filter((b) => b.status === 'Completed').length;
  const totalCreditsCirculated = state.transactions.reduce(
    (sum, t) => sum + Math.abs(t.amount),
    0
  );

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#252B42]">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 border-b border-[#252B42]/6 bg-[#FAF9F6]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C5CFC] to-[#58B8F5] text-white shadow-md shadow-[#7C5CFC]/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight text-[#252B42]">
                Skill<span className="text-[#7C5CFC]">Swap</span>
              </span>
            </div>
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-semibold text-[#252B42]/75 md:flex">
            <a href="#how-it-works" className="transition hover:text-[#7C5CFC]">
              How It Works
            </a>
            <a href="#featured-skills" className="transition hover:text-[#7C5CFC]">
              Featured Skills
            </a>
            <a href="#why-skillswap" className="transition hover:text-[#7C5CFC]">
              Why SkillSwap
            </a>
            <Link to="/explore" className="transition hover:text-[#7C5CFC]">
              Marketplace
            </Link>
          </nav>

          <div className="flex items-center gap-2.5">
            <DemoMemberSelector compact />
            <Link
              to="/dashboard"
              className="hidden items-center gap-1.5 rounded-2xl bg-[#7C5CFC] px-4 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#7C5CFC]/25 transition hover:bg-[#6A48F5] active:scale-[0.98] sm:inline-flex"
            >
              Open App
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-16 pt-12 sm:px-8 sm:pt-16 lg:pb-24 lg:pt-20">
        {/* Soft background blobs */}
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#7C5CFC]/10 blur-3xl" />
        <div className="pointer-events-none absolute right-0 top-12 h-96 w-96 rounded-full bg-[#58B8F5]/12 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#7C5CFC]/20 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#7C5CFC] shadow-xs">
              <Sparkles className="h-3.5 w-3.5" />
              Peer-to-Peer Student Learning Marketplace • No Fees
            </div>

            <h1 className="font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-[#252B42] sm:text-5xl lg:text-[3.4rem]">
              Share Your Skills.{' '}
              <span className="bg-gradient-to-r from-[#7C5CFC] via-[#58B8F5] to-[#54CBA5] bg-clip-text text-transparent">
                Unlock New Possibilities.
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#252B42]/70">
              Teach what you know, learn what you love, and grow together with
              your student community.
            </p>

            <p className="mt-3 inline-flex items-center gap-2 rounded-2xl bg-[#FFAA5C]/15 px-4 py-2 text-sm font-semibold text-[#B95B0A]">
              💡 Everyone knows something. Everyone wants to learn something. SkillSwap connects them.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/dashboard"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#7C5CFC] px-7 py-3.5 text-base font-bold text-white shadow-lg shadow-[#7C5CFC]/30 transition-all hover:-translate-y-0.5 hover:bg-[#6A48F5] active:scale-[0.98]"
              >
                Get Started
                <ArrowRight className="h-5 w-5" />
              </Link>
              <Link
                to="/explore"
                className="inline-flex items-center gap-2 rounded-2xl border border-[#252B42]/12 bg-white px-7 py-3.5 text-base font-bold text-[#252B42] shadow-sm transition-all hover:-translate-y-0.5 hover:border-[#58B8F5] hover:text-[#1F88CE] active:scale-[0.98]"
              >
                <Compass className="h-5 w-5 text-[#58B8F5]" />
                Explore Skills
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-[#252B42]/65">
              <span className="inline-flex items-center gap-2 font-medium">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#54CBA5]/20 text-xs font-bold text-[#1E9A74]">
                  ✓
                </span>
                10 free starting credits
              </span>
              <span className="inline-flex items-center gap-2 font-medium">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#58B8F5]/20 text-xs font-bold text-[#1F88CE]">
                  ✓
                </span>
                Instant demo switcher
              </span>
              <span className="inline-flex items-center gap-2 font-medium">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#FFAA5C]/25 text-xs font-bold text-[#C8640A]">
                  ✓
                </span>
                100% ledger-verified
              </span>
            </div>
          </div>

          {/* Custom Student-Learning Illustration Card */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl rounded-[28px] border border-white/80 bg-white/85 p-6 shadow-2xl shadow-[#7C5CFC]/10 backdrop-blur-md sm:p-8">
              <svg
                viewBox="0 0 520 380"
                className="h-auto w-full"
                role="img"
                aria-label="Illustration of students exchanging Python and Graphic Design skills on SkillSwap"
              >
                <defs>
                  <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#7C5CFC" stopOpacity="0.12" />
                    <stop offset="50%" stopColor="#58B8F5" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#54CBA5" stopOpacity="0.15" />
                  </linearGradient>
                  <linearGradient id="cardPurple" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#7C5CFC" />
                    <stop offset="100%" stopColor="#58B8F5" />
                  </linearGradient>
                  <linearGradient id="cardOrange" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#FFAA5C" />
                    <stop offset="100%" stopColor="#FF884D" />
                  </linearGradient>
                </defs>

                <rect x="10" y="10" width="500" height="360" rx="28" fill="url(#bgGrad)" />

                {/* Connecting dashed arc */}
                <path
                  d="M150 165 C 225 75, 295 75, 370 165"
                  fill="none"
                  stroke="#7C5CFC"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  strokeOpacity="0.45"
                />
                <path
                  d="M370 220 C 295 305, 225 305, 150 220"
                  fill="none"
                  stroke="#54CBA5"
                  strokeWidth="3"
                  strokeDasharray="8 8"
                  strokeOpacity="0.55"
                />

                {/* Center Credit Badge */}
                <g transform="translate(215, 150)">
                  <rect width="90" height="80" rx="22" fill="#FFFFFF" stroke="#7C5CFC" strokeOpacity="0.2" strokeWidth="2" />
                  <circle cx="45" cy="30" r="16" fill="#FFAA5C" fillOpacity="0.2" />
                  <text x="45" y="36" textAnchor="middle" fontSize="18">🪙</text>
                  <text x="45" y="62" textAnchor="middle" fontSize="12" fontWeight="700" fill="#252B42">
                    +2 Credits
                  </text>
                </g>

                {/* Left Student Card (Python Mentor) */}
                <g transform="translate(36, 95)">
                  <rect width="152" height="190" rx="24" fill="#FFFFFF" />
                  <rect x="16" y="16" width="120" height="58" rx="16" fill="url(#cardPurple)" />
                  <circle cx="44" cy="45" r="16" fill="#FFFFFF" fillOpacity="0.25" />
                  <text x="44" y="50" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">AS</text>
                  <text x="72" y="42" fontSize="12" fontWeight="700" fill="#FFFFFF">Aarav</text>
                  <text x="72" y="57" fontSize="10" fill="#FFFFFF" fillOpacity="0.85">Teaches Python</text>
                  <rect x="16" y="88" width="120" height="14" rx="7" fill="#FAF9F6" />
                  <rect x="16" y="88" width="96" height="14" rx="7" fill="#7C5CFC" fillOpacity="0.2" />
                  <text x="24" y="99" fontSize="9" fontWeight="600" fill="#7C5CFC">60 min • Live Code</text>
                  <rect x="16" y="114" width="120" height="24" rx="10" fill="#54CBA5" fillOpacity="0.16" />
                  <text x="76" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1E9A74">
                    Earned +2 Credits
                  </text>
                  <text x="20" y="166" fontSize="11" fontWeight="700" fill="#252B42">★ 5.0 (24 reviews)</text>
                </g>

                {/* Right Student Card (Design Mentor) */}
                <g transform="translate(332, 95)">
                  <rect width="152" height="190" rx="24" fill="#FFFFFF" />
                  <rect x="16" y="16" width="120" height="58" rx="16" fill="url(#cardOrange)" />
                  <circle cx="44" cy="45" r="16" fill="#FFFFFF" fillOpacity="0.25" />
                  <text x="44" y="50" textAnchor="middle" fontSize="15" fontWeight="700" fill="#FFFFFF">AP</text>
                  <text x="72" y="42" fontSize="12" fontWeight="700" fill="#FFFFFF">Ananya</text>
                  <text x="72" y="57" fontSize="10" fill="#FFFFFF" fillOpacity="0.9">Teaches UI/UX</text>
                  <rect x="16" y="88" width="120" height="14" rx="7" fill="#FAF9F6" />
                  <rect x="16" y="88" width="106" height="14" rx="7" fill="#58B8F5" fillOpacity="0.22" />
                  <text x="24" y="99" fontSize="9" fontWeight="600" fill="#1F88CE">60 min • Figma Lab</text>
                  <rect x="16" y="114" width="120" height="24" rx="10" fill="#7C5CFC" fillOpacity="0.12" />
                  <text x="76" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="#7C5CFC">
                    Booked for 2 Credits
                  </text>
                  <text x="20" y="166" fontSize="11" fontWeight="700" fill="#252B42">★ 5.0 (19 reviews)</text>
                </g>
              </svg>

              {/* Floating Micro-Badge */}
              <div className="animate-float-slow -bottom-4 left-6 mt-4 flex items-center justify-between rounded-2xl border border-[#54CBA5]/30 bg-white px-4 py-3 shadow-lg sm:absolute sm:mt-0 sm:w-72">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#54CBA5]/15 text-[#1E9A74]">
                    <Repeat2 className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-[#252B42]">
                      Time-Banked Exchange
                    </p>
                    <p className="text-[11px] text-[#252B42]/55">
                      60 min Python = 2 credits for Design
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Platform Statistics */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-8">
        <div className="grid grid-cols-2 gap-4 rounded-[26px] border border-[#252B42]/6 bg-white p-6 shadow-sm sm:grid-cols-4 sm:p-8">
          <div className="text-center">
            <p className="font-display text-3xl font-extrabold text-[#7C5CFC]">
              {enrichedOffers.length}+
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#252B42]/55">
              Live Skill Offers
            </p>
          </div>
          <div className="text-center">
            <p className="font-display text-3xl font-extrabold text-[#58B8F5]">
              10
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#252B42]/55">
              Skill Categories
            </p>
          </div>
          <div className="text-center">
            <p className="font-display text-3xl font-extrabold text-[#54CBA5]">
              {totalCreditsCirculated}+
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#252B42]/55">
              Credits Exchanged
            </p>
          </div>
          <div className="text-center">
            <p className="font-display text-3xl font-extrabold text-[#FFAA5C]">
              {completedCount + 42}+
            </p>
            <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-[#252B42]/55">
              Sessions Completed
            </p>
          </div>
        </div>
      </section>

      {/* How SkillSwap Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-[#7C5CFC]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#7C5CFC]">
            Simple 3-Step Flow
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#252B42] sm:text-4xl">
            How SkillSwap Works
          </h2>
          <p className="mt-3 text-base text-[#252B42]/65">
            Turn what you already know into credits that unlock any skill across campus.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {[
            {
              step: '01',
              title: 'Share your skills.',
              desc: 'Create a 30 or 60-minute skill offer in Python, Figma, Math, English, Music, or anything you love.',
              icon: BookOpenCheck,
              color: 'from-[#7C5CFC] to-[#58B8F5]',
              bg: 'bg-[#7C5CFC]/8',
            },
            {
              step: '02',
              title: 'Teach and earn credits.',
              desc: 'Host a peer session for a fellow student. Once completed, your Credit Wallet is credited automatically.',
              icon: Coins,
              color: 'from-[#54CBA5] to-[#58B8F5]',
              bg: 'bg-[#54CBA5]/10',
            },
            {
              step: '03',
              title: 'Spend credits to learn something new.',
              desc: 'Browse the marketplace, pick an open 7-day slot, and learn a new discipline without spending a rupee or dollar.',
              icon: Repeat2,
              color: 'from-[#FFAA5C] to-[#7C5CFC]',
              bg: 'bg-[#FFAA5C]/15',
            },
          ].map(({ step, title, desc, icon: Icon, color, bg }) => (
            <div
              key={step}
              className="group relative rounded-[24px] border border-[#252B42]/6 bg-white p-7 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-[#7C5CFC]/8"
            >
              <div className="mb-5 flex items-center justify-between">
                <div
                  className={`flex h-13 w-13 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-md`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <span className={`rounded-xl px-3 py-1 font-display text-sm font-extrabold text-[#252B42]/70 ${bg}`}>
                  Step {step}
                </span>
              </div>
              <h3 className="font-display text-xl font-bold text-[#252B42]">
                {title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#252B42]/65">
                {desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Skills */}
      <section id="featured-skills" className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="rounded-full bg-[#58B8F5]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1F88CE]">
              Live Marketplace Preview
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold text-[#252B42]">
              Featured Student Skills
            </h2>
          </div>
          <Link
            to="/explore"
            className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-2.5 text-sm font-bold text-[#7C5CFC] shadow-sm ring-1 ring-[#7C5CFC]/20 transition hover:bg-[#7C5CFC] hover:text-white"
          >
            View All {enrichedOffers.length} Offers
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredOffers.map((offer) => (
            <SkillCard
              key={offer.id}
              offer={offer}
              currentMemberId={currentMember.id}
            />
          ))}
        </div>
      </section>

      {/* Why Choose SkillSwap */}
      <section id="why-skillswap" className="mx-auto max-w-7xl px-4 py-16 sm:px-8">
        <div className="rounded-[28px] bg-gradient-to-br from-[#7C5CFC] via-[#6D56F5] to-[#58B8F5] p-8 text-white shadow-xl shadow-[#7C5CFC]/20 sm:p-12">
          <div className="max-w-2xl">
            <span className="rounded-full bg-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Built Like a Real EdTech Platform
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
              Why Students Choose SkillSwap
            </h2>
            <p className="mt-3 text-base text-white/85">
              Fair time-banking, ironclad credit accounting, and zero financial barriers.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: ShieldCheck,
                title: 'Verified Credit Ledger',
                desc: 'Every booking, earning, and cancellation refund is permanently logged with running balances.',
              },
              {
                icon: Clock,
                title: 'Conflict-Free Scheduling',
                desc: 'Smart 7-day slot booking prevents overlapping sessions, double bookings, and past slots.',
              },
              {
                icon: Users,
                title: '1-on-1 Peer Mentorship',
                desc: 'Learn directly from relatable classmates who just mastered the exact topics you need.',
              },
              {
                icon: Award,
                title: 'Fair Cancellation Policy',
                desc: '100% credit refund 2+ hours before a session, and 50% protection for last-minute changes.',
              },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="rounded-[22px] border border-white/20 bg-white/12 p-5 backdrop-blur-md"
              >
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-white/20">
                  <Icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="font-display text-base font-bold">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-white/80">
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="rounded-full bg-[#54CBA5]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1E9A74]">
            Student Stories
          </span>
          <h2 className="mt-3 font-display text-3xl font-extrabold text-[#252B42]">
            Loved by Peer Mentors & Learners
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm"
            >
              <div>
                <div className="mb-4 flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="h-4 w-4 fill-[#FFAA5C] text-[#FFAA5C]" />
                  ))}
                </div>
                <p className="text-sm leading-relaxed text-[#252B42]/80">
                  "{t.quote}"
                </p>
              </div>
              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <Avatar
                  member={{ initials: t.initials, avatarGradient: t.gradient, name: t.name }}
                  size="sm"
                />
                <div>
                  <p className="text-sm font-bold text-[#252B42]">{t.name}</p>
                  <p className="text-xs text-[#252B42]/55">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 border-t border-[#252B42]/8 bg-white px-4 py-12 sm:px-8">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C5CFC] to-[#58B8F5] text-white">
                <Sparkles className="h-4.5 w-4.5" />
              </div>
              <span className="font-display text-lg font-extrabold text-[#252B42]">
                Skill<span className="text-[#7C5CFC]">Swap</span>
              </span>
            </div>
            <p className="mt-2 max-w-sm text-sm text-[#252B42]/60">
              Everyone knows something. Everyone wants to learn something. SkillSwap connects them.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm font-semibold text-[#252B42]/70">
            <Link to="/dashboard" className="hover:text-[#7C5CFC]">
              Dashboard
            </Link>
            <Link to="/explore" className="hover:text-[#7C5CFC]">
              Explore Skills
            </Link>
            <Link to="/sessions" className="hover:text-[#7C5CFC]">
              My Sessions
            </Link>
            <Link to="/offers" className="hover:text-[#7C5CFC]">
              My Offers
            </Link>
            <Link to="/wallet" className="hover:text-[#7C5CFC]">
              Credit Wallet
            </Link>
            <button
              type="button"
              onClick={resetDemoData}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-bold text-[#252B42]/75 transition hover:border-[#7C5CFC]/40 hover:text-[#7C5CFC]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Demo Data
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

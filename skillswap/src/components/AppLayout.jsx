import React, { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Compass,
  CalendarClock,
  Presentation,
  Wallet,
  UserCircle2,
  Settings,
  Menu,
  X,
  Coins,
  Sparkles,
  ArrowLeft,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { DemoMemberSelector } from './DemoMemberSelector';
import { AnimatedCounter } from './AnimatedCounter';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore Skills', icon: Compass },
  { to: '/sessions', label: 'My Sessions', icon: CalendarClock },
  { to: '/offers', label: 'My Offers', icon: Presentation },
  { to: '/wallet', label: 'Credit Wallet', icon: Wallet },
  { to: '/profile', label: 'Profile', icon: UserCircle2 },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { currentMember, getMemberWalletStats, state } = useSkillSwap();
  const location = useLocation();

  const wallet = getMemberWalletStats(currentMember.id);
  const activeBookingsCount = state.bookings.filter(
    (b) =>
      (b.learnerId === currentMember.id || b.mentorId === currentMember.id) &&
      b.status === 'Booked'
  ).length;

  const currentNav = NAV_ITEMS.find((item) =>
    location.pathname.startsWith(item.to)
  );
  const pageTitle = currentNav?.label || 'Skill Details';

  return (
    <div className="flex min-h-screen bg-[#FAF9F6] text-[#252B42]">
      {/* Desktop Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-68 shrink-0 flex-col justify-between border-r border-[#252B42]/7 bg-white/85 px-4 py-6 backdrop-blur-md lg:flex">
        <div>
          <Link to="/" className="mb-8 flex items-center gap-3 px-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7C5CFC] to-[#58B8F5] text-white shadow-md shadow-[#7C5CFC]/25">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <span className="font-display text-xl font-extrabold tracking-tight text-[#252B42]">
                Skill<span className="text-[#7C5CFC]">Swap</span>
              </span>
              <p className="text-[11px] font-medium text-[#252B42]/50">
                Learn Together, Grow Together
              </p>
            </div>
          </Link>

          <nav className="space-y-1.5" aria-label="Main navigation">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `group flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#7C5CFC] text-white shadow-md shadow-[#7C5CFC]/25'
                      : 'text-[#252B42]/70 hover:bg-[#FAF9F6] hover:text-[#252B42]'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110 ${
                          isActive ? 'text-white' : 'text-[#7C5CFC]'
                        }`}
                      />
                      {label}
                    </span>
                    {to === '/sessions' && activeBookingsCount > 0 && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                          isActive
                            ? 'bg-white/25 text-white'
                            : 'bg-[#FFAA5C]/20 text-[#C8640A]'
                        }`}
                      >
                        {activeBookingsCount}
                      </span>
                    )}
                  </>
                )}
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom Credit Card + Home link */}
        <div className="space-y-3">
          <div className="rounded-[20px] bg-gradient-to-br from-[#7C5CFC]/12 via-[#58B8F5]/10 to-[#54CBA5]/12 p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#252B42]/70">
                Credit Balance
              </span>
              <Coins className="h-4 w-4 text-[#7C5CFC]" />
            </div>
            <p className="mt-1 font-display text-2xl font-extrabold text-[#252B42]">
              <AnimatedCounter value={wallet.balance} />{' '}
              <span className="text-xs font-semibold text-[#252B42]/55">credits</span>
            </p>
            <Link
              to="/offers"
              className="mt-3 inline-flex w-full items-center justify-center rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#7C5CFC] shadow-xs transition hover:bg-[#7C5CFC] hover:text-white"
            >
              + Teach to Earn Credits
            </Link>
          </div>

          <Link
            to="/"
            className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[#252B42]/55 transition hover:bg-[#FAF9F6] hover:text-[#252B42]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Landing Page
          </Link>
        </div>
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex lg:hidden"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-[#252B42]/40 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-10 flex w-72 flex-col justify-between bg-white p-5 shadow-2xl">
            <div>
              <div className="mb-6 flex items-center justify-between">
                <Link
                  to="/"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#7C5CFC] to-[#58B8F5] text-white">
                    <Sparkles className="h-4.5 w-4.5" />
                  </div>
                  <span className="font-display text-lg font-extrabold text-[#252B42]">
                    Skill<span className="text-[#7C5CFC]">Swap</span>
                  </span>
                </Link>
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl p-2 text-[#252B42]/60 hover:bg-slate-100"
                  aria-label="Close navigation menu"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav className="space-y-1.5">
                {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
                  <NavLink
                    key={to}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-center justify-between rounded-2xl px-3.5 py-2.5 text-sm font-semibold transition ${
                        isActive
                          ? 'bg-[#7C5CFC] text-white shadow-sm'
                          : 'text-[#252B42]/75 hover:bg-[#FAF9F6]'
                      }`
                    }
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4.5 w-4.5" />
                      {label}
                    </span>
                    {to === '/sessions' && activeBookingsCount > 0 && (
                      <span className="rounded-full bg-[#FFAA5C]/25 px-2 py-0.5 text-[11px] font-bold text-[#C8640A]">
                        {activeBookingsCount}
                      </span>
                    )}
                  </NavLink>
                ))}
              </nav>
            </div>

            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-[#252B42]/70"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Landing Page
            </Link>
          </aside>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-[#252B42]/6 bg-[#FAF9F6]/85 px-4 py-3.5 backdrop-blur-md sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="rounded-xl border border-[#252B42]/10 bg-white p-2 text-[#252B42] shadow-xs transition hover:bg-slate-50 lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-display text-lg font-bold text-[#252B42] sm:text-xl">
                {pageTitle}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/wallet"
              className="hidden items-center gap-2 rounded-2xl border border-[#7C5CFC]/20 bg-white px-3.5 py-2 text-xs font-bold text-[#7C5CFC] shadow-xs transition hover:bg-[#7C5CFC]/5 md:inline-flex"
            >
              <Wallet className="h-4 w-4" />
              <span>
                <AnimatedCounter value={wallet.balance} /> Credits
              </span>
            </Link>
            <DemoMemberSelector />
          </div>
        </header>

        {/* Page Body */}
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-8 sm:py-8">
          <div key={location.pathname} className="animate-page-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

import React from 'react';
import { Link } from 'react-router-dom';
import {
  Coins,
  CheckCircle2,
  GraduationCap,
  BookOpen,
  Compass,
  PlusCircle,
  Wallet,
  CalendarClock,
  ArrowUpRight,
  ArrowDownLeft,
  RotateCcw,
  Clock,
  Sparkles,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { SkillCard } from '../components/SkillCard';
import { Avatar } from '../components/Avatar';
import { formatDateTime } from '../utils/dateUtils';

export function DashboardPage() {
  const {
    currentMember,
    state,
    enrichedOffers,
    getMemberWalletStats,
    getMemberLedgerWithBalance,
    getMemberById,
  } = useSkillSwap();

  const wallet = getMemberWalletStats(currentMember.id);
  const ledger = getMemberLedgerWithBalance(currentMember.id);

  const memberLearning = state.bookings.filter(
    (b) => b.learnerId === currentMember.id
  );
  const memberTeaching = state.bookings.filter(
    (b) => b.mentorId === currentMember.id
  );

  const completedLearning = memberLearning.filter(
    (b) => b.status === 'Completed'
  ).length;
  const completedTeaching = memberTeaching.filter(
    (b) => b.status === 'Completed'
  ).length;
  const totalSessionsCompleted = completedLearning + completedTeaching;

  const myOffersCount = state.offers.filter(
    (o) => o.mentorId === currentMember.id
  ).length;

  const upcomingSessions = state.bookings
    .filter(
      (b) =>
        (b.learnerId === currentMember.id || b.mentorId === currentMember.id) &&
        b.status === 'Booked'
    )
    .slice()
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime))
    .slice(0, 4);

  const recentTransactions = ledger.slice(0, 5);

  const recommendedOffers = enrichedOffers
    .filter((o) => o.mentorId !== currentMember.id && !o.isFullyBooked)
    .slice()
    .sort((a, b) => {
      const aMatch = currentMember.skillsLearn?.some((skill) =>
        a.title.toLowerCase().includes(skill.toLowerCase()) ||
        a.category.toLowerCase().includes(skill.toLowerCase())
      )
        ? 1
        : 0;
      const bMatch = currentMember.skillsLearn?.some((skill) =>
        b.title.toLowerCase().includes(skill.toLowerCase()) ||
        b.category.toLowerCase().includes(skill.toLowerCase())
      )
        ? 1
        : 0;
      if (aMatch !== bMatch) return bMatch - aMatch;
      return b.averageRating - a.averageRating;
    })
    .slice(0, 3);

  const maxBar = Math.max(
    wallet.startingCredits,
    wallet.totalEarned,
    wallet.totalSpent,
    wallet.balance,
    1
  );

  return (
    <div className="space-y-8">
      {/* Welcome Banner + Quick Actions */}
      <section className="relative overflow-hidden rounded-[26px] border border-[#7C5CFC]/15 bg-gradient-to-r from-[#7C5CFC]/10 via-[#58B8F5]/10 to-[#54CBA5]/12 p-6 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="flex items-center gap-4">
            <Avatar member={currentMember} size="lg" />
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-bold text-[#7C5CFC]">
                <Sparkles className="h-3.5 w-3.5" />
                Student Member Dashboard
              </div>
              <h2 className="mt-2 font-display text-2xl font-extrabold text-[#252B42] sm:text-3xl">
                Welcome back, {currentMember.shortName}! 👋
              </h2>
              <p className="mt-1 text-sm text-[#252B42]/70">
                {currentMember.tagline} • {currentMember.university}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              to="/explore"
              className="inline-flex items-center gap-2 rounded-2xl bg-[#7C5CFC] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#7C5CFC]/25 transition hover:bg-[#6A48F5] active:scale-[0.98]"
            >
              <Compass className="h-4 w-4" />
              Explore Skills
            </Link>
            <Link
              to="/offers"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-2.5 text-sm font-bold text-[#252B42] shadow-xs ring-1 ring-[#252B42]/10 transition hover:border-[#7C5CFC] hover:text-[#7C5CFC] active:scale-[0.98]"
            >
              <PlusCircle className="h-4 w-4 text-[#54CBA5]" />
              Create Offer
            </Link>
            <Link
              to="/wallet"
              className="inline-flex items-center gap-2 rounded-2xl bg-white px-4 py-2.5 text-sm font-bold text-[#252B42] shadow-xs ring-1 ring-[#252B42]/10 transition hover:text-[#7C5CFC] active:scale-[0.98]"
            >
              <Wallet className="h-4 w-4 text-[#FFAA5C]" />
              Wallet
            </Link>
          </div>
        </div>
      </section>

      {/* Stat Cards */}
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-[22px] border border-[#7C5CFC]/15 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#252B42]/55">
              Credit Balance
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#7C5CFC]/12 text-[#7C5CFC]">
              <Coins className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#252B42]">
            <AnimatedCounter value={wallet.balance} />
          </p>
          <p className="mt-1 text-xs font-medium text-[#252B42]/55">
            Started with {wallet.startingCredits} • {wallet.totalEarned} earned
          </p>
        </div>

        <div className="rounded-[22px] border border-[#54CBA5]/25 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#252B42]/55">
              Sessions Completed
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#54CBA5]/15 text-[#1E9A74]">
              <CheckCircle2 className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#252B42]">
            <AnimatedCounter value={totalSessionsCompleted} />
          </p>
          <p className="mt-1 text-xs font-medium text-[#252B42]/55">
            {completedTeaching} taught • {completedLearning} learned
          </p>
        </div>

        <div className="rounded-[22px] border border-[#FFAA5C]/25 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#252B42]/55">
              Skills Taught
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFAA5C]/20 text-[#C8640A]">
              <GraduationCap className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#252B42]">
            <AnimatedCounter value={myOffersCount} />
          </p>
          <p className="mt-1 text-xs font-medium text-[#252B42]/55">
            Active marketplace offers published
          </p>
        </div>

        <div className="rounded-[22px] border border-[#58B8F5]/25 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#252B42]/55">
              Skills Learned
            </span>
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#58B8F5]/15 text-[#1F88CE]">
              <BookOpen className="h-5 w-5" />
            </div>
          </div>
          <p className="mt-3 font-display text-3xl font-extrabold text-[#252B42]">
            <AnimatedCounter value={completedLearning} />
          </p>
          <p className="mt-1 text-xs font-medium text-[#252B42]/55">
            {memberLearning.filter((b) => b.status === 'Booked').length} upcoming active bookings
          </p>
        </div>
      </section>

      {/* Credit Visualization + Upcoming Sessions */}
      <section className="grid gap-6 lg:grid-cols-12">
        {/* Credit Flow Chart */}
        <div className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm lg:col-span-5">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-[#252B42]">
                Credit Ledger Overview
              </h3>
              <p className="text-xs text-[#252B42]/55">
                Live breakdown from verified transactions
              </p>
            </div>
            <Link
              to="/wallet"
              className="text-xs font-bold text-[#7C5CFC] hover:underline"
            >
              Full Ledger →
            </Link>
          </div>

          <div className="mt-6 space-y-4">
            {[
              {
                label: 'Current Balance',
                value: wallet.balance,
                barColor: 'bg-gradient-to-r from-[#7C5CFC] to-[#58B8F5]',
                textColor: 'text-[#7C5CFC]',
              },
              {
                label: 'Starting Credits',
                value: wallet.startingCredits,
                barColor: 'bg-slate-300',
                textColor: 'text-[#252B42]',
              },
              {
                label: 'Credits Earned',
                value: wallet.totalEarned,
                barColor: 'bg-[#54CBA5]',
                textColor: 'text-[#1E9A74]',
              },
              {
                label: 'Credits Spent',
                value: wallet.totalSpent,
                barColor: 'bg-rose-400',
                textColor: 'text-rose-600',
              },
              {
                label: 'Refunds Received',
                value: wallet.totalRefunded,
                barColor: 'bg-[#58B8F5]',
                textColor: 'text-[#1F88CE]',
              },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-1.5 flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#252B42]/75">{item.label}</span>
                  <span className={`font-bold ${item.textColor}`}>
                    {item.value} credits
                  </span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#FAF9F6]">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${item.barColor}`}
                    style={{
                      width: `${Math.max((item.value / maxBar) * 100, item.value > 0 ? 8 : 0)}%`,
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Sessions */}
        <div className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm lg:col-span-7">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-[#252B42]">
                Upcoming Sessions
              </h3>
              <p className="text-xs text-[#252B42]/55">
                Your booked learning and teaching schedule
              </p>
            </div>
            <Link
              to="/sessions"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#7C5CFC] hover:underline"
            >
              <CalendarClock className="h-3.5 w-3.5" />
              Manage All →
            </Link>
          </div>

          {upcomingSessions.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FAF9F6] px-6 py-10 text-center">
              <CalendarClock className="h-9 w-9 text-[#7C5CFC]/50" />
              <p className="mt-3 text-sm font-bold text-[#252B42]">
                No upcoming sessions scheduled
              </p>
              <p className="mt-1 text-xs text-[#252B42]/60">
                Browse the marketplace to book your next peer learning session!
              </p>
              <Link
                to="/explore"
                className="mt-4 rounded-xl bg-[#7C5CFC] px-4 py-2 text-xs font-bold text-white"
              >
                Explore Skills
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcomingSessions.map((session) => {
                const isMentor = session.mentorId === currentMember.id;
                const peer = getMemberById(
                  isMentor ? session.learnerId : session.mentorId
                );
                return (
                  <div
                    key={session.id}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#252B42]/6 bg-[#FAF9F6] p-4 transition hover:border-[#7C5CFC]/25"
                  >
                    <div className="flex items-center gap-3">
                      <Avatar member={peer} size="sm" />
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                              isMentor
                                ? 'bg-[#54CBA5]/15 text-[#1E9A74]'
                                : 'bg-[#7C5CFC]/12 text-[#7C5CFC]'
                            }`}
                          >
                            {isMentor ? 'Teaching' : 'Learning'}
                          </span>
                          <span className="text-[11px] font-semibold text-[#252B42]/45">
                            {session.id}
                          </span>
                        </div>
                        <p className="mt-0.5 text-sm font-bold text-[#252B42]">
                          {session.skillTitle}
                        </p>
                        <p className="text-xs text-[#252B42]/60">
                          {isMentor ? 'Learner' : 'Mentor'}: {peer?.name} •{' '}
                          <Clock className="inline h-3 w-3" />{' '}
                          {formatDateTime(session.startTime)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <span className="rounded-xl bg-white px-3 py-1.5 text-xs font-bold text-[#7C5CFC] shadow-xs">
                        {session.credits} cr
                      </span>
                      <Link
                        to="/sessions"
                        className="rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-[#252B42] ring-1 ring-slate-200 transition hover:bg-[#7C5CFC] hover:text-white"
                      >
                        Open
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Recent Transactions */}
      <section className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-[#252B42]">
              Recent Credit Transactions
            </h3>
            <p className="text-xs text-[#252B42]/55">
              Immutable ledger entries for {currentMember.shortName}
            </p>
          </div>
          <Link
            to="/wallet"
            className="text-xs font-bold text-[#7C5CFC] hover:underline"
          >
            View All Transactions →
          </Link>
        </div>

        {recentTransactions.length === 0 ? (
          <div className="rounded-2xl bg-[#FAF9F6] px-6 py-8 text-center">
            <p className="text-sm font-semibold text-[#252B42]">
              No transactions yet — you have {wallet.startingCredits} starting credits ready to spend!
            </p>
            <p className="mt-1 text-xs text-[#252B42]/55">
              Book a session or mark one of your teaching sessions completed to see live ledger entries.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {recentTransactions.map((tx) => {
              const isEarn = tx.type === 'Earning';
              const isRefund = tx.type === 'Refund';
              const Icon = isEarn
                ? ArrowDownLeft
                : isRefund
                  ? RotateCcw
                  : ArrowUpRight;
              const badgeColor = isEarn
                ? 'bg-[#54CBA5]/15 text-[#1E9A74]'
                : isRefund
                  ? 'bg-[#58B8F5]/15 text-[#1F88CE]'
                  : 'bg-rose-100 text-rose-600';
              const amountColor = isEarn
                ? 'text-[#1E9A74]'
                : isRefund
                  ? 'text-[#1F88CE]'
                  : 'text-rose-600';

              return (
                <div
                  key={tx.id}
                  className="flex flex-wrap items-center justify-between gap-3 py-3.5"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`flex h-9 w-9 items-center justify-center rounded-xl ${badgeColor}`}
                    >
                      <Icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#252B42]">
                        {tx.description}
                      </p>
                      <p className="text-xs text-[#252B42]/50">
                        {tx.id} • {tx.bookingId} • {formatDateTime(tx.createdAt)}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-extrabold ${amountColor}`}>
                      {tx.amount > 0 ? `+${tx.amount}` : tx.amount} credits
                    </p>
                    <p className="text-[11px] font-medium text-[#252B42]/45">
                      Balance: {tx.balanceAfter}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Recommended Skills */}
      <section>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-display text-xl font-bold text-[#252B42]">
              Recommended for {currentMember.shortName}
            </h3>
            <p className="text-xs text-[#252B42]/55">
              Matched to your learning goals:{' '}
              {currentMember.skillsLearn?.join(', ') || 'All skills'}
            </p>
          </div>
          <Link
            to="/explore"
            className="text-xs font-bold text-[#7C5CFC] hover:underline"
          >
            Browse Marketplace →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {recommendedOffers.map((offer) => (
            <SkillCard
              key={offer.id}
              offer={offer}
              currentMemberId={currentMember.id}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

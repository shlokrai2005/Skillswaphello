import React, { useMemo, useState } from 'react';
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  RotateCcw,
  ShieldCheck,
  Coins,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { formatDateTime } from '../utils/dateUtils';

export function WalletPage() {
  const { currentMember, getMemberWalletStats, getMemberLedgerWithBalance } =
    useSkillSwap();
  const [filterType, setFilterType] = useState('All');

  const wallet = getMemberWalletStats(currentMember.id);
  const ledger = getMemberLedgerWithBalance(currentMember.id);

  const filteredLedger = useMemo(() => {
    if (filterType === 'All') return ledger;
    return ledger.filter((t) => t.type === filterType);
  }, [ledger, filterType]);

  return (
    <div className="space-y-6">
      {/* Top Wallet Hero */}
      <section className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#7C5CFC] via-[#6B54F5] to-[#58B8F5] p-6 text-white shadow-xl shadow-[#7C5CFC]/20 sm:p-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/18 px-3.5 py-1 text-xs font-bold">
              <Wallet className="h-3.5 w-3.5" />
              {currentMember.name}'s Credit Wallet
            </div>
            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-5xl font-extrabold tracking-tight">
                <AnimatedCounter value={wallet.balance} />
              </span>
              <span className="text-lg font-semibold text-white/85">
                Credits Available
              </span>
            </div>
            <p className="mt-2 inline-flex items-center gap-2 rounded-xl bg-white/15 px-3 py-1.5 text-xs font-medium text-white/95">
              <ShieldCheck className="h-4 w-4 text-[#54CBA5]" />
              Ledger Audit: Starting ({wallet.startingCredits}) + Net Transactions (
              {wallet.netLedger >= 0 ? `+${wallet.netLedger}` : wallet.netLedger}) ={' '}
              <strong>{wallet.balance} credits</strong>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-2">
            <div className="rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                Starting Credits
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold">
                {wallet.startingCredits}
              </p>
            </div>
            <div className="rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                Total Earned
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#A8F3D8]">
                +{wallet.totalEarned}
              </p>
            </div>
            <div className="rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                Total Spent
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#FFD2C8]">
                -{wallet.totalSpent}
              </p>
            </div>
            <div className="rounded-2xl bg-white/15 p-3.5 backdrop-blur-sm">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-white/75">
                Total Refunded
              </p>
              <p className="mt-1 font-display text-2xl font-extrabold text-[#C2E7FF]">
                +{wallet.totalRefunded}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Transaction History */}
      <section className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-bold text-[#252B42]">
              Complete Transaction Ledger
            </h2>
            <p className="text-xs text-[#252B42]/55">
              Every booking, refund, and teaching earning is permanently recorded
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {['All', 'Earning', 'Booking', 'Refund'].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setFilterType(type)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                  filterType === type
                    ? 'bg-[#7C5CFC] text-white shadow-xs'
                    : 'bg-[#FAF9F6] text-[#252B42]/70 hover:bg-slate-200/70'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {filteredLedger.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl bg-[#FAF9F6] px-6 py-12 text-center">
            <Coins className="h-10 w-10 text-[#7C5CFC]/45" />
            <p className="mt-3 text-sm font-bold text-[#252B42]">
              No {filterType === 'All' ? '' : `${filterType.toLowerCase()} `}
              transactions yet
            </p>
            <p className="mt-1 text-xs text-[#252B42]/60">
              {currentMember.shortName} currently holds {wallet.balance} credits (including {wallet.startingCredits} starting credits).
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-100 text-[11px] font-bold uppercase tracking-wider text-[#252B42]/50">
                  <th className="pb-3 pr-4">Transaction ID</th>
                  <th className="pb-3 pr-4">Date & Time</th>
                  <th className="pb-3 pr-4">Type</th>
                  <th className="pb-3 pr-4">Details</th>
                  <th className="pb-3 pr-4">Booking ID</th>
                  <th className="pb-3 pr-4 text-right">Amount</th>
                  <th className="pb-3 text-right">Updated Balance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {filteredLedger.map((tx) => {
                  const isEarn = tx.type === 'Earning';
                  const isRefund = tx.type === 'Refund';
                  const Icon = isEarn
                    ? ArrowDownLeft
                    : isRefund
                      ? RotateCcw
                      : ArrowUpRight;
                  const pillCls = isEarn
                    ? 'bg-[#54CBA5]/15 text-[#1E9A74]'
                    : isRefund
                      ? 'bg-[#58B8F5]/15 text-[#1F88CE]'
                      : 'bg-rose-100 text-rose-600';
                  const amtCls = isEarn
                    ? 'text-[#1E9A74]'
                    : isRefund
                      ? 'text-[#1F88CE]'
                      : 'text-rose-600';

                  return (
                    <tr key={tx.id} className="transition hover:bg-[#FAF9F6]/70">
                      <td className="py-3.5 pr-4 font-mono text-xs font-bold text-[#252B42]">
                        {tx.id}
                      </td>
                      <td className="py-3.5 pr-4 text-xs text-[#252B42]/65">
                        {formatDateTime(tx.createdAt)}
                      </td>
                      <td className="py-3.5 pr-4">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${pillCls}`}
                        >
                          <Icon className="h-3.5 w-3.5" />
                          {tx.type}
                        </span>
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-medium text-[#252B42]/85">
                        {tx.description}
                      </td>
                      <td className="py-3.5 pr-4 font-mono text-xs font-semibold text-[#7C5CFC]">
                        {tx.bookingId}
                      </td>
                      <td className={`py-3.5 pr-4 text-right font-extrabold ${amtCls}`}>
                        {tx.amount > 0 ? `+${tx.amount}` : tx.amount}
                      </td>
                      <td className="py-3.5 text-right font-display font-bold text-[#252B42]">
                        {tx.balanceAfter} cr
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

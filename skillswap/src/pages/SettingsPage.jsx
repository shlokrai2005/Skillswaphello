import React, { useState } from 'react';
import {
  Bell,
  Database,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { Modal } from '../components/Modal';

export function SettingsPage() {
  const { state, updateSettings, resetDemoData } = useSkillSwap();
  const [confirmReset, setConfirmReset] = useState(false);

  const handleReset = () => {
    resetDemoData();
    setConfirmReset(false);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* Notification & UI Preferences */}
      <section className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#7C5CFC]/12 text-[#7C5CFC]">
            <Bell className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#252B42]">
              Platform Preferences
            </h2>
            <p className="text-xs text-[#252B42]/55">
              Stored automatically in your browser LocalStorage
            </p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {[
            {
              key: 'sessionReminders',
              title: 'Upcoming Session Reminders',
              desc: 'Show badges and notifications for sessions starting within 2 hours.',
            },
            {
              key: 'emailDigest',
              title: 'Weekly SkillSwap Digest',
              desc: 'Receive a summary of new student offers matching your learning goals.',
            },
          ].map((item) => {
            const checked = Boolean(state.settings?.[item.key]);
            return (
              <div
                key={item.key}
                className="flex items-center justify-between gap-4 py-4"
              >
                <div>
                  <p className="text-sm font-bold text-[#252B42]">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#252B42]/60">{item.desc}</p>
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={checked}
                  onClick={() => updateSettings({ [item.key]: !checked })}
                  className={`relative h-7 w-12 shrink-0 rounded-full transition-colors ${
                    checked ? 'bg-[#7C5CFC]' : 'bg-slate-200'
                  }`}
                >
                  <span
                    className={`absolute top-1 left-1 h-5 w-5 rounded-full bg-white shadow-xs transition-transform ${
                      checked ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* LocalStorage & Demo Reset */}
      <section className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#54CBA5]/15 text-[#1E9A74]">
            <Database className="h-5 w-5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#252B42]">
              Persistence & Demo Controls
            </h2>
            <p className="text-xs text-[#252B42]/55">
              All bookings, offers, reviews, and wallet ledger entries survive page refresh
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-[#FAF9F6] p-3.5 text-center">
            <p className="font-display text-2xl font-extrabold text-[#7C5CFC]">
              {state.members.length}
            </p>
            <p className="text-[11px] font-semibold text-[#252B42]/60">
              Members
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF9F6] p-3.5 text-center">
            <p className="font-display text-2xl font-extrabold text-[#58B8F5]">
              {state.offers.length}
            </p>
            <p className="text-[11px] font-semibold text-[#252B42]/60">
              Skill Offers
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF9F6] p-3.5 text-center">
            <p className="font-display text-2xl font-extrabold text-[#54CBA5]">
              {state.bookings.length}
            </p>
            <p className="text-[11px] font-semibold text-[#252B42]/60">
              Bookings
            </p>
          </div>
          <div className="rounded-2xl bg-[#FAF9F6] p-3.5 text-center">
            <p className="font-display text-2xl font-extrabold text-[#FFAA5C]">
              {state.transactions.length}
            </p>
            <p className="text-[11px] font-semibold text-[#252B42]/60">
              Ledger Txns
            </p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#FFAA5C]/30 bg-[#FFAA5C]/10 p-4">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#B95B0A]" />
            <div>
              <p className="text-sm font-bold text-[#252B42]">
                Reset Demo Data
              </p>
              <p className="text-xs text-[#252B42]/65">
                Restore all 4 demo members to 10 starting credits, refresh 7-day slots, and clear test bookings.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-2 rounded-xl bg-[#252B42] px-4 py-2.5 text-xs font-bold text-white transition hover:bg-[#384061] active:scale-[0.98]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Data
          </button>
        </div>
      </section>

      <Modal
        isOpen={confirmReset}
        onClose={() => setConfirmReset(false)}
        title="Reset Demo Data?"
        subtitle="This will restore the initial SkillSwap marketplace state."
      >
        <div className="space-y-4">
          <div className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-800">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>
              Any custom offers, bookings, reviews, and wallet transactions you created in this browser will be reset back to fresh defaults.
            </span>
          </div>
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setConfirmReset(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-[#252B42]/75"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="rounded-xl bg-rose-600 px-5 py-2 text-xs font-bold text-white hover:bg-rose-700"
            >
              Yes, Reset Everything
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { ChevronDown, Check, Coins, Users } from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { Avatar } from './Avatar';

export function DemoMemberSelector({ compact = false }) {
  const { demoMembers, currentMember, getMemberWalletStats, switchDemoMember } =
    useSkillSwap();
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const currentWallet = getMemberWalletStats(currentMember.id);

  return (
    <div className="relative" ref={containerRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="flex items-center gap-2.5 rounded-2xl border border-[#252B42]/10 bg-white/90 px-3 py-1.5 shadow-xs backdrop-blur-sm transition hover:border-[#7C5CFC]/40 hover:shadow-md active:scale-[0.99]"
        aria-expanded={open}
        aria-haspopup="listbox"
      >
        <Avatar member={currentMember} size="sm" />
        <div className="hidden text-left sm:block">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-bold text-[#252B42]">
              {currentMember.shortName}
            </span>
            <span className="rounded-full bg-[#7C5CFC]/10 px-1.5 py-0.5 text-[10px] font-semibold text-[#7C5CFC]">
              Demo
            </span>
          </div>
          {!compact && (
            <p className="max-w-[140px] truncate text-[11px] text-[#252B42]/55">
              {currentMember.tagline}
            </p>
          )}
        </div>
        <div className="flex items-center gap-1 rounded-xl bg-[#54CBA5]/15 px-2 py-1 text-xs font-bold text-[#1E9A74]">
          <Coins className="h-3.5 w-3.5" />
          <span>{currentWallet.balance}</span>
        </div>
        <ChevronDown
          className={`h-4 w-4 text-[#252B42]/50 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div
          className="animate-modal-pop absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-[22px] border border-[#252B42]/10 bg-white p-2 shadow-2xl shadow-[#252B42]/15"
          role="listbox"
        >
          <div className="mb-1.5 flex items-center justify-between px-3 py-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#252B42]/50">
              <Users className="h-3.5 w-3.5 text-[#7C5CFC]" />
              Switch Demo Member
            </span>
            <span className="text-[11px] font-medium text-[#252B42]/45">
              No login needed
            </span>
          </div>
          <div className="space-y-1">
            {demoMembers.map((member) => {
              const isSelected = member.id === currentMember.id;
              const wallet = getMemberWalletStats(member.id);
              return (
                <button
                  key={member.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    switchDemoMember(member.id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition ${
                    isSelected
                      ? 'bg-[#7C5CFC]/10 ring-1 ring-[#7C5CFC]/30'
                      : 'hover:bg-[#FAF9F6]'
                  }`}
                >
                  <Avatar member={member} size="sm" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#252B42]">
                      {member.shortName}{' '}
                      <span className="font-normal text-[#252B42]/55">
                        – {member.tagline.replace(' Mentor', '')}
                      </span>
                    </p>
                    <p className="mt-0.5 text-xs text-[#252B42]/55">
                      Wallet: <strong className="text-[#1E9A74]">{wallet.balance} credits</strong>
                    </p>
                  </div>
                  {isSelected && (
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7C5CFC] text-white">
                      <Check className="h-3.5 w-3.5" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

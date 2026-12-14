import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, Coins, Star, CalendarCheck2, Sparkles, Lock } from 'lucide-react';
import { CATEGORY_META } from '../data/seedData';
import { Avatar } from './Avatar';

const LEVEL_STYLES = {
  Beginner: 'bg-[#54CBA5]/15 text-[#1E9A74]',
  Intermediate: 'bg-[#58B8F5]/15 text-[#1F88CE]',
  Advanced: 'bg-[#FFAA5C]/20 text-[#C8640A]',
};

export function SkillCard({ offer, currentMemberId }) {
  const catMeta = CATEGORY_META[offer.category] || {
    emoji: '✨',
    bg: 'bg-[#7C5CFC]/10',
    text: 'text-[#7C5CFC]',
  };
  const isOwnOffer = offer.mentorId === currentMemberId;
  const isFullyBooked = offer.isFullyBooked;
  const levelBadge = LEVEL_STYLES[offer.level] || LEVEL_STYLES.Beginner;

  return (
    <div className="group relative flex flex-col justify-between rounded-[22px] border border-[#252B42]/6 bg-white p-5 shadow-sm shadow-[#252B42]/4 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#7C5CFC]/25 hover:shadow-xl hover:shadow-[#7C5CFC]/10">
      <div>
        {/* Top Row: Category + Level */}
        <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${catMeta.bg} ${catMeta.text}`}
          >
            <span>{catMeta.emoji}</span>
            {offer.category}
          </span>
          <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${levelBadge}`}>
            {offer.level}
          </span>
        </div>

        {/* Title */}
        <Link to={`/skills/${offer.id}`} className="block">
          <h3 className="font-display text-lg font-bold leading-snug text-[#252B42] transition-colors group-hover:text-[#7C5CFC]">
            {offer.title}
          </h3>
        </Link>

        {/* Description preview */}
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#252B42]/65">
          {offer.description}
        </p>

        {/* Mentor Info */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-[#FAF9F6] p-2.5">
          <Avatar member={offer.mentor} size="sm" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-[#252B42]">
              {offer.mentor?.name || 'Student Mentor'}
              {isOwnOffer && (
                <span className="ml-1.5 rounded-md bg-[#7C5CFC]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#7C5CFC]">
                  YOU
                </span>
              )}
            </p>
            <p className="truncate text-xs text-[#252B42]/55">
              {offer.mentor?.tagline || 'Peer Mentor'}
            </p>
          </div>
          <div className="flex items-center gap-1 rounded-xl bg-white px-2 py-1 text-xs font-bold text-[#252B42] shadow-xs">
            <Star className="h-3.5 w-3.5 fill-[#FFAA5C] text-[#FFAA5C]" />
            <span>{offer.averageRating.toFixed(1)}</span>
            <span className="font-normal text-[#252B42]/45">({offer.reviewCount})</span>
          </div>
        </div>
      </div>

      {/* Bottom Stats + CTA */}
      <div className="mt-4 border-t border-slate-100 pt-4">
        <div className="mb-3.5 flex items-center justify-between text-xs font-medium text-[#252B42]/70">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#58B8F5]" />
            {offer.duration} mins
          </span>

          <span
            className={`inline-flex items-center gap-1 font-semibold ${
              isFullyBooked ? 'text-rose-500' : 'text-[#1E9A74]'
            }`}
          >
            <CalendarCheck2 className="h-3.5 w-3.5" />
            {isFullyBooked
              ? 'Fully Booked'
              : `${offer.availableSlotsCount} slot${offer.availableSlotsCount > 1 ? 's' : ''} left`}
          </span>

          <span className="inline-flex items-center gap-1 rounded-lg bg-[#7C5CFC]/10 px-2.5 py-1 font-bold text-[#7C5CFC]">
            <Coins className="h-3.5 w-3.5" />
            {offer.creditCost} {offer.creditCost === 1 ? 'credit' : 'credits'}
          </span>
        </div>

        {isOwnOffer ? (
          <Link
            to={`/skills/${offer.id}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-[#7C5CFC]/25 bg-[#7C5CFC]/8 px-4 py-2.5 text-sm font-semibold text-[#7C5CFC] transition hover:bg-[#7C5CFC]/15 active:scale-[0.98]"
          >
            <Sparkles className="h-4 w-4" />
            View Your Offer
          </Link>
        ) : isFullyBooked ? (
          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled
              className="flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-slate-100 px-4 py-2.5 text-sm font-semibold text-slate-400"
            >
              <Lock className="h-4 w-4" />
              Fully Booked
            </button>
            <Link
              to={`/skills/${offer.id}`}
              className="rounded-xl border border-slate-200 px-3 py-2.5 text-xs font-semibold text-[#252B42]/70 transition hover:bg-slate-50"
            >
              Details
            </Link>
          </div>
        ) : (
          <Link
            to={`/skills/${offer.id}`}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#7C5CFC] px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-[#7C5CFC]/25 transition-all hover:bg-[#6A48F5] hover:shadow-md hover:shadow-[#7C5CFC]/30 active:scale-[0.98]"
          >
            Book Session
          </Link>
        )}
      </div>
    </div>
  );
}

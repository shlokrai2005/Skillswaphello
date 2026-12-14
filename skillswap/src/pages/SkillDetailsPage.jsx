import React, { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  Coins,
  Star,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  Lock,
  ShieldCheck,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { CATEGORY_META, MAX_ACTIVE_BOOKINGS } from '../data/seedData';
import { Avatar } from '../components/Avatar';
import { StarRating } from '../components/StarRating';
import { Modal } from '../components/Modal';
import {
  formatDate,
  formatDateTime,
  formatTime,
  getNext7Days,
  hoursUntil,
  isSlotInPast,
  toLocalDateKey,
} from '../utils/dateUtils';

export function SkillDetailsPage() {
  const { offerId } = useParams();
  const navigate = useNavigate();
  const {
    enrichedOffers,
    currentMember,
    state,
    getMemberWalletStats,
    validateSlotBooking,
    bookSession,
  } = useSkillSwap();

  const offer = enrichedOffers.find((o) => o.id === offerId);
  const [selectedSlotId, setSelectedSlotId] = useState(null);
  const [bookingConfirmation, setBookingConfirmation] = useState(null);

  const days = useMemo(() => getNext7Days(), []);
  const wallet = getMemberWalletStats(currentMember.id);

  const activeLearningCount = state.bookings.filter(
    (b) => b.learnerId === currentMember.id && b.status === 'Booked'
  ).length;

  const groupedSlots = useMemo(() => {
    if (!offer) return [];
    const validKeys = new Set(days.map((d) => d.dateKey));
    const sortedSlots = offer.slots
      .slice()
      .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

    return days
      .map((day) => {
        const daySlots = sortedSlots.filter((slot) => {
          const key = toLocalDateKey(slot.startTime);
          return validKeys.has(key) && key === day.dateKey;
        });
        return {
          ...day,
          slots: daySlots,
        };
      })
      .filter((d) => d.slots.length > 0);
  }, [offer, days]);

  if (!offer) {
    return (
      <div className="rounded-[24px] bg-white p-10 text-center shadow-sm">
        <h2 className="font-display text-2xl font-bold text-[#252B42]">
          Skill offer not found
        </h2>
        <p className="mt-2 text-sm text-[#252B42]/60">
          This offer may have been removed by its mentor.
        </p>
        <Link
          to="/explore"
          className="mt-5 inline-flex items-center gap-2 rounded-2xl bg-[#7C5CFC] px-5 py-2.5 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </Link>
      </div>
    );
  }

  const catMeta = CATEGORY_META[offer.category] || {
    emoji: '✨',
    bg: 'bg-[#7C5CFC]/10',
    text: 'text-[#7C5CFC]',
  };
  const isOwnOffer = offer.mentorId === currentMember.id;
  const selectedSlot = offer.slots.find((s) => s.id === selectedSlotId) || null;
  const selectedValidation = selectedSlot
    ? validateSlotBooking(offer, selectedSlot, currentMember.id)
    : null;

  const hasEnoughCredits = wallet.balance >= offer.creditCost;
  const underBookingLimit = activeLearningCount < MAX_ACTIVE_BOOKINGS;

  const handleConfirmBooking = () => {
    if (!selectedSlot) return;
    const res = bookSession(offer.id, selectedSlot.id);
    if (res.ok) {
      setBookingConfirmation({
        booking: res.booking,
        remainingBalance: wallet.balance - offer.creditCost,
      });
      setSelectedSlotId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Breadcrumb Back */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 rounded-xl bg-white px-3.5 py-2 text-xs font-bold text-[#252B42]/75 shadow-xs ring-1 ring-slate-200/80 transition hover:text-[#7C5CFC]"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Marketplace
      </button>

      <div className="grid gap-7 lg:grid-cols-12">
        {/* Left Column: Details, Mentor Profile, Reviews */}
        <div className="space-y-6 lg:col-span-7">
          <div className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm sm:p-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${catMeta.bg} ${catMeta.text}`}
              >
                <span>{catMeta.emoji}</span>
                {offer.category}
              </span>
              <span className="rounded-full bg-[#58B8F5]/15 px-3 py-1 text-xs font-bold text-[#1F88CE]">
                {offer.level}
              </span>
              {offer.isFullyBooked && (
                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-600">
                  Fully Booked
                </span>
              )}
            </div>

            <h1 className="mt-4 font-display text-2xl font-extrabold text-[#252B42] sm:text-3xl">
              {offer.title}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-5 text-sm font-semibold text-[#252B42]/75">
              <span className="inline-flex items-center gap-1.5">
                <Star className="h-4.5 w-4.5 fill-[#FFAA5C] text-[#FFAA5C]" />
                {offer.averageRating.toFixed(1)} ({offer.reviewCount} reviews)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4.5 w-4.5 text-[#58B8F5]" />
                {offer.duration} minutes
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#7C5CFC]/10 px-3 py-1 font-bold text-[#7C5CFC]">
                <Coins className="h-4 w-4" />
                {offer.creditCost} {offer.creditCost === 1 ? 'Credit' : 'Credits'}
              </span>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <h2 className="font-display text-base font-bold text-[#252B42]">
                What you'll learn
              </h2>
              <p className="mt-2 leading-relaxed text-[#252B42]/75">
                {offer.description}
              </p>
            </div>
          </div>

          {/* Mentor Profile Card */}
          <div className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
            <h2 className="mb-4 font-display text-base font-bold text-[#252B42]">
              About Your Mentor
            </h2>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
              <Avatar member={offer.mentor} size="lg" />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display text-lg font-bold text-[#252B42]">
                    {offer.mentor?.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#54CBA5]/15 px-2.5 py-0.5 text-xs font-bold text-[#1E9A74]">
                    <UserCheck className="h-3.5 w-3.5" />
                    Verified Student Mentor
                  </span>
                </div>
                <p className="text-xs font-semibold text-[#7C5CFC]">
                  {offer.mentor?.university}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#252B42]/70">
                  {offer.mentor?.bio}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {offer.mentor?.skillsTeach?.map((s) => (
                    <span
                      key={s}
                      className="rounded-lg bg-[#FAF9F6] px-2.5 py-1 text-xs font-semibold text-[#252B42]/75 ring-1 ring-slate-200/70"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Reviews & Ratings */}
          <div className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[#252B42]">
                Student Reviews ({offer.reviewCount})
              </h2>
              <div className="flex items-center gap-2">
                <StarRating value={offer.averageRating} size="sm" />
                <span className="text-sm font-bold text-[#252B42]">
                  {offer.averageRating.toFixed(1)}
                </span>
              </div>
            </div>

            {offer.reviews.length === 0 ? (
              <div className="rounded-2xl bg-[#FAF9F6] p-6 text-center text-sm text-[#252B42]/60">
                No written reviews yet. Book and complete a session to leave the first review!
              </div>
            ) : (
              <div className="space-y-4">
                {offer.reviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="rounded-2xl bg-[#FAF9F6] p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="text-sm font-bold text-[#252B42]">
                        {rev.learnerName}
                      </p>
                      <span className="text-xs text-[#252B42]/50">
                        {formatDate(rev.createdAt)}
                      </span>
                    </div>
                    <div className="mt-1">
                      <StarRating value={rev.rating} size="sm" />
                    </div>
                    {rev.comment && (
                      <p className="mt-2 text-sm leading-relaxed text-[#252B42]/75">
                        "{rev.comment}"
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: 7-Day Slot Picker & Booking Checkout */}
        <div className="lg:col-span-5">
          <div className="sticky top-24 rounded-[24px] border border-[#7C5CFC]/20 bg-white p-6 shadow-lg shadow-[#7C5CFC]/8">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div>
                <h2 className="font-display text-lg font-bold text-[#252B42]">
                  Book This Session
                </h2>
                <p className="text-xs text-[#252B42]/55">
                  Select an open slot over the next 7 days
                </p>
              </div>
              <div className="text-right">
                <span className="font-display text-2xl font-extrabold text-[#7C5CFC]">
                  {offer.creditCost}
                </span>
                <p className="text-[11px] font-bold uppercase text-[#252B42]/50">
                  {offer.creditCost === 1 ? 'Credit' : 'Credits'}
                </p>
              </div>
            </div>

            {/* Account pre-checks */}
            <div className="mt-4 space-y-2">
              {isOwnOffer && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-[#FFAA5C]/40 bg-[#FFAA5C]/12 p-3 text-xs font-semibold text-[#A55107]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    This is your own skill offer. Switch to another demo member in the navbar to test booking it, or manage it in My Offers.
                  </span>
                </div>
              )}

              {!isOwnOffer && !hasEnoughCredits && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Insufficient credits: you have {wallet.balance} credits, but this session costs {offer.creditCost}. Teach a session to earn more!
                  </span>
                </div>
              )}

              {!isOwnOffer && !underBookingLimit && (
                <div className="flex items-start gap-2.5 rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    Active booking limit reached ({activeLearningCount}/{MAX_ACTIVE_BOOKINGS}). Complete or cancel an existing session before booking another.
                  </span>
                </div>
              )}
            </div>

            {/* 7-Day Time Slot List */}
            <div className="mt-5 max-h-[360px] space-y-4 overflow-y-auto pr-1">
              {groupedSlots.length === 0 ? (
                <div className="rounded-2xl bg-[#FAF9F6] p-6 text-center text-sm text-[#252B42]/60">
                  No time slots available in the next 7 days.
                </div>
              ) : (
                groupedSlots.map((day) => (
                  <div key={day.dateKey}>
                    <div className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#252B42]/55">
                      <Calendar className="h-3.5 w-3.5 text-[#7C5CFC]" />
                      {day.fullLabel}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {day.slots.map((slot) => {
                        const past = isSlotInPast(slot.startTime);
                        const occupied = slot.isBooked;
                        const isSelected = selectedSlotId === slot.id;
                        const slotCheck = validateSlotBooking(
                          offer,
                          slot,
                          currentMember.id
                        );
                        const startsSoon =
                          !past && hoursUntil(slot.startTime) < 2;

                        return (
                          <button
                            key={slot.id}
                            type="button"
                            disabled={past || occupied || isOwnOffer}
                            onClick={() => setSelectedSlotId(slot.id)}
                            title={
                              occupied
                                ? 'Slot is already occupied'
                                : past
                                  ? 'Slot is in the past'
                                  : !slotCheck.valid
                                    ? slotCheck.reason
                                    : 'Select this time slot'
                            }
                            className={`flex flex-col items-start rounded-2xl border px-3 py-2.5 text-left transition ${
                              occupied
                                ? 'cursor-not-allowed border-slate-200 bg-slate-100/80 text-slate-400'
                                : past
                                  ? 'cursor-not-allowed border-slate-100 bg-slate-50 text-slate-300 line-through'
                                  : isSelected
                                    ? 'border-[#7C5CFC] bg-[#7C5CFC] text-white shadow-md shadow-[#7C5CFC]/25'
                                    : 'border-slate-200 bg-[#FAF9F6] text-[#252B42] hover:border-[#7C5CFC]/50 hover:bg-white'
                            }`}
                          >
                            <span className="text-xs font-bold">
                              {formatTime(slot.startTime)}
                            </span>
                            <span
                              className={`mt-0.5 text-[10px] font-semibold ${
                                isSelected
                                  ? 'text-white/85'
                                  : occupied
                                    ? 'text-rose-500'
                                    : startsSoon
                                      ? 'text-[#C8640A]'
                                      : 'text-[#1E9A74]'
                              }`}
                            >
                              {occupied
                                ? 'Occupied'
                                : past
                                  ? 'Past'
                                  : startsSoon
                                    ? 'Starts <2h'
                                    : 'Available'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Selected Slot Validation Feedback */}
            {selectedSlot && selectedValidation && !selectedValidation.valid && (
              <div className="mt-4 flex items-start gap-2 rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs font-semibold text-rose-700">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{selectedValidation.reason}</span>
              </div>
            )}

            {/* Summary & Confirm Button */}
            <div className="mt-5 rounded-2xl bg-[#FAF9F6] p-4 text-xs">
              <div className="flex justify-between text-[#252B42]/70">
                <span>Your Wallet Balance</span>
                <span className="font-bold text-[#252B42]">
                  {wallet.balance} credits
                </span>
              </div>
              <div className="mt-1.5 flex justify-between text-[#252B42]/70">
                <span>Active Learning Bookings</span>
                <span className="font-bold text-[#252B42]">
                  {activeLearningCount} / {MAX_ACTIVE_BOOKINGS}
                </span>
              </div>
              {selectedSlot && (
                <div className="mt-2 border-t border-slate-200/80 pt-2 text-[#7C5CFC]">
                  Selected: <strong>{formatDateTime(selectedSlot.startTime)}</strong>
                </div>
              )}
            </div>

            <button
              type="button"
              disabled={
                !selectedSlot ||
                !selectedValidation?.valid ||
                isOwnOffer ||
                offer.isFullyBooked
              }
              onClick={handleConfirmBooking}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#7C5CFC] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#7C5CFC]/25 transition hover:bg-[#6A48F5] active:scale-[0.98] disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400 disabled:shadow-none"
            >
              {isOwnOffer ? (
                <>
                  <Lock className="h-4 w-4" />
                  Cannot Book Your Own Offer
                </>
              ) : offer.isFullyBooked ? (
                <>
                  <Lock className="h-4 w-4" />
                  Fully Booked
                </>
              ) : (
                <>
                  <ShieldCheck className="h-4 w-4" />
                  Confirm Booking ({offer.creditCost} Credits)
                </>
              )}
            </button>

            <p className="mt-3 text-center text-[11px] text-[#252B42]/50">
              Free cancellation (100% refund) up to 2 hours before session start.
            </p>
          </div>
        </div>
      </div>

      {/* Booking Success Confirmation Modal */}
      <Modal
        isOpen={Boolean(bookingConfirmation)}
        onClose={() => setBookingConfirmation(null)}
        maxWidth="max-w-md"
      >
        {bookingConfirmation && (
          <div className="text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#54CBA5]/15">
              <svg
                className="h-9 w-9 text-[#1E9A74]"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  className="animate-check-draw"
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <div className="mt-3 inline-flex items-center gap-1 rounded-full bg-[#7C5CFC]/10 px-3 py-1 text-xs font-bold text-[#7C5CFC]">
              <Sparkles className="h-3.5 w-3.5" />
              Booking Confirmed
            </div>
            <h3 className="mt-2 font-display text-2xl font-extrabold text-[#252B42]">
              You're all set, {currentMember.shortName}!
            </h3>
            <p className="mt-1.5 text-sm text-[#252B42]/65">
              Your session has been reserved and recorded in your Credit Wallet.
            </p>

            <div className="mt-5 space-y-2.5 rounded-2xl bg-[#FAF9F6] p-4 text-left text-xs">
              <div className="flex justify-between">
                <span className="text-[#252B42]/55">Booking ID</span>
                <span className="font-mono font-bold text-[#252B42]">
                  {bookingConfirmation.booking.id}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#252B42]/55">Skill</span>
                <span className="font-bold text-[#252B42]">
                  {bookingConfirmation.booking.skillTitle}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#252B42]/55">Date & Time</span>
                <span className="font-bold text-[#252B42]">
                  {formatDateTime(bookingConfirmation.booking.startTime)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#252B42]/55">Credits Deducted</span>
                <span className="font-bold text-rose-600">
                  -{bookingConfirmation.booking.credits} credits
                </span>
              </div>
              <div className="flex justify-between border-t border-slate-200 pt-2">
                <span className="font-semibold text-[#252B42]/70">
                  Updated Wallet Balance
                </span>
                <span className="font-extrabold text-[#1E9A74]">
                  {bookingConfirmation.remainingBalance} credits
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setBookingConfirmation(null);
                  navigate('/sessions');
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl bg-[#7C5CFC] px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-[#7C5CFC]/25 hover:bg-[#6A48F5]"
              >
                <CheckCircle2 className="h-4 w-4" />
                My Sessions
              </button>
              <button
                type="button"
                onClick={() => {
                  setBookingConfirmation(null);
                  navigate('/wallet');
                }}
                className="inline-flex items-center justify-center gap-1.5 rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-[#252B42] hover:bg-slate-50"
              >
                View Wallet
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}

import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus,
  Edit3,
  Trash2,
  Calendar,
  Clock,
  Coins,
  Star,
  CheckCircle2,
  Users,
  Sparkles,
  Lock,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { CATEGORIES, CATEGORY_META, LEVELS } from '../data/seedData';
import { Avatar } from '../components/Avatar';
import { Modal } from '../components/Modal';
import {
  createRelativeSlotISO,
  formatDateTime,
  isSlotInPast,
} from '../utils/dateUtils';

function defaultNewSlots() {
  return [
    createRelativeSlotISO(1, 15, 0),
    createRelativeSlotISO(2, 17, 0),
    createRelativeSlotISO(4, 11, 0),
  ];
}

export function OffersPage() {
  const {
    currentMember,
    enrichedOffers,
    state,
    getMemberById,
    createOffer,
    updateOffer,
    deleteOffer,
    completeBooking,
  } = useSkillSwap();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState(null);

  // Form fields
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [level, setLevel] = useState(LEVELS[0]);
  const [duration, setDuration] = useState(60);
  const [creditCost, setCreditCost] = useState(2);
  const [slotTimes, setSlotTimes] = useState(defaultNewSlots);
  const [customSlotInput, setCustomSlotInput] = useState('');
  const [formError, setFormError] = useState('');

  const myOffers = useMemo(
    () => enrichedOffers.filter((o) => o.mentorId === currentMember.id),
    [enrichedOffers, currentMember.id]
  );

  const upcomingTeachingBookings = useMemo(
    () =>
      state.bookings
        .filter((b) => b.mentorId === currentMember.id && b.status === 'Booked')
        .slice()
        .sort((a, b) => new Date(a.startTime) - new Date(b.startTime)),
    [state.bookings, currentMember.id]
  );

  const openCreateModal = () => {
    setEditingOffer(null);
    setTitle('');
    setDescription('');
    setCategory(CATEGORIES[0]);
    setLevel(LEVELS[0]);
    setDuration(60);
    setCreditCost(2);
    setSlotTimes(defaultNewSlots());
    setCustomSlotInput('');
    setFormError('');
    setIsFormOpen(true);
  };

  const openEditModal = (offer) => {
    setEditingOffer(offer);
    setTitle(offer.title);
    setDescription(offer.description);
    setCategory(offer.category);
    setLevel(offer.level);
    setDuration(offer.duration);
    setCreditCost(offer.creditCost);
    setSlotTimes(offer.slots.filter((s) => !s.isBooked).map((s) => s.startTime));
    setCustomSlotInput('');
    setFormError('');
    setIsFormOpen(true);
  };

  const addCustomSlot = () => {
    if (!customSlotInput) return;
    const iso = new Date(customSlotInput).toISOString();
    if (isSlotInPast(iso)) {
      setFormError('Please pick a future date and time.');
      return;
    }
    const maxDate = Date.now() + 7 * 24 * 60 * 60 * 1000;
    if (new Date(iso).getTime() > maxDate) {
      setFormError('Slots must be within the next 7 days.');
      return;
    }
    if (!slotTimes.includes(iso)) {
      setSlotTimes((prev) =>
        [...prev, iso].sort((a, b) => new Date(a) - new Date(b))
      );
    }
    setCustomSlotInput('');
    setFormError('');
  };

  const addPresetSlot = (daysAhead, hour) => {
    const iso = createRelativeSlotISO(daysAhead, hour, 0);
    if (isSlotInPast(iso)) return;
    if (!slotTimes.includes(iso)) {
      setSlotTimes((prev) =>
        [...prev, iso].sort((a, b) => new Date(a) - new Date(b))
      );
    }
  };

  const removeSlotTime = (iso) => {
    setSlotTimes((prev) => prev.filter((t) => t !== iso));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormError('');

    const payload = {
      title,
      description,
      category,
      level,
      duration,
      creditCost,
      slotTimes,
    };

    const res = editingOffer
      ? updateOffer(editingOffer.id, payload)
      : createOffer(payload);

    if (!res.ok) {
      setFormError(res.error || 'Could not save offer.');
      return;
    }
    setIsFormOpen(false);
  };

  return (
    <div className="space-y-8">
      {/* Mentor Header Banner */}
      <section className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#7C5CFC]/15 bg-gradient-to-r from-[#7C5CFC]/10 via-white to-[#54CBA5]/10 p-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C5CFC]/12 px-3 py-1 text-xs font-bold text-[#7C5CFC]">
            <Sparkles className="h-3.5 w-3.5" />
            Mentor Dashboard
          </span>
          <h2 className="mt-2 font-display text-2xl font-extrabold text-[#252B42]">
            Manage Your Skill Offers & Teaching Schedule
          </h2>
          <p className="mt-1 text-sm text-[#252B42]/65">
            Publish sessions, manage 7-day availability, and earn credits when sessions complete.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex shrink-0 items-center gap-2 rounded-2xl bg-[#7C5CFC] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-[#7C5CFC]/25 transition hover:bg-[#6A48F5] active:scale-[0.98]"
        >
          <Plus className="h-4.5 w-4.5" />
          Create New Offer
        </button>
      </section>

      {/* Upcoming Learner Bookings for Mentor */}
      <section className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="font-display text-lg font-bold text-[#252B42]">
              Upcoming Learner Bookings ({upcomingTeachingBookings.length})
            </h3>
            <p className="text-xs text-[#252B42]/55">
              Mark sessions completed after teaching to receive credits in your wallet
            </p>
          </div>
        </div>

        {upcomingTeachingBookings.length === 0 ? (
          <div className="rounded-2xl bg-[#FAF9F6] p-6 text-center text-sm text-[#252B42]/60">
            No pending learner bookings right now. Switch to another demo member to book one of {currentMember.shortName}'s offers!
          </div>
        ) : (
          <div className="grid gap-3 md:grid-cols-2">
            {upcomingTeachingBookings.map((booking) => {
              const learner = getMemberById(booking.learnerId);
              return (
                <div
                  key={booking.id}
                  className="flex flex-col justify-between gap-3 rounded-2xl border border-[#54CBA5]/25 bg-[#FAF9F6] p-4 sm:flex-row sm:items-center"
                >
                  <div className="flex items-center gap-3">
                    <Avatar member={learner} size="sm" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-[#7C5CFC]">
                          {booking.id}
                        </span>
                        <span className="text-xs font-bold text-[#252B42]">
                          {learner?.name}
                        </span>
                      </div>
                      <p className="text-sm font-bold text-[#252B42]">
                        {booking.skillTitle}
                      </p>
                      <p className="text-xs text-[#252B42]/60">
                        {formatDateTime(booking.startTime)} • {booking.credits} credits
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => completeBooking(booking.id)}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[#54CBA5] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#43b892] active:scale-[0.98]"
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    Mark Completed (+{booking.credits})
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* My Offers Grid */}
      <section>
        <h3 className="mb-4 font-display text-xl font-bold text-[#252B42]">
          Your Published Offers ({myOffers.length})
        </h3>

        {myOffers.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#7C5CFC]/30 bg-white px-6 py-14 text-center">
            <Users className="h-10 w-10 text-[#7C5CFC]/45" />
            <h4 className="mt-3 font-display text-lg font-bold text-[#252B42]">
              You haven't published any skill offers yet
            </h4>
            <p className="mt-1 text-sm text-[#252B42]/60">
              Share a skill you know and start earning credits from peers!
            </p>
            <button
              type="button"
              onClick={openCreateModal}
              className="mt-4 rounded-2xl bg-[#7C5CFC] px-5 py-2.5 text-sm font-bold text-white"
            >
              + Create Your First Offer
            </button>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2">
            {myOffers.map((offer) => {
              const catMeta = CATEGORY_META[offer.category] || {
                emoji: '✨',
                bg: 'bg-[#7C5CFC]/10',
                text: 'text-[#7C5CFC]',
              };
              const activeBookingsCount = state.bookings.filter(
                (b) => b.offerId === offer.id && b.status === 'Booked'
              ).length;

              return (
                <div
                  key={offer.id}
                  className="flex flex-col justify-between rounded-[22px] border border-[#252B42]/6 bg-white p-6 shadow-sm"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${catMeta.bg} ${catMeta.text}`}
                      >
                        {catMeta.emoji} {offer.category}
                      </span>
                      <span className="rounded-full bg-[#FAF9F6] px-2.5 py-1 text-xs font-bold text-[#252B42]/70">
                        {offer.level}
                      </span>
                    </div>

                    <Link
                      to={`/skills/${offer.id}`}
                      className="mt-3 block font-display text-lg font-bold text-[#252B42] hover:text-[#7C5CFC]"
                    >
                      {offer.title}
                    </Link>
                    <p className="mt-1.5 text-sm text-[#252B42]/65">
                      {offer.description}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold text-[#252B42]/75">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-[#58B8F5]" />
                        {offer.duration} mins
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#7C5CFC]">
                        <Coins className="h-3.5 w-3.5" />
                        {offer.creditCost} credits
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-[#FFAA5C] text-[#FFAA5C]" />
                        {offer.averageRating.toFixed(1)} ({offer.reviewCount})
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#1E9A74]">
                        <Calendar className="h-3.5 w-3.5" />
                        {offer.availableSlotsCount} open slots
                      </span>
                    </div>

                    {activeBookingsCount > 0 && (
                      <p className="mt-3 rounded-xl bg-[#FFAA5C]/15 px-3 py-1.5 text-xs font-semibold text-[#A55107]">
                        {activeBookingsCount} active learner booking
                        {activeBookingsCount > 1 ? 's' : ''} (delete locked until completed)
                      </p>
                    )}
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 border-t border-slate-100 pt-4">
                    <button
                      type="button"
                      onClick={() => openEditModal(offer)}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-[#7C5CFC]/25 bg-[#7C5CFC]/8 px-3 py-2 text-xs font-bold text-[#7C5CFC] transition hover:bg-[#7C5CFC]/15"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                      Edit Offer
                    </button>

                    <button
                      type="button"
                      disabled={activeBookingsCount > 0}
                      onClick={() => deleteOffer(offer.id)}
                      title={
                        activeBookingsCount > 0
                          ? 'Cannot delete while active bookings exist'
                          : 'Delete offer'
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-100 disabled:text-slate-400"
                    >
                      {activeBookingsCount > 0 ? (
                        <Lock className="h-3.5 w-3.5" />
                      ) : (
                        <Trash2 className="h-3.5 w-3.5" />
                      )}
                      Delete
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Create / Edit Offer Modal */}
      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title={editingOffer ? 'Edit Skill Offer' : 'Create a New Skill Offer'}
        subtitle="Set your session details and open time slots over the next 7 days."
        maxWidth="max-w-2xl"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Mentor Profile Preview */}
          <div className="flex items-center gap-3 rounded-2xl bg-[#FAF9F6] p-3">
            <Avatar member={currentMember} size="sm" />
            <div>
              <p className="text-xs font-bold text-[#252B42]">
                Mentor: {currentMember.name}
              </p>
              <p className="text-[11px] text-[#252B42]/60">
                {currentMember.tagline} • {currentMember.university}
              </p>
            </div>
          </div>

          {formError && (
            <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-bold text-rose-600">
              {formError}
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
              Skill Title
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. FastAPI Backend Workshop or Poster Typography"
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
              Description
            </label>
            <textarea
              required
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe what students will learn and build during the session..."
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="col-span-2 sm:col-span-1">
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#252B42]"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Level
              </label>
              <select
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#252B42]"
              >
                {LEVELS.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#252B42]"
              >
                <option value={30}>30 minutes</option>
                <option value={60}>60 minutes</option>
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Credits (1–5)
              </label>
              <select
                value={creditCost}
                onChange={(e) => setCreditCost(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-3 py-2 text-xs font-semibold text-[#252B42]"
              >
                {[1, 2, 3, 4, 5].map((n) => (
                  <option key={n} value={n}>
                    {n} {n === 1 ? 'Credit' : 'Credits'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Slot Builder */}
          <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-4">
            <label className="block text-xs font-bold text-[#252B42]">
              Available Time Slots (Next 7 Days)
            </label>
            <div className="mt-2 flex flex-wrap gap-2">
              <input
                type="datetime-local"
                value={customSlotInput}
                onChange={(e) => setCustomSlotInput(e.target.value)}
                className="flex-1 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs text-[#252B42]"
              />
              <button
                type="button"
                onClick={addCustomSlot}
                className="rounded-xl bg-[#7C5CFC] px-3.5 py-1.5 text-xs font-bold text-white"
              >
                + Add Slot
              </button>
            </div>

            <div className="mt-2.5 flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => addPresetSlot(1, 18)}
                className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7C5CFC] ring-1 ring-[#7C5CFC]/20 hover:bg-[#7C5CFC]/10"
              >
                + Tomorrow 6:00 PM
              </button>
              <button
                type="button"
                onClick={() => addPresetSlot(3, 16)}
                className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7C5CFC] ring-1 ring-[#7C5CFC]/20 hover:bg-[#7C5CFC]/10"
              >
                + Day 3 at 4:00 PM
              </button>
              <button
                type="button"
                onClick={() => addPresetSlot(5, 11)}
                className="rounded-lg bg-white px-2.5 py-1 text-[11px] font-semibold text-[#7C5CFC] ring-1 ring-[#7C5CFC]/20 hover:bg-[#7C5CFC]/10"
              >
                + Day 5 at 11:00 AM
              </button>
            </div>

            <div className="mt-3 flex flex-wrap gap-2">
              {slotTimes.map((iso) => (
                <span
                  key={iso}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-white px-3 py-1.5 text-xs font-semibold text-[#252B42] shadow-xs"
                >
                  {formatDateTime(iso)}
                  <button
                    type="button"
                    onClick={() => removeSlotTime(iso)}
                    className="ml-1 text-rose-500 hover:text-rose-700"
                    aria-label="Remove slot"
                  >
                    ×
                  </button>
                </span>
              ))}
              {slotTimes.length === 0 && (
                <span className="text-xs text-rose-500">
                  Add at least 1 unbooked future slot.
                </span>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-[#252B42]/75"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#7C5CFC] px-5 py-2.5 text-xs font-bold text-white shadow-md shadow-[#7C5CFC]/25 hover:bg-[#6A48F5]"
            >
              {editingOffer ? 'Save Changes' : 'Publish Skill Offer'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

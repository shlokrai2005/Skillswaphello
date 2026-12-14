import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import {
  createSeedData,
  MAX_ACTIVE_BOOKINGS,
  STARTING_CREDITS,
} from '../data/seedData';
import {
  calculateCancellationRefund,
  getSlotEndTime,
  intervalsOverlap,
  isSlotInPast,
} from '../utils/dateUtils';
import { generateUniqueId } from '../utils/idUtils';

const STORAGE_KEY = 'skillswap_app_state_v1';

const SkillSwapContext = createContext(null);

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createSeedData();
    const parsed = JSON.parse(raw);
    if (
      parsed &&
      Array.isArray(parsed.members) &&
      Array.isArray(parsed.offers) &&
      Array.isArray(parsed.bookings) &&
      Array.isArray(parsed.transactions) &&
      Array.isArray(parsed.reviews)
    ) {
      return parsed;
    }
    return createSeedData();
  } catch {
    return createSeedData();
  }
}

export function SkillSwapProvider({ children }) {
  const [state, setState] = useState(loadInitialState);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [state]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    ({ type = 'info', title, message, duration = 4200 }) => {
      const id = generateUniqueId('TOAST');
      setToasts((prev) => [...prev, { id, type, title, message }]);
      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
      return id;
    },
    [dismissToast]
  );

  const currentMember = useMemo(
    () =>
      state.members.find((m) => m.id === state.currentMemberId) ||
      state.members[0],
    [state.members, state.currentMemberId]
  );

  const demoMembers = useMemo(
    () => state.members.filter((m) => m.isDemoUser),
    [state.members]
  );

  const getMemberById = useCallback(
    (memberId) => state.members.find((m) => m.id === memberId) || null,
    [state.members]
  );

  const getMemberLedgerWithBalance = useCallback(
    (memberId) => {
      const memberTxs = state.transactions
        .filter((t) => t.memberId === memberId)
        .slice()
        .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));

      let running = STARTING_CREDITS;
      const withBalance = memberTxs.map((tx) => {
        running += tx.amount;
        return {
          ...tx,
          balanceAfter: running,
        };
      });

      return withBalance.reverse();
    },
    [state.transactions]
  );

  const getMemberWalletStats = useCallback(
    (memberId) => {
      const memberTxs = state.transactions.filter((t) => t.memberId === memberId);
      const ledgerSum = memberTxs.reduce((acc, t) => acc + t.amount, 0);
      const totalEarned = memberTxs
        .filter((t) => t.type === 'Earning')
        .reduce((acc, t) => acc + t.amount, 0);
      const totalSpent = memberTxs
        .filter((t) => t.type === 'Booking')
        .reduce((acc, t) => acc + Math.abs(t.amount), 0);
      const totalRefunded = memberTxs
        .filter((t) => t.type === 'Refund')
        .reduce((acc, t) => acc + t.amount, 0);

      return {
        startingCredits: STARTING_CREDITS,
        balance: STARTING_CREDITS + ledgerSum,
        totalEarned,
        totalSpent,
        totalRefunded,
        netLedger: ledgerSum,
      };
    },
    [state.transactions]
  );

  const getOfferRatingStats = useCallback(
    (offerId) => {
      const offerReviews = state.reviews
        .filter((r) => r.offerId === offerId)
        .slice()
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
      const reviewCount = offerReviews.length;
      const averageRating =
        reviewCount > 0
          ? Number(
              (
                offerReviews.reduce((sum, r) => sum + r.rating, 0) / reviewCount
              ).toFixed(1)
            )
          : 5.0;
      return {
        reviews: offerReviews,
        reviewCount,
        averageRating,
        hasReviews: reviewCount > 0,
      };
    },
    [state.reviews]
  );

  const getAvailableSlotsCount = useCallback((offer) => {
    return offer.slots.filter((s) => !s.isBooked && !isSlotInPast(s.startTime)).length;
  }, []);

  const enrichedOffers = useMemo(() => {
    return state.offers.map((offer) => {
      const mentor = state.members.find((m) => m.id === offer.mentorId);
      const ratingStats = getOfferRatingStats(offer.id);
      const availableSlotsCount = getAvailableSlotsCount(offer);
      return {
        ...offer,
        mentor,
        averageRating: ratingStats.averageRating,
        reviewCount: ratingStats.reviewCount,
        hasReviews: ratingStats.hasReviews,
        reviews: ratingStats.reviews,
        availableSlotsCount,
        isFullyBooked: availableSlotsCount === 0,
      };
    });
  }, [state.offers, state.members, getOfferRatingStats, getAvailableSlotsCount]);

  const validateSlotBooking = useCallback(
    (offer, slot, learnerId = state.currentMemberId) => {
      if (!offer || !slot) {
        return { valid: false, reason: 'Offer or time slot not found.' };
      }
      if (offer.mentorId === learnerId) {
        return { valid: false, reason: 'You cannot book your own skill offer.' };
      }
      const existingActiveSlotBooking = state.bookings.some(
        (b) => b.offerId === offer.id && b.slotId === slot.id && b.status === 'Booked'
      );
      if (slot.isBooked || existingActiveSlotBooking) {
        return { valid: false, reason: 'This time slot is already occupied.' };
      }
      if (isSlotInPast(slot.startTime)) {
        return { valid: false, reason: 'This time slot is in the past.' };
      }

      const activeLearningBookings = state.bookings.filter(
        (b) => b.learnerId === learnerId && b.status === 'Booked'
      );
      if (activeLearningBookings.length >= MAX_ACTIVE_BOOKINGS) {
        return {
          valid: false,
          reason: `Maximum of ${MAX_ACTIVE_BOOKINGS} active learning bookings reached. Complete or cancel an existing session first.`,
        };
      }

      const { balance } = getMemberWalletStats(learnerId);
      if (balance < offer.creditCost) {
        return {
          valid: false,
          reason: `Insufficient credits (${balance} available, ${offer.creditCost} required). Teach a session to earn credits!`,
        };
      }

      const newEnd = getSlotEndTime(slot.startTime, offer.duration);
      const allMemberActiveSessions = state.bookings.filter(
        (b) =>
          (b.learnerId === learnerId || b.mentorId === learnerId) &&
          b.status === 'Booked'
      );
      const overlapping = allMemberActiveSessions.find((b) =>
        intervalsOverlap(
          slot.startTime,
          newEnd,
          b.startTime,
          getSlotEndTime(b.startTime, b.duration)
        )
      );
      if (overlapping) {
        return {
          valid: false,
          reason: `Overlaps with your active session "${overlapping.skillTitle}" (${overlapping.id}).`,
        };
      }

      return { valid: true, reason: '' };
    },
    [state.currentMemberId, state.bookings, getMemberWalletStats]
  );

  const switchDemoMember = useCallback(
    (memberId) => {
      const target = state.members.find((m) => m.id === memberId);
      if (!target) return;
      setState((prev) => ({
        ...prev,
        currentMemberId: memberId,
      }));
      addToast({
        type: 'info',
        title: `Switched to ${target.shortName}`,
        message: `Acting as ${target.name} (${target.tagline}).`,
      });
    },
    [state.members, addToast]
  );

  const bookSession = useCallback(
    (offerId, slotId) => {
      const offer = state.offers.find((o) => o.id === offerId);
      const slot = offer?.slots.find((s) => s.id === slotId);
      const learnerId = state.currentMemberId;

      const check = validateSlotBooking(offer, slot, learnerId);
      if (!check.valid) {
        addToast({
          type: 'error',
          title: 'Booking Blocked',
          message: check.reason,
        });
        return { ok: false, error: check.reason };
      }

      const bookingId = generateUniqueId('BK');
      const txId = generateUniqueId('TX');
      const nowIso = new Date().toISOString();

      const newBooking = {
        id: bookingId,
        offerId: offer.id,
        slotId: slot.id,
        skillTitle: offer.title,
        learnerId,
        mentorId: offer.mentorId,
        startTime: slot.startTime,
        duration: offer.duration,
        credits: offer.creditCost,
        status: 'Booked',
        createdAt: nowIso,
      };

      const newTx = {
        id: txId,
        memberId: learnerId,
        type: 'Booking',
        amount: -offer.creditCost,
        bookingId,
        description: `Booked ${offer.title}`,
        createdAt: nowIso,
      };

      setState((prev) => {
        // Re-verify atomically against latest state
        const latestOffer = prev.offers.find((o) => o.id === offerId);
        const latestSlot = latestOffer?.slots.find((s) => s.id === slotId);
        if (!latestOffer || !latestSlot || latestSlot.isBooked) {
          return prev;
        }
        const learnerTxs = prev.transactions.filter((t) => t.memberId === learnerId);
        const currentBal =
          STARTING_CREDITS + learnerTxs.reduce((s, t) => s + t.amount, 0);
        if (currentBal - latestOffer.creditCost < 0) {
          return prev;
        }
        if (
          prev.transactions.some((t) => t.bookingId === bookingId && t.type === 'Booking')
        ) {
          return prev;
        }

        return {
          ...prev,
          offers: prev.offers.map((o) =>
            o.id === offerId
              ? {
                  ...o,
                  slots: o.slots.map((s) =>
                    s.id === slotId ? { ...s, isBooked: true, bookingId } : s
                  ),
                }
              : o
          ),
          bookings: [newBooking, ...prev.bookings],
          transactions: [...prev.transactions, newTx],
        };
      });

      addToast({
        type: 'success',
        title: 'Session Booked!',
        message: `${offer.title} confirmed (${bookingId}). ${offer.creditCost} credit${offer.creditCost > 1 ? 's' : ''} deducted.`,
      });

      return { ok: true, booking: newBooking, transaction: newTx };
    },
    [state.offers, state.currentMemberId, validateSlotBooking, addToast]
  );

  const cancelBooking = useCallback(
    (bookingId) => {
      const booking = state.bookings.find((b) => b.id === bookingId);
      if (!booking) {
        return { ok: false, error: 'Booking not found.' };
      }
      if (booking.learnerId !== state.currentMemberId) {
        return { ok: false, error: 'Only the learner can cancel this booking.' };
      }
      if (booking.status !== 'Booked') {
        return { ok: false, error: 'Cancelled or completed sessions cannot be cancelled.' };
      }
      const alreadyRefunded = state.transactions.some(
        (t) => t.bookingId === bookingId && t.type === 'Refund'
      );
      if (alreadyRefunded) {
        return { ok: false, error: 'Refund already processed for this booking.' };
      }

      const refundInfo = calculateCancellationRefund(booking.credits, booking.startTime);
      const txId = generateUniqueId('TX');
      const nowIso = new Date().toISOString();

      const refundTx = {
        id: txId,
        memberId: booking.learnerId,
        type: 'Refund',
        amount: refundInfo.refundAmount,
        bookingId: booking.id,
        description: `Refund for ${booking.skillTitle} (${refundInfo.percentage}%)`,
        createdAt: nowIso,
      };

      setState((prev) => {
        const target = prev.bookings.find((b) => b.id === bookingId);
        if (!target || target.status !== 'Booked') return prev;
        if (prev.transactions.some((t) => t.bookingId === bookingId && t.type === 'Refund')) {
          return prev;
        }
        return {
          ...prev,
          bookings: prev.bookings.map((b) =>
            b.id === bookingId
              ? {
                  ...b,
                  status: 'Cancelled',
                  cancelledAt: nowIso,
                  refundAmount: refundInfo.refundAmount,
                }
              : b
          ),
          offers: prev.offers.map((o) =>
            o.id === booking.offerId
              ? {
                  ...o,
                  slots: o.slots.map((s) =>
                    s.id === booking.slotId || s.bookingId === bookingId
                      ? { ...s, isBooked: false, bookingId: null }
                      : s
                  ),
                }
              : o
          ),
          transactions: [...prev.transactions, refundTx],
        };
      });

      addToast({
        type: 'info',
        title: 'Session Cancelled',
        message: `${refundInfo.refundAmount} credit${refundInfo.refundAmount === 1 ? '' : 's'} refunded (${refundInfo.percentage}%). Slot released.`,
      });

      return { ok: true, ...refundInfo, transaction: refundTx };
    },
    [state.bookings, state.currentMemberId, state.transactions, addToast]
  );

  const completeBooking = useCallback(
    (bookingId) => {
      const booking = state.bookings.find((b) => b.id === bookingId);
      if (!booking) {
        return { ok: false, error: 'Booking not found.' };
      }
      if (booking.mentorId !== state.currentMemberId) {
        return { ok: false, error: 'Only the mentor can mark this session completed.' };
      }
      if (booking.status !== 'Booked') {
        return { ok: false, error: 'Only booked sessions can be marked completed.' };
      }
      const alreadyPaid = state.transactions.some(
        (t) =>
          t.bookingId === bookingId &&
          t.type === 'Earning' &&
          t.memberId === booking.mentorId
      );
      if (alreadyPaid) {
        return { ok: false, error: 'Earning already credited for this booking.' };
      }

      const txId = generateUniqueId('TX');
      const nowIso = new Date().toISOString();

      const earningTx = {
        id: txId,
        memberId: booking.mentorId,
        type: 'Earning',
        amount: booking.credits,
        bookingId: booking.id,
        description: `Completed teaching ${booking.skillTitle}`,
        createdAt: nowIso,
      };

      setState((prev) => {
        const target = prev.bookings.find((b) => b.id === bookingId);
        if (!target || target.status !== 'Booked') return prev;
        if (
          prev.transactions.some(
            (t) =>
              t.bookingId === bookingId &&
              t.type === 'Earning' &&
              t.memberId === target.mentorId
          )
        ) {
          return prev;
        }
        return {
          ...prev,
          bookings: prev.bookings.map((b) =>
            b.id === bookingId ? { ...b, status: 'Completed', completedAt: nowIso } : b
          ),
          transactions: [...prev.transactions, earningTx],
        };
      });

      addToast({
        type: 'success',
        title: 'Session Marked Completed!',
        message: `+${booking.credits} credit${booking.credits > 1 ? 's' : ''} added to your wallet.`,
      });

      return { ok: true, earned: booking.credits, transaction: earningTx };
    },
    [state.bookings, state.currentMemberId, state.transactions, addToast]
  );

  const submitReview = useCallback(
    (bookingId, rating, comment) => {
      const booking = state.bookings.find((b) => b.id === bookingId);
      if (!booking) {
        return { ok: false, error: 'Session not found.' };
      }
      if (booking.learnerId !== state.currentMemberId) {
        return { ok: false, error: 'Only the learner can review this session.' };
      }
      if (booking.status !== 'Completed') {
        return { ok: false, error: 'Only completed sessions can be reviewed.' };
      }
      if (state.reviews.some((r) => r.bookingId === bookingId)) {
        return { ok: false, error: 'This session has already been reviewed.' };
      }
      const numericRating = Number(rating);
      if (Number.isNaN(numericRating) || numericRating < 1 || numericRating > 5) {
        return { ok: false, error: 'Rating must be between 1 and 5 stars.' };
      }

      const learner = state.members.find((m) => m.id === state.currentMemberId);
      const newReview = {
        id: generateUniqueId('RV'),
        offerId: booking.offerId,
        bookingId: booking.id,
        learnerId: state.currentMemberId,
        learnerName: learner?.name || 'Student',
        rating: numericRating,
        comment: (comment || '').trim(),
        createdAt: new Date().toISOString(),
      };

      setState((prev) => {
        if (prev.reviews.some((r) => r.bookingId === bookingId)) return prev;
        return {
          ...prev,
          reviews: [newReview, ...prev.reviews],
        };
      });

      addToast({
        type: 'success',
        title: 'Review Submitted',
        message: `Thank you for rating "${booking.skillTitle}" ${numericRating}/5 stars!`,
      });

      return { ok: true, review: newReview };
    },
    [state.bookings, state.currentMemberId, state.reviews, state.members, addToast]
  );

  const createOffer = useCallback(
    ({ title, description, category, level, duration, creditCost, slotTimes }) => {
      if (!title.trim() || !description.trim()) {
        return { ok: false, error: 'Title and description are required.' };
      }
      const numericCost = Number(creditCost);
      if (numericCost < 1 || numericCost > 5) {
        return { ok: false, error: 'Credit cost must be between 1 and 5.' };
      }
      const validSlots = (slotTimes || [])
        .filter((iso) => !isSlotInPast(iso))
        .map((iso) => ({
          id: generateUniqueId('SL'),
          startTime: iso,
          isBooked: false,
          bookingId: null,
        }));

      if (validSlots.length === 0) {
        return { ok: false, error: 'Add at least one future time slot.' };
      }

      const newOffer = {
        id: generateUniqueId('offer'),
        mentorId: state.currentMemberId,
        title: title.trim(),
        description: description.trim(),
        category,
        level,
        duration: Number(duration),
        creditCost: numericCost,
        slots: validSlots,
        createdAt: new Date().toISOString(),
      };

      setState((prev) => ({
        ...prev,
        offers: [newOffer, ...prev.offers],
      }));

      addToast({
        type: 'success',
        title: 'Skill Offer Published!',
        message: `"${newOffer.title}" is now live in the marketplace.`,
      });

      return { ok: true, offer: newOffer };
    },
    [state.currentMemberId, addToast]
  );

  const updateOffer = useCallback(
    (offerId, { title, description, category, level, duration, creditCost, slotTimes }) => {
      const existing = state.offers.find((o) => o.id === offerId);
      if (!existing || existing.mentorId !== state.currentMemberId) {
        return { ok: false, error: 'Offer not found or unauthorized.' };
      }

      const bookedSlots = existing.slots.filter((s) => s.isBooked);
      const bookedTimesSet = new Set(bookedSlots.map((s) => s.startTime));

      const updatedUnbookedSlots = (slotTimes || [])
        .filter((iso) => !bookedTimesSet.has(iso) && !isSlotInPast(iso))
        .map((iso) => {
          const match = existing.slots.find((s) => !s.isBooked && s.startTime === iso);
          return (
            match || {
              id: generateUniqueId('SL'),
              startTime: iso,
              isBooked: false,
              bookingId: null,
            }
          );
        });

      const mergedSlots = [...bookedSlots, ...updatedUnbookedSlots].sort(
        (a, b) => new Date(a.startTime) - new Date(b.startTime)
      );

      setState((prev) => ({
        ...prev,
        offers: prev.offers.map((o) =>
          o.id === offerId
            ? {
                ...o,
                title: title.trim(),
                description: description.trim(),
                category,
                level,
                duration: Number(duration),
                creditCost: Number(creditCost),
                slots: mergedSlots,
              }
            : o
        ),
      }));

      addToast({
        type: 'success',
        title: 'Offer Updated',
        message: `Changes saved for "${title.trim()}".`,
      });

      return { ok: true };
    },
    [state.offers, state.currentMemberId, addToast]
  );

  const deleteOffer = useCallback(
    (offerId) => {
      const existing = state.offers.find((o) => o.id === offerId);
      if (!existing || existing.mentorId !== state.currentMemberId) {
        return { ok: false, error: 'Offer not found or unauthorized.' };
      }

      const hasActiveBookings = state.bookings.some(
        (b) => b.offerId === offerId && b.status === 'Booked'
      );
      if (hasActiveBookings) {
        addToast({
          type: 'error',
          title: 'Cannot Delete Offer',
          message: 'Complete or wait for active learner bookings to clear first.',
        });
        return {
          ok: false,
          error: 'Cannot delete offer while it has active booked sessions.',
        };
      }

      setState((prev) => ({
        ...prev,
        offers: prev.offers.filter((o) => o.id !== offerId),
      }));

      addToast({
        type: 'info',
        title: 'Offer Deleted',
        message: `"${existing.title}" has been removed.`,
      });

      return { ok: true };
    },
    [state.offers, state.bookings, state.currentMemberId, addToast]
  );

  const updateProfile = useCallback(
    (updates) => {
      setState((prev) => ({
        ...prev,
        members: prev.members.map((m) =>
          m.id === prev.currentMemberId ? { ...m, ...updates } : m
        ),
      }));
      addToast({
        type: 'success',
        title: 'Profile Updated',
        message: 'Your member profile changes have been saved.',
      });
    },
    [addToast]
  );

  const updateSettings = useCallback(
    (updates) => {
      setState((prev) => ({
        ...prev,
        settings: { ...prev.settings, ...updates },
      }));
      addToast({
        type: 'success',
        title: 'Settings Saved',
        message: 'Preferences updated in local storage.',
      });
    },
    [addToast]
  );

  const resetDemoData = useCallback(() => {
    const fresh = createSeedData();
    setState(fresh);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
    } catch {
      // ignore
    }
    addToast({
      type: 'success',
      title: 'Demo Data Reset',
      message: 'All members, offers, credits, and sessions restored to fresh defaults.',
    });
  }, [addToast]);

  const value = {
    state,
    currentMember,
    demoMembers,
    enrichedOffers,
    toasts,
    addToast,
    dismissToast,
    getMemberById,
    getMemberLedgerWithBalance,
    getMemberWalletStats,
    getOfferRatingStats,
    validateSlotBooking,
    switchDemoMember,
    bookSession,
    cancelBooking,
    completeBooking,
    submitReview,
    createOffer,
    updateOffer,
    deleteOffer,
    updateProfile,
    updateSettings,
    resetDemoData,
  };

  return (
    <SkillSwapContext.Provider value={value}>{children}</SkillSwapContext.Provider>
  );
}

export function useSkillSwap() {
  const ctx = useContext(SkillSwapContext);
  if (!ctx) {
    throw new Error('useSkillSwap must be used within a SkillSwapProvider');
  }
  return ctx;
}

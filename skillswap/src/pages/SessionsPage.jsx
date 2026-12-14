import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CalendarClock,
  Clock,
  Coins,
  CheckCircle2,
  XCircle,
  Star,
  AlertTriangle,
  BookOpen,
  GraduationCap,
} from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { Avatar } from '../components/Avatar';
import { Modal } from '../components/Modal';
import { StarRating } from '../components/StarRating';
import {
  calculateCancellationRefund,
  formatDateTime,
} from '../utils/dateUtils';

const STATUS_BADGES = {
  Booked: 'bg-[#7C5CFC]/12 text-[#7C5CFC]',
  Completed: 'bg-[#54CBA5]/18 text-[#1E9A74]',
  Cancelled: 'bg-rose-100 text-rose-600',
};

export function SessionsPage() {
  const {
    currentMember,
    state,
    getMemberById,
    cancelBooking,
    completeBooking,
    submitReview,
  } = useSkillSwap();

  const [activeTab, setActiveTab] = useState('learning');
  const [statusFilter, setStatusFilter] = useState('All');

  // Cancel modal state
  const [cancelTarget, setCancelTarget] = useState(null);

  // Review modal state
  const [reviewTarget, setReviewTarget] = useState(null);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');

  const learningSessions = useMemo(
    () =>
      state.bookings
        .filter((b) => b.learnerId === currentMember.id)
        .slice()
        .sort((a, b) => new Date(b.startTime) - new Date(a.startTime)),
    [state.bookings, currentMember.id]
  );

  const teachingSessions = useMemo(
    () =>
      state.bookings
        .filter((b) => b.mentorId === currentMember.id)
        .slice()
        .sort((a, b) => new Date(b.startTime) - new Date(a.startTime)),
    [state.bookings, currentMember.id]
  );

  const rawList = activeTab === 'learning' ? learningSessions : teachingSessions;
  const visibleSessions =
    statusFilter === 'All'
      ? rawList
      : rawList.filter((s) => s.status === statusFilter);

  const cancelPreview = cancelTarget
    ? calculateCancellationRefund(cancelTarget.credits, cancelTarget.startTime)
    : null;

  const handleConfirmCancel = () => {
    if (!cancelTarget) return;
    cancelBooking(cancelTarget.id);
    setCancelTarget(null);
  };

  const handleReviewSubmit = (e) => {
    e.preventDefault();
    if (!reviewTarget) return;
    const res = submitReview(reviewTarget.id, reviewRating, reviewComment);
    if (res.ok) {
      setReviewTarget(null);
      setReviewRating(5);
      setReviewComment('');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header + Tabs */}
      <div className="flex flex-col justify-between gap-4 rounded-[24px] border border-[#252B42]/6 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:p-6">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('learning')}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'learning'
                ? 'bg-[#7C5CFC] text-white shadow-md shadow-[#7C5CFC]/25'
                : 'bg-[#FAF9F6] text-[#252B42]/70 hover:bg-slate-200/70'
            }`}
          >
            <BookOpen className="h-4 w-4" />
            Learning Sessions
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === 'learning'
                  ? 'bg-white/20 text-white'
                  : 'bg-white text-[#252B42]'
              }`}
            >
              {learningSessions.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('teaching')}
            className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-sm font-bold transition ${
              activeTab === 'teaching'
                ? 'bg-[#54CBA5] text-white shadow-md shadow-[#54CBA5]/25'
                : 'bg-[#FAF9F6] text-[#252B42]/70 hover:bg-slate-200/70'
            }`}
          >
            <GraduationCap className="h-4 w-4" />
            Teaching Sessions
            <span
              className={`rounded-full px-2 py-0.5 text-xs ${
                activeTab === 'teaching'
                  ? 'bg-white/20 text-white'
                  : 'bg-white text-[#252B42]'
              }`}
            >
              {teachingSessions.length}
            </span>
          </button>
        </div>

        {/* Status Filter */}
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Booked', 'Completed', 'Cancelled'].map((status) => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${
                statusFilter === status
                  ? 'bg-[#252B42] text-white'
                  : 'bg-[#FAF9F6] text-[#252B42]/65 hover:bg-slate-200/70'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Session Cards */}
      {visibleSessions.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#7C5CFC]/25 bg-white px-6 py-14 text-center">
          <CalendarClock className="h-11 w-11 text-[#7C5CFC]/45" />
          <h3 className="mt-4 font-display text-lg font-bold text-[#252B42]">
            No {statusFilter === 'All' ? '' : `${statusFilter.toLowerCase()} `}
            {activeTab} sessions found
          </h3>
          <p className="mt-1 max-w-md text-sm text-[#252B42]/60">
            {activeTab === 'learning'
              ? 'Explore the marketplace to book your next peer learning session.'
              : 'Create or update your skill offers so other students can book time with you.'}
          </p>
          <Link
            to={activeTab === 'learning' ? '/explore' : '/offers'}
            className="mt-5 rounded-2xl bg-[#7C5CFC] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#7C5CFC]/25"
          >
            {activeTab === 'learning' ? 'Explore Skills' : 'Manage My Offers'}
          </Link>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {visibleSessions.map((session) => {
            const learner = getMemberById(session.learnerId);
            const mentor = getMemberById(session.mentorId);
            const existingReview = state.reviews.find(
              (r) => r.bookingId === session.id
            );

            return (
              <div
                key={session.id}
                className="flex flex-col justify-between rounded-[22px] border border-[#252B42]/6 bg-white p-5 shadow-sm transition hover:shadow-md"
              >
                <div>
                  {/* Top row: Booking ID + Status */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-lg bg-[#FAF9F6] px-2.5 py-1 font-mono text-xs font-bold text-[#252B42]/70">
                      {session.id}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        STATUS_BADGES[session.status] || 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {session.status}
                    </span>
                  </div>

                  {/* Skill Name */}
                  <Link
                    to={`/skills/${session.offerId}`}
                    className="mt-3 block font-display text-lg font-bold text-[#252B42] transition hover:text-[#7C5CFC]"
                  >
                    {session.skillTitle}
                  </Link>

                  {/* Learner & Mentor */}
                  <div className="mt-3 grid grid-cols-2 gap-2.5 rounded-2xl bg-[#FAF9F6] p-3">
                    <div className="flex items-center gap-2">
                      <Avatar member={learner} size="xs" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase text-[#252B42]/45">
                          Learner
                        </p>
                        <p className="truncate text-xs font-bold text-[#252B42]">
                          {learner?.name}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Avatar member={mentor} size="xs" />
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold uppercase text-[#252B42]/45">
                          Mentor
                        </p>
                        <p className="truncate text-xs font-bold text-[#252B42]">
                          {mentor?.name}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Time, Duration, Credits */}
                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-[#252B42]/70">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-[#58B8F5]" />
                      {formatDateTime(session.startTime)} ({session.duration} min)
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-xl bg-[#7C5CFC]/10 px-2.5 py-1 font-bold text-[#7C5CFC]">
                      <Coins className="h-3.5 w-3.5" />
                      {session.credits} credits
                    </span>
                  </div>

                  {session.status === 'Cancelled' &&
                    typeof session.refundAmount === 'number' && (
                      <p className="mt-2.5 rounded-xl bg-[#58B8F5]/12 px-3 py-1.5 text-xs font-semibold text-[#1F88CE]">
                        Refunded {session.refundAmount} credit
                        {session.refundAmount === 1 ? '' : 's'} to learner wallet
                      </p>
                    )}

                  {existingReview && (
                    <div className="mt-3 rounded-2xl border border-[#FFAA5C]/30 bg-[#FFAA5C]/10 p-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#B95B0A]">
                          Your Review
                        </span>
                        <StarRating value={existingReview.rating} size="sm" />
                      </div>
                      {existingReview.comment && (
                        <p className="mt-1 text-xs text-[#252B42]/80">
                          "{existingReview.comment}"
                        </p>
                      )}
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="mt-4 border-t border-slate-100 pt-3.5">
                  {activeTab === 'learning' && session.status === 'Booked' && (
                    <button
                      type="button"
                      onClick={() => setCancelTarget(session)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-bold text-rose-600 transition hover:bg-rose-100 active:scale-[0.98]"
                    >
                      <XCircle className="h-4 w-4" />
                      Cancel Session
                    </button>
                  )}

                  {activeTab === 'learning' &&
                    session.status === 'Completed' &&
                    !existingReview && (
                      <button
                        type="button"
                        onClick={() => {
                          setReviewTarget(session);
                          setReviewRating(5);
                          setReviewComment('');
                        }}
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FFAA5C] px-4 py-2 text-xs font-bold text-white shadow-xs transition hover:bg-[#f09744] active:scale-[0.98]"
                      >
                        <Star className="h-4 w-4 fill-white" />
                        Rate & Review Mentor
                      </button>
                    )}

                  {activeTab === 'teaching' && session.status === 'Booked' && (
                    <button
                      type="button"
                      onClick={() => completeBooking(session.id)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#54CBA5] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition hover:bg-[#43b892] active:scale-[0.98]"
                    >
                      <CheckCircle2 className="h-4 w-4" />
                      Mark Session Completed (+{session.credits} Credits)
                    </button>
                  )}

                  {activeTab === 'teaching' && session.status === 'Completed' && (
                    <p className="text-center text-xs font-semibold text-[#1E9A74]">
                      ✓ +{session.credits} credits earned and credited to your wallet
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Cancel Session Confirmation Modal */}
      <Modal
        isOpen={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        title="Cancel Booked Session?"
        subtitle="Review your refund eligibility before confirming."
      >
        {cancelTarget && cancelPreview && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#FAF9F6] p-4 text-sm">
              <p className="font-bold text-[#252B42]">{cancelTarget.skillTitle}</p>
              <p className="mt-1 text-xs text-[#252B42]/65">
                {cancelTarget.id} • {formatDateTime(cancelTarget.startTime)}
              </p>
            </div>

            <div
              className={`flex items-start gap-3 rounded-2xl border p-4 text-xs ${
                cancelPreview.isFullRefund
                  ? 'border-[#54CBA5]/40 bg-[#54CBA5]/12 text-[#1E9A74]'
                  : 'border-[#FFAA5C]/50 bg-[#FFAA5C]/15 text-[#A55107]'
              }`}
            >
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
              <div>
                <p className="font-bold">{cancelPreview.reason}</p>
                <p className="mt-1">
                  Refund amount:{' '}
                  <strong>
                    +{cancelPreview.refundAmount} credit
                    {cancelPreview.refundAmount === 1 ? '' : 's'}
                  </strong>{' '}
                  (out of {cancelTarget.credits} paid). The slot will be released for other students.
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setCancelTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-[#252B42]/75 hover:bg-slate-50"
              >
                Keep Session
              </button>
              <button
                type="button"
                onClick={handleConfirmCancel}
                className="rounded-xl bg-rose-600 px-5 py-2 text-xs font-bold text-white shadow-sm hover:bg-rose-700"
              >
                Confirm Cancel & Refund +{cancelPreview.refundAmount} cr
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Review Modal */}
      <Modal
        isOpen={Boolean(reviewTarget)}
        onClose={() => setReviewTarget(null)}
        title="Rate Your Learning Session"
        subtitle={reviewTarget ? `How was "${reviewTarget.skillTitle}"?` : ''}
      >
        {reviewTarget && (
          <form onSubmit={handleReviewSubmit} className="space-y-4">
            <div>
              <label className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#252B42]/60">
                Select Star Rating (1–5)
              </label>
              <div className="flex items-center gap-3 rounded-2xl bg-[#FAF9F6] p-4">
                <StarRating
                  value={reviewRating}
                  interactive
                  onChange={setReviewRating}
                  size="lg"
                />
                <span className="text-sm font-bold text-[#252B42]">
                  {reviewRating} / 5 Stars
                </span>
              </div>
            </div>

            <div>
              <label
                htmlFor="review-comment"
                className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#252B42]/60"
              >
                Written Review (Optional)
              </label>
              <textarea
                id="review-comment"
                rows={3}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="Share what helped you most in this session..."
                className="w-full rounded-2xl border border-slate-200 bg-[#FAF9F6] p-3.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              />
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setReviewTarget(null)}
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-bold text-[#252B42]/75"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="rounded-xl bg-[#7C5CFC] px-5 py-2 text-xs font-bold text-white shadow-md shadow-[#7C5CFC]/25 hover:bg-[#6A48F5]"
              >
                Submit Review
              </button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
}

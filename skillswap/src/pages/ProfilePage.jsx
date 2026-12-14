import React, { useEffect, useState } from 'react';
import { Award, Save, Sparkles, Star } from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { Avatar } from '../components/Avatar';
import { StarRating } from '../components/StarRating';
import { formatDate } from '../utils/dateUtils';

export function ProfilePage() {
  const { currentMember, state, getMemberWalletStats, updateProfile } =
    useSkillSwap();

  const [tagline, setTagline] = useState(currentMember.tagline);
  const [university, setUniversity] = useState(currentMember.university);
  const [bio, setBio] = useState(currentMember.bio);
  const [teachInput, setTeachInput] = useState(
    (currentMember.skillsTeach || []).join(', ')
  );
  const [learnInput, setLearnInput] = useState(
    (currentMember.skillsLearn || []).join(', ')
  );

  useEffect(() => {
    setTagline(currentMember.tagline);
    setUniversity(currentMember.university);
    setBio(currentMember.bio);
    setTeachInput((currentMember.skillsTeach || []).join(', '));
    setLearnInput((currentMember.skillsLearn || []).join(', '));
  }, [currentMember]);

  const wallet = getMemberWalletStats(currentMember.id);
  const myOfferIds = new Set(
    state.offers.filter((o) => o.mentorId === currentMember.id).map((o) => o.id)
  );
  const reviewsReceived = state.reviews.filter((r) => myOfferIds.has(r.offerId));
  const avgMentorRating =
    reviewsReceived.length > 0
      ? (
          reviewsReceived.reduce((s, r) => s + r.rating, 0) /
          reviewsReceived.length
        ).toFixed(1)
      : '5.0';

  const handleSave = (e) => {
    e.preventDefault();
    const parseList = (str) =>
      str
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    updateProfile({
      tagline: tagline.trim(),
      university: university.trim(),
      bio: bio.trim(),
      skillsTeach: parseList(teachInput),
      skillsLearn: parseList(learnInput),
    });
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Left Profile Summary */}
      <div className="space-y-6 lg:col-span-5">
        <div className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 text-center shadow-sm">
          <div className="flex justify-center">
            <Avatar member={currentMember} size="xl" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-extrabold text-[#252B42]">
            {currentMember.name}
          </h2>
          <p className="mt-1 text-sm font-semibold text-[#7C5CFC]">
            {currentMember.tagline}
          </p>
          <p className="mt-1 text-xs text-[#252B42]/55">
            {currentMember.university}
          </p>

          <p className="mt-4 rounded-2xl bg-[#FAF9F6] p-4 text-left text-sm leading-relaxed text-[#252B42]/75">
            {currentMember.bio}
          </p>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-100 pt-5">
            <div>
              <p className="font-display text-xl font-extrabold text-[#7C5CFC]">
                {wallet.balance}
              </p>
              <p className="text-[11px] font-semibold text-[#252B42]/55">
                Credits
              </p>
            </div>
            <div>
              <p className="font-display text-xl font-extrabold text-[#54CBA5]">
                {myOfferIds.size}
              </p>
              <p className="text-[11px] font-semibold text-[#252B42]/55">
                Offers
              </p>
            </div>
            <div>
              <p className="inline-flex items-center gap-1 font-display text-xl font-extrabold text-[#FFAA5C]">
                {avgMentorRating}
                <Star className="h-4 w-4 fill-[#FFAA5C] text-[#FFAA5C]" />
              </p>
              <p className="text-[11px] font-semibold text-[#252B42]/55">
                Mentor Rating
              </p>
            </div>
          </div>
        </div>

        {/* Reviews Received */}
        <div className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm">
          <div className="mb-4 flex items-center gap-2">
            <Award className="h-5 w-5 text-[#FFAA5C]" />
            <h3 className="font-display text-base font-bold text-[#252B42]">
              Reviews Received ({reviewsReceived.length})
            </h3>
          </div>
          {reviewsReceived.length === 0 ? (
            <p className="rounded-2xl bg-[#FAF9F6] p-4 text-xs text-[#252B42]/60">
              No learner reviews yet. Complete teaching sessions to build your mentor reputation!
            </p>
          ) : (
            <div className="space-y-3">
              {reviewsReceived.map((rev) => (
                <div key={rev.id} className="rounded-2xl bg-[#FAF9F6] p-3.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#252B42]">
                      {rev.learnerName}
                    </span>
                    <span className="text-[11px] text-[#252B42]/45">
                      {formatDate(rev.createdAt)}
                    </span>
                  </div>
                  <div className="mt-1">
                    <StarRating value={rev.rating} size="sm" />
                  </div>
                  {rev.comment && (
                    <p className="mt-1.5 text-xs text-[#252B42]/75">
                      "{rev.comment}"
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Edit Profile Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSave}
          className="rounded-[24px] border border-[#252B42]/6 bg-white p-6 shadow-sm sm:p-8"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#7C5CFC]/10 px-3 py-1 text-xs font-bold text-[#7C5CFC]">
                <Sparkles className="h-3.5 w-3.5" />
                Edit Student Profile
              </span>
              <h3 className="mt-2 font-display text-xl font-bold text-[#252B42]">
                Personalize {currentMember.shortName}'s Profile
              </h3>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Headline / Specialty
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Program & Year
              </label>
              <input
                type="text"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Bio
              </label>
              <textarea
                rows={4}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Skills I Can Teach (comma-separated)
              </label>
              <input
                type="text"
                value={teachInput}
                onChange={(e) => setTeachInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-bold text-[#252B42]/70">
                Skills I Want to Learn (comma-separated)
              </label>
              <input
                type="text"
                value={learnInput}
                onChange={(e) => setLearnInput(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-4 py-2.5 text-sm text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            className="mt-6 inline-flex items-center gap-2 rounded-2xl bg-[#7C5CFC] px-6 py-3 text-sm font-bold text-white shadow-md shadow-[#7C5CFC]/25 transition hover:bg-[#6A48F5] active:scale-[0.98]"
          >
            <Save className="h-4 w-4" />
            Save Profile Changes
          </button>
        </form>
      </div>
    </div>
  );
}

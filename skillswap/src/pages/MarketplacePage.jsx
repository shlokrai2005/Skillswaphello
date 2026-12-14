import React, { useEffect, useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X, Sparkles } from 'lucide-react';
import { useSkillSwap } from '../context/SkillSwapContext';
import { CATEGORIES, CATEGORY_META, LEVELS } from '../data/seedData';
import { SkillCard } from '../components/SkillCard';

function CardSkeleton() {
  return (
    <div className="animate-pulse rounded-[22px] border border-[#252B42]/6 bg-white p-5">
      <div className="mb-4 flex justify-between">
        <div className="h-6 w-28 rounded-full bg-slate-200" />
        <div className="h-6 w-20 rounded-full bg-slate-100" />
      </div>
      <div className="h-5 w-3/4 rounded-lg bg-slate-200" />
      <div className="mt-2 h-4 w-full rounded-lg bg-slate-100" />
      <div className="mt-1.5 h-4 w-5/6 rounded-lg bg-slate-100" />
      <div className="mt-5 h-14 w-full rounded-2xl bg-slate-100" />
      <div className="mt-5 h-10 w-full rounded-xl bg-slate-200" />
    </div>
  );
}

export function MarketplacePage() {
  const { enrichedOffers, currentMember } = useSkillSwap();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLevel, setSelectedLevel] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 180);
    return () => clearTimeout(timer);
  }, []);

  const filteredOffers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = enrichedOffers.filter((offer) => {
      const matchesQuery =
        !query ||
        offer.title.toLowerCase().includes(query) ||
        offer.description.toLowerCase().includes(query) ||
        offer.category.toLowerCase().includes(query) ||
        (offer.mentor?.name || '').toLowerCase().includes(query);

      const matchesCategory =
        selectedCategory === 'All' || offer.category === selectedCategory;

      const matchesLevel =
        selectedLevel === 'All' || offer.level === selectedLevel;

      return matchesQuery && matchesCategory && matchesLevel;
    });

    const sorted = matched.slice();
    if (sortBy === 'lowest-cost') {
      sorted.sort((a, b) => a.creditCost - b.creditCost);
    } else if (sortBy === 'highest-rating') {
      sorted.sort((a, b) => {
        if (b.averageRating !== a.averageRating) {
          return b.averageRating - a.averageRating;
        }
        return b.reviewCount - a.reviewCount;
      });
    } else if (sortBy === 'most-slots') {
      sorted.sort((a, b) => b.availableSlotsCount - a.availableSlotsCount);
    } else {
      // Featured: put available offers before fully booked ones
      sorted.sort((a, b) => {
        if (a.isFullyBooked !== b.isFullyBooked) {
          return a.isFullyBooked ? 1 : -1;
        }
        return b.averageRating - a.averageRating;
      });
    }

    return sorted;
  }, [enrichedOffers, searchQuery, selectedCategory, selectedLevel, sortBy]);

  const hasActiveFilters =
    searchQuery !== '' ||
    selectedCategory !== 'All' ||
    selectedLevel !== 'All' ||
    sortBy !== 'featured';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedLevel('All');
    setSortBy('featured');
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="rounded-[24px] border border-[#7C5CFC]/15 bg-gradient-to-r from-[#7C5CFC]/8 via-white to-[#58B8F5]/10 p-6 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#7C5CFC]/12 px-3 py-1 text-xs font-bold text-[#7C5CFC]">
              <Sparkles className="h-3.5 w-3.5" />
              Peer Learning Marketplace
            </span>
            <h2 className="mt-2 font-display text-2xl font-extrabold text-[#252B42]">
              Explore {enrichedOffers.length} Student-Led Skill Offers
            </h2>
            <p className="mt-1 text-sm text-[#252B42]/65">
              Book 30 or 60-minute 1-on-1 sessions using your time-banked credits.
            </p>
          </div>
          <div className="rounded-2xl bg-white px-4 py-2.5 text-xs font-semibold text-[#252B42]/70 shadow-xs ring-1 ring-slate-100">
            Showing <strong className="text-[#7C5CFC]">{filteredOffers.length}</strong> of{' '}
            {enrichedOffers.length} offers
          </div>
        </div>
      </div>

      {/* Search & Filters Panel */}
      <div className="rounded-[22px] border border-[#252B42]/6 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-3 md:grid-cols-12">
          {/* Search Input */}
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-[#252B42]/40" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by skill title or mentor name..."
              className="w-full rounded-2xl border border-slate-200 bg-[#FAF9F6] py-2.5 pl-10 pr-9 text-sm text-[#252B42] placeholder:text-[#252B42]/45 focus:border-[#7C5CFC] focus:bg-white focus:outline-none focus:ring-3 focus:ring-[#7C5CFC]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-0.5 text-[#252B42]/45 hover:bg-slate-200"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          {/* Category Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              aria-label="Filter by category"
            >
              <option value="All">All Categories</option>
              {CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {CATEGORY_META[cat]?.emoji} {cat}
                </option>
              ))}
            </select>
          </div>

          {/* Level Dropdown */}
          <div className="md:col-span-2">
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              aria-label="Filter by skill level"
            >
              <option value="All">All Levels</option>
              {LEVELS.map((lvl) => (
                <option key={lvl} value={lvl}>
                  {lvl}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Dropdown */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="w-full rounded-2xl border border-slate-200 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-[#252B42] focus:border-[#7C5CFC] focus:bg-white focus:outline-none"
              aria-label="Sort offers"
            >
              <option value="featured">Sort: Recommended</option>
              <option value="lowest-cost">Lowest Credit Cost</option>
              <option value="highest-rating">Highest Rating</option>
              <option value="most-slots">Most Available Slots</option>
            </select>
          </div>
        </div>

        {/* Category Quick Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('All')}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              selectedCategory === 'All'
                ? 'bg-[#7C5CFC] text-white shadow-xs'
                : 'bg-[#FAF9F6] text-[#252B42]/70 hover:bg-slate-200/70'
            }`}
          >
            All
          </button>
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(active ? 'All' : cat)}
                className={`inline-flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#7C5CFC] text-white shadow-xs'
                    : 'bg-[#FAF9F6] text-[#252B42]/70 hover:bg-slate-200/70'
                }`}
              >
                <span>{CATEGORY_META[cat]?.emoji}</span>
                {cat}
              </button>
            );
          })}

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="ml-auto inline-flex items-center gap-1 rounded-full border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 transition hover:bg-rose-100"
            >
              <SlidersHorizontal className="h-3 w-3" />
              Reset Filters
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      {isLoading ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((idx) => (
            <CardSkeleton key={idx} />
          ))}
        </div>
      ) : filteredOffers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-[24px] border border-dashed border-[#7C5CFC]/30 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-[#7C5CFC]/10 text-3xl">
            🔍
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-[#252B42]">
            No matching skill offers found
          </h3>
          <p className="mt-2 max-w-md text-sm text-[#252B42]/60">
            Try clearing your search query or switching to a different category or skill level.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 rounded-2xl bg-[#7C5CFC] px-6 py-2.5 text-sm font-bold text-white shadow-md shadow-[#7C5CFC]/25 transition hover:bg-[#6A48F5]"
          >
            Clear All Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredOffers.map((offer) => (
            <SkillCard
              key={offer.id}
              offer={offer}
              currentMemberId={currentMember.id}
            />
          ))}
        </div>
      )}
    </div>
  );
}

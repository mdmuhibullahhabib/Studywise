"use client";

import { useState, useMemo, useEffect, useCallback } from "react";
import type { MentorCardData } from "@/components/mentor/MentorGridCard";
import { MentorsHero } from "@/components/mentor/MentorsHero";
import { MentorsFilterSidebar } from "@/components/mentor/MentorsFilterSidebar";
import { MentorsGridWithSort } from "@/components/mentor/MentorPaginationOrSort";
import { FeaturedMentorWideCard } from "@/components/mentor/FeaturedMentorWideCard";
import { NotSureMentorCta } from "@/components/mentor/NotSureMentorCta";
import {
  filterMentors,
  normalizeCountryValue,
  normalizeSortValue,
  type MentorFilterState,
  type MentorSortOption,
} from "@/lib/mentor-filters";

interface MentorsPageClientProps {
  initialMentors: MentorCardData[];
  initialFilters?: {
    q?: string;
    country?: string;
    subject?: string;
    rating?: string;
    sort?: string;
  };
}

export function MentorsPageClient({
  initialMentors,
  initialFilters = {},
}: MentorsPageClientProps) {
  const [filters, setFilters] = useState<MentorFilterState>({
    q: initialFilters.q ?? "",
    country: normalizeCountryValue(initialFilters.country),
    subject: initialFilters.subject ?? "",
    rating: initialFilters.rating ?? "",
    sort: normalizeSortValue(initialFilters.sort),
  });

  // Derive filtered mentors instantly on the client without any server round trip
  const filteredMentors = useMemo(
    () =>
      filterMentors(initialMentors, {
        q: filters.q,
        country: filters.country,
        subject: filters.subject,
        rating: filters.rating,
      }),
    [initialMentors, filters.q, filters.country, filters.subject, filters.rating]
  );

  const hasActiveFilters = Boolean(
    filters.q.trim() || filters.country || filters.subject || filters.rating
  );

  // Sync filter & sort state to URL silently without page reload or scroll jump
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams();
    if (filters.q.trim()) params.set("q", filters.q.trim());
    if (filters.country) params.set("country", filters.country);
    if (filters.subject) params.set("subject", filters.subject);
    if (filters.rating) params.set("rating", filters.rating);
    if (filters.sort !== "recommended") params.set("sort", filters.sort);

    const qs = params.toString();
    const nextUrl = qs ? `/mentors?${qs}` : "/mentors";
    const currentUrl = window.location.pathname + window.location.search;
    if (currentUrl !== nextUrl) {
      window.history.replaceState(window.history.state, "", nextUrl);
    }
  }, [filters]);

  // Restore state on browser Back / Forward navigation
  useEffect(() => {
    const handlePopState = () => {
      const sp = new URLSearchParams(window.location.search);
      setFilters({
        q: sp.get("q") ?? "",
        country: normalizeCountryValue(sp.get("country")),
        subject: sp.get("subject") ?? "",
        rating: sp.get("rating") ?? "",
        sort: normalizeSortValue(sp.get("sort")),
      });
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const handleSearchChange = useCallback((q: string) => {
    setFilters((prev) => ({ ...prev, q }));
  }, []);

  const handleCountryChange = useCallback((country: string) => {
    setFilters((prev) => ({ ...prev, country: normalizeCountryValue(country) }));
  }, []);

  const handleSubjectChange = useCallback((subject: string) => {
    setFilters((prev) => ({ ...prev, subject }));
  }, []);

  const handleRatingChange = useCallback((rating: string) => {
    setFilters((prev) => ({ ...prev, rating }));
  }, []);

  const handleSortChange = useCallback((sort: MentorSortOption) => {
    setFilters((prev) => ({ ...prev, sort }));
  }, []);

  const handleResetAll = useCallback(() => {
    setFilters((prev) => ({
      ...prev,
      q: "",
      country: "",
      subject: "",
      rating: "",
    }));
  }, []);

  return (
    <main className="min-h-screen w-full bg-[#FAFBF9] pb-20 text-[#0F1E17]">
      {/* 1. Hero Search */}
      <MentorsHero
        searchQuery={filters.q}
        currentCountry={filters.country}
        currentSubject={filters.subject}
        onSearchChange={handleSearchChange}
        onCountryToggle={handleCountryChange}
        onSubjectToggle={handleSubjectChange}
      />

      {/* 2. Main Content Grid */}
      <div className="relative z-10 mx-auto mt-8 w-full max-w-7xl px-4 sm:mt-12 sm:px-6 lg:px-8">
        <div>
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            
            {/* Sidebar Filters */}
            <div className="lg:col-span-3">
              <MentorsFilterSidebar
                currentSubject={filters.subject}
                currentRating={filters.rating}
                currentCountry={filters.country}
                currentQ={filters.q}
                onSubjectChange={handleSubjectChange}
                onRatingChange={handleRatingChange}
                onCountryChange={handleCountryChange}
                onResetAll={handleResetAll}
              />
            </div>

            {/* Results & Sorter */}
            <div className="lg:col-span-9">
              <MentorsGridWithSort
                initialMentors={filteredMentors}
                currentSort={filters.sort}
                onSortChange={handleSortChange}
                hasActiveFilters={hasActiveFilters}
                onResetFilters={handleResetAll}
              />

              {/* Highlighted Banner */}
              {/* <div className="mt-12">
                <FeaturedMentorWideCard />
              </div> */}
            </div>

          </div>
        </div>
      </div>

      {/* Bottom Conversion CTA */}
      <div className="mt-14 sm:mt-20">
        <NotSureMentorCta />
      </div>
    </main>
  );
}

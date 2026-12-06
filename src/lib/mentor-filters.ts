import type { MentorCardData } from "@/components/mentor/mentor-card";

export type MentorSortOption =
  | "recommended"
  | "rating"
  | "price"
  | "price-desc"
  | "experience";

export interface MentorFilterState {
  q: string;
  country: string;
  subject: string;
  rating: string;
  sort: MentorSortOption;
}

const EUROPEAN_COUNTRIES = new Set([
  "uk",
  "united kingdom",
  "germany",
  "france",
  "netherlands",
  "sweden",
  "switzerland",
  "ireland",
  "italy",
  "spain",
  "europe",
]);

/**
 * Normalizes URL or user-entered country strings to match the sidebar <select> values
 * while preserving unrecognized values so URL query strings remain valid.
 */
export function normalizeCountryValue(country?: string | null): string {
  if (!country) return "";
  const lower = country.trim().toLowerCase();
  if (lower === "uk" || lower === "united kingdom") return "UK";
  if (lower === "usa" || lower === "us" || lower === "united states") return "USA";
  if (lower === "canada") return "Canada";
  if (lower === "germany") return "Germany";
  if (lower === "australia") return "Australia";
  return country.trim();
}

/**
 * Normalizes sort query strings to supported sort keys.
 */
export function normalizeSortValue(sort?: string | null): MentorSortOption {
  const lower = (sort ?? "").trim().toLowerCase();
  if (lower === "rating") return "rating";
  if (lower === "price" || lower === "price-asc") return "price";
  if (lower === "price-desc") return "price-desc";
  if (lower === "experience") return "experience";
  return "recommended";
}

function expandCountryAliases(value: string): string[] {
  const lower = value.toLowerCase().trim();
  if (lower === "uk" || lower === "united kingdom") {
    return ["uk", "united kingdom", "england", "scotland", "wales"];
  }
  if (lower === "usa" || lower === "us" || lower === "united states") {
    return ["usa", "us", "united states", "united states of america"];
  }
  return [lower];
}

export function matchesCountryFilter(
  mentorCountry: string | null | undefined,
  selectedCountry: string
): boolean {
  const target = selectedCountry.trim().toLowerCase();
  if (!target) return true;
  if (!mentorCountry) return false;

  const actual = mentorCountry.trim().toLowerCase();
  if (target === "europe") {
    return EUROPEAN_COUNTRIES.has(actual);
  }

  const targetAliases = expandCountryAliases(target);
  return targetAliases.some(
    (alias) => actual === alias || actual.includes(alias) || alias.includes(actual)
  );
}

export function matchesSubjectFilter(
  mentor: MentorCardData,
  selectedSubject: string
): boolean {
  const target = selectedSubject.trim().toLowerCase();
  if (!target) return true;

  const haystack = [
    mentor.title,
    mentor.bio ?? "",
    mentor.studyLevel ?? "",
    ...(mentor.expertise ?? []),
    ...(mentor.subjects ?? []),
  ]
    .join(" ")
    .toLowerCase();

  if (haystack.includes(target)) return true;

  // Handle singular/plural variations (e.g. "Scholarships" -> "Scholarship")
  if (target.endsWith("s") && haystack.includes(target.slice(0, -1))) {
    return true;
  }

  return false;
}

export function matchesRatingFilter(
  mentorRating: number | undefined,
  selectedRating: string
): boolean {
  if (!selectedRating.trim()) return true;
  const minRating = Number(selectedRating);
  if (Number.isNaN(minRating) || minRating <= 0) return true;
  return (mentorRating ?? 0) >= minRating;
}

export function matchesSearchQuery(mentor: MentorCardData, query: string): boolean {
  const trimmed = query.trim().toLowerCase();
  if (!trimmed) return true;

  const countryAliases = mentor.country ? expandCountryAliases(mentor.country) : [];
  const searchableText = [
    mentor.name,
    mentor.title,
    mentor.university ?? "",
    mentor.country ?? "",
    mentor.studyLevel ?? "",
    mentor.bio ?? "",
    ...countryAliases,
    ...(mentor.expertise ?? []),
    ...(mentor.subjects ?? []),
  ]
    .join(" ")
    .toLowerCase();

  const tokens = trimmed.split(/\s+/).filter(Boolean);
  return tokens.every((token) => {
    if (searchableText.includes(token)) return true;
    // Match plural forms like "scholarships" -> "scholarship"
    if (token.length > 3 && token.endsWith("s") && searchableText.includes(token.slice(0, -1))) {
      return true;
    }
    // Match UK / USA abbreviations in free text search
    if (token === "uk" && searchableText.includes("united kingdom")) return true;
    if ((token === "usa" || token === "us") && searchableText.includes("united states")) return true;
    return false;
  });
}

export function filterMentors(
  mentors: MentorCardData[],
  filters: Pick<MentorFilterState, "q" | "country" | "subject" | "rating">
): MentorCardData[] {
  return mentors.filter(
    (mentor) =>
      matchesSearchQuery(mentor, filters.q) &&
      matchesCountryFilter(mentor.country, filters.country) &&
      matchesSubjectFilter(mentor, filters.subject) &&
      matchesRatingFilter(mentor.ratingAverage, filters.rating)
  );
}

export function sortMentors(
  mentors: MentorCardData[],
  sort: MentorSortOption
): MentorCardData[] {
  const list = [...mentors];
  return list.sort((a, b) => {
    switch (sort) {
      case "rating": {
        const diff = (b.ratingAverage ?? 0) - (a.ratingAverage ?? 0);
        if (Math.abs(diff) > 0.001) return diff;
        const countDiff = (b.ratingCount ?? 0) - (a.ratingCount ?? 0);
        if (countDiff !== 0) return countDiff;
        return a.name.localeCompare(b.name);
      }
      case "price": {
        const diff = (a.hourlyRate ?? 0) - (b.hourlyRate ?? 0);
        if (diff !== 0) return diff;
        const ratingDiff = (b.ratingAverage ?? 0) - (a.ratingAverage ?? 0);
        if (Math.abs(ratingDiff) > 0.001) return ratingDiff;
        return a.name.localeCompare(b.name);
      }
      case "price-desc": {
        const diff = (b.hourlyRate ?? 0) - (a.hourlyRate ?? 0);
        if (diff !== 0) return diff;
        const ratingDiff = (b.ratingAverage ?? 0) - (a.ratingAverage ?? 0);
        if (Math.abs(ratingDiff) > 0.001) return ratingDiff;
        return a.name.localeCompare(b.name);
      }
      case "experience": {
        const expA = a.sessionCount ?? a.ratingCount ?? 0;
        const expB = b.sessionCount ?? b.ratingCount ?? 0;
        if (expB !== expA) return expB - expA;
        const ratingDiff = (b.ratingAverage ?? 0) - (a.ratingAverage ?? 0);
        if (Math.abs(ratingDiff) > 0.001) return ratingDiff;
        return a.name.localeCompare(b.name);
      }
      case "recommended":
      default: {
        const scoreA = (a.ratingAverage ?? 0) * 10 + (a.sessionCount ?? a.ratingCount ?? 0);
        const scoreB = (b.ratingAverage ?? 0) * 10 + (b.sessionCount ?? b.ratingCount ?? 0);
        const diff = scoreB - scoreA;
        if (Math.abs(diff) > 0.001) return diff;
        return a.name.localeCompare(b.name);
      }
    }
  });
}

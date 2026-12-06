// "use client";

// import { useState, useMemo, useEffect } from "react";
// import { motion } from "framer-motion";
// import {
//   Sparkles,
//   Briefcase,
//   Star,
//   ArrowDownWideNarrow,
//   ArrowUpWideNarrow,
//   SearchX,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react";
// import { MentorGridCard, MentorCardData } from "@/components/mentor/MentorGridCard";
// import {
//   normalizeSortValue,
//   sortMentors,
//   type MentorSortOption,
// } from "@/lib/mentor-filters";

// interface MentorsGridWithSortProps {
//   initialMentors: MentorCardData[];
//   initialSort?: string;
//   currentSort?: MentorSortOption;
//   onSortChange?: (sort: MentorSortOption) => void;
//   hasActiveFilters?: boolean;
//   onResetFilters?: () => void;
// }

// const PAGE_SIZE = 9;

// export function MentorsGridWithSort({
//   initialMentors,
//   initialSort = "recommended",
//   currentSort: controlledSort,
//   onSortChange,
//   hasActiveFilters = false,
//   onResetFilters,
// }: MentorsGridWithSortProps) {
//   const [internalSort, setInternalSort] = useState<MentorSortOption>(
//     normalizeSortValue(initialSort)
//   );
//   const [currentPage, setCurrentPage] = useState(1);

//   const activeSort = controlledSort ?? internalSort;

//   const sortedMentors = useMemo(
//     () => sortMentors(initialMentors, activeSort),
//     [initialMentors, activeSort]
//   );

//   // Reset pagination to page 1 when filtered mentor set or sort order changes
//   useEffect(() => {
//     setCurrentPage(1);
//   }, [initialMentors, activeSort]);

//   const totalPages = Math.max(1, Math.ceil(sortedMentors.length / PAGE_SIZE));
//   const safePage = Math.min(currentPage, totalPages);
//   const paginatedMentors = useMemo(() => {
//     if (sortedMentors.length <= PAGE_SIZE) return sortedMentors;
//     const start = (safePage - 1) * PAGE_SIZE;
//     return sortedMentors.slice(start, start + PAGE_SIZE);
//   }, [sortedMentors, safePage]);

//   const handleSortChange = (sortKey: MentorSortOption) => {
//     if (sortKey === activeSort) return;
//     if (onSortChange) {
//       onSortChange(sortKey);
//       return;
//     }

//     setInternalSort(sortKey);
//     if (typeof window !== "undefined") {
//       const url = new URL(window.location.href);
//       if (sortKey === "recommended") {
//         url.searchParams.delete("sort");
//       } else {
//         url.searchParams.set("sort", sortKey);
//       }
//       window.history.replaceState(window.history.state, "", url.toString());
//     }
//   };

//   const sortOptions: {
//     key: MentorSortOption;
//     label: string;
//     icon: React.ComponentType<{ className?: string }>;
//   }[] = [
//     { key: "recommended", label: "Popularity", icon: Sparkles },
//     { key: "rating", label: "Highest Rated", icon: Star },
//     { key: "price", label: "Lowest Price", icon: ArrowDownWideNarrow },
//     { key: "price-desc", label: "Highest Price", icon: ArrowUpWideNarrow },
//     { key: "experience", label: "Most Experienced", icon: Briefcase },
//   ];

//   return (
//     <div>
//       {/* Sorter Header Bar */}
//       <div className="flex flex-col gap-4 border-b border-[#E0E8E3] pb-5 sm:flex-row sm:items-center sm:justify-between">
//         <div className="flex items-center gap-2 text-[14px] text-[#556960]">
//           {/* <div className=""> */}
//           <span>Showing</span>
//           <strong className="inline-flex items-center rounded-lg bg-[#EBF4F0] px-2.5 py-0.5 font-bold text-[#1C3E30]">
//             {sortedMentors.length}
//           </strong>
          
//           <span>verified {sortedMentors.length === 1 ? "mentor" : "mentors"}</span>
//         </div>

//         <div className="flex flex-wrap items-center gap-2">
//           <span className="text-[13px] font-medium text-[#708078]">Sort by:</span>

//           <div className="flex flex-wrap items-center gap-1 rounded-2xl sm:rounded-full border border-[#DCE4DF] bg-[#F2F6F4] p-1 w-full sm:w-auto">
//             {sortOptions.map((item) => {
//               const active = activeSort === item.key;
//               const Icon = item.icon;
//               return (
//                 <button
//                   key={item.key}
//                   type="button"
//                   aria-pressed={active}
//                   onClick={() => handleSortChange(item.key)}
//                   className={`flex h-[34px] flex-1 sm:flex-initial justify-center items-center gap-1.5 rounded-xl sm:rounded-full px-3 text-[12px] sm:text-[12.5px] font-semibold transition-all duration-200 active:scale-95 whitespace-nowrap ${
//                     active
//                       ? "bg-[#1C3E30] text-white shadow-xs"
//                       : "text-[#556960] hover:text-[#0F1E17]"
//                   }`}
//                 >
//                   <Icon className={`h-3.5 w-3.5 ${active ? "text-white" : "text-[#708078]"}`} />
//                   <span>{item.label}</span>
//                 </button>
//               );
//             })}
//           </div>
//         </div>
//       </div>

//       {/* Grid or Empty State with Smooth Motion Layout Animation */}
//       {sortedMentors.length === 0 ? (
//         <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-[#E0E8E3] bg-white py-20 text-center shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
//           <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF4F0] text-[#36887F]">
//             <SearchX className="h-7 w-7" />
//           </div>
//           <h3 className="mt-4 font-serif text-2xl font-bold text-[#0F1E17]">
//             No mentors found
//           </h3>
//           <p className="mt-2 text-[15px] text-[#556960]">
//             Try adjusting your search criteria, clearing filters, or checking back later.
//           </p>
//           {hasActiveFilters && onResetFilters && (
//             <button
//               type="button"
//               onClick={onResetFilters}
//               className="mt-5 rounded-full bg-[#1C3E30] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#36887F]"
//             >
//               Reset all filters
//             </button>
//           )}
//         </div>
//       ) : (
//         <>
//           <motion.div
//             layout
//             className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
//           >
//             {paginatedMentors.map((mentor) => (
//               <motion.div
//                 key={mentor.id}
//                 layout
//                 transition={{ duration: 0.35, ease: "easeInOut" }}
//               >
//                 <MentorGridCard mentor={mentor} />
//               </motion.div>
//             ))}
//           </motion.div>

//           {/* Client-side Pagination (renders only when results exceed one page) */}
//           {totalPages > 1 && (
//             <nav
//               aria-label="Mentors pagination"
//               className="mt-8 flex items-center justify-center gap-2"
//             >
//               <button
//                 type="button"
//                 onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
//                 disabled={safePage === 1}
//                 className="flex h-9 items-center gap-1 rounded-full border border-[#DCE4DF] bg-white px-3.5 text-[13px] font-semibold text-[#1C3E30] transition-colors hover:border-[#36887F] disabled:cursor-not-allowed disabled:opacity-45"
//               >
//                 <ChevronLeft className="h-4 w-4" />
//                 <span>Previous</span>
//               </button>

//               {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
//                 <button
//                   key={pageNum}
//                   type="button"
//                   aria-current={pageNum === safePage ? "page" : undefined}
//                   onClick={() => setCurrentPage(pageNum)}
//                   className={`flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
//                     pageNum === safePage
//                       ? "bg-[#1C3E30] text-white"
//                       : "border border-[#DCE4DF] bg-white text-[#556960] hover:border-[#36887F] hover:text-[#1C3E30]"
//                   }`}
//                 >
//                   {pageNum}
//                 </button>
//               ))}

//               <button
//                 type="button"
//                 onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
//                 disabled={safePage === totalPages}
//                 className="flex h-9 items-center gap-1 rounded-full border border-[#DCE4DF] bg-white px-3.5 text-[13px] font-semibold text-[#1C3E30] transition-colors hover:border-[#36887F] disabled:cursor-not-allowed disabled:opacity-45"
//               >
//                 <span>Next</span>
//                 <ChevronRight className="h-4 w-4" />
//               </button>
//             </nav>
//           )}
//         </>
//       )}
//     </div>
//   );
// }

// export function MentorPaginationOrSort({ totalCount: _totalCount }: { totalCount: number }) {
//   return null;
// }


"use client";

import { useState, useMemo, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Briefcase,
  Star,
  ArrowDownWideNarrow,
  ArrowUpWideNarrow,
  SearchX,
  ChevronLeft,
  ChevronRight,
  BadgeCheck,
} from "lucide-react";
import { MentorGridCard, MentorCardData } from "@/components/mentor/MentorGridCard";
import {
  normalizeSortValue,
  sortMentors,
  type MentorSortOption,
} from "@/lib/mentor-filters";

interface MentorsGridWithSortProps {
  initialMentors: MentorCardData[];
  initialSort?: string;
  currentSort?: MentorSortOption;
  onSortChange?: (sort: MentorSortOption) => void;
  hasActiveFilters?: boolean;
  onResetFilters?: () => void;
}

const PAGE_SIZE = 9;

export function MentorsGridWithSort({
  initialMentors,
  initialSort = "recommended",
  currentSort: controlledSort,
  onSortChange,
  hasActiveFilters = false,
  onResetFilters,
}: MentorsGridWithSortProps) {
  const [internalSort, setInternalSort] = useState<MentorSortOption>(
    normalizeSortValue(initialSort)
  );
  const [currentPage, setCurrentPage] = useState(1);

  const activeSort = controlledSort ?? internalSort;

  const sortedMentors = useMemo(
    () => sortMentors(initialMentors, activeSort),
    [initialMentors, activeSort]
  );

  // Reset pagination to page 1 when filtered mentor set or sort order changes
  useEffect(() => {
    setCurrentPage(1);
  }, [initialMentors, activeSort]);

  const totalPages = Math.max(1, Math.ceil(sortedMentors.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedMentors = useMemo(() => {
    if (sortedMentors.length <= PAGE_SIZE) return sortedMentors;
    const start = (safePage - 1) * PAGE_SIZE;
    return sortedMentors.slice(start, start + PAGE_SIZE);
  }, [sortedMentors, safePage]);

  const handleSortChange = (sortKey: MentorSortOption) => {
    if (sortKey === activeSort) return;
    if (onSortChange) {
      onSortChange(sortKey);
      return;
    }

    setInternalSort(sortKey);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (sortKey === "recommended") {
        url.searchParams.delete("sort");
      } else {
        url.searchParams.set("sort", sortKey);
      }
      window.history.replaceState(window.history.state, "", url.toString());
    }
  };

  const sortOptions: {
    key: MentorSortOption;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: "recommended", label: "Popularity", icon: Sparkles },
    { key: "rating", label: "Highest Rated", icon: Star },
    { key: "price", label: "Lowest Price", icon: ArrowDownWideNarrow },
    { key: "price-desc", label: "Highest Price", icon: ArrowUpWideNarrow },
    { key: "experience", label: "Most Experienced", icon: Briefcase },
  ];

  return (
    <div>
      {/* Sorter Header Bar (Compact width, crisp 2-line left count & high-contrast text) */}
      <div className="flex flex-col gap-3.5 border-b border-[#E0E8E3] pb-4 lg:flex-row lg:items-center lg:justify-between">
        {/* Left: 2-line Stacked Result Counter */}
        <div className="flex flex-col justify-center shrink-0">
          <div className="flex items-center gap-1.5 text-[14px] font-medium text-[#2E4038]">
            <span>Showing</span>
            <strong className="inline-flex items-center justify-center rounded-md bg-[#E3F0EA] px-2 py-0.5 text-[13.5px] font-bold text-[#1C3E30] ring-1 ring-[#1C3E30]/10">
              {sortedMentors.length}
            </strong>
          </div>
          <div className="mt-0.5 flex items-center gap-1 text-[12.5px] font-semibold text-[#36887F] whitespace-nowrap">
            <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
            <span>
              verified {sortedMentors.length === 1 ? "mentor" : "mentors"}
            </span>
          </div>
        </div>

        {/* Right: Sort Label + Compact Pill Bar */}
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-2.5">
          <span className="shrink-0 text-[13px] font-semibold text-[#3D5249]">
            Sort by:
          </span>

          <div className="flex flex-wrap items-center gap-1 rounded-2xl border border-[#D4E0D9] bg-[#F2F6F4] p-1 sm:flex-nowrap sm:rounded-full">
            {sortOptions.map((item) => {
              const active = activeSort === item.key;
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleSortChange(item.key)}
                  className={`relative flex h-[32px] flex-1 items-center justify-center gap-1.5 rounded-xl px-2.5 text-[12px] font-semibold transition-colors duration-200 active:scale-95 whitespace-nowrap sm:flex-initial sm:rounded-full xl:px-3 xl:text-[12.5px] ${
                    active
                      ? "text-white"
                      : "text-[#3D5249] hover:bg-white/60 hover:text-[#0F1E17]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="mentor-sort-active-pill"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                      className="absolute inset-0 rounded-xl bg-[#1C3E30] shadow-xs sm:rounded-full"
                    />
                  )}
                  <Icon
                    className={`relative z-10 h-3.5 w-3.5 shrink-0 ${
                      active ? "text-[#9CE5DC]" : "text-[#556960]"
                    }`}
                  />
                  <span className="relative z-10">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Grid or Empty State with Smooth Motion Layout Animation */}
      {sortedMentors.length === 0 ? (
        <div className="mt-8 flex flex-col items-center justify-center rounded-3xl border border-[#E0E8E3] bg-white py-20 text-center shadow-[0_4px_24px_rgba(0,0,0,0.02)]">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EBF4F0] text-[#36887F]">
            <SearchX className="h-7 w-7" />
          </div>
          <h3 className="mt-4 font-serif text-2xl font-bold text-[#0F1E17]">
            No mentors found
          </h3>
          <p className="mt-2 max-w-md px-4 text-[15px] text-[#3D5249]">
            Try adjusting your search criteria, clearing filters, or checking back later.
          </p>
          {hasActiveFilters && onResetFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="mt-5 rounded-full bg-[#1C3E30] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#36887F]"
            >
              Reset all filters
            </button>
          )}
        </div>
      ) : (
        <>
          <motion.div
            layout
            className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
          >
            {paginatedMentors.map((mentor) => (
              <motion.div
                key={mentor.id}
                layout
                transition={{ duration: 0.35, ease: "easeInOut" }}
              >
                <MentorGridCard mentor={mentor} />
              </motion.div>
            ))}
          </motion.div>

          {/* Client-side Pagination (renders only when results exceed one page) */}
          {totalPages > 1 && (
            <nav
              aria-label="Mentors pagination"
              className="mt-8 flex items-center justify-center gap-2"
            >
              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={safePage === 1}
                className="flex h-9 items-center gap-1 rounded-full border border-[#D4E0D9] bg-white px-3.5 text-[13px] font-semibold text-[#1C3E30] transition-colors hover:border-[#36887F] hover:bg-[#F2F6F4] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
                <button
                  key={pageNum}
                  type="button"
                  aria-current={pageNum === safePage ? "page" : undefined}
                  onClick={() => setCurrentPage(pageNum)}
                  className={`flex h-9 w-9 items-center justify-center rounded-full text-[13px] font-semibold transition-colors ${
                    pageNum === safePage
                      ? "bg-[#1C3E30] text-white shadow-xs"
                      : "border border-[#D4E0D9] bg-white text-[#3D5249] hover:border-[#36887F] hover:text-[#1C3E30]"
                  }`}
                >
                  {pageNum}
                </button>
              ))}

              <button
                type="button"
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={safePage === totalPages}
                className="flex h-9 items-center gap-1 rounded-full border border-[#D4E0D9] bg-white px-3.5 text-[13px] font-semibold text-[#1C3E30] transition-colors hover:border-[#36887F] hover:bg-[#F2F6F4] disabled:cursor-not-allowed disabled:opacity-45"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </nav>
          )}
        </>
      )}
    </div>
  );
}

export function MentorPaginationOrSort({ totalCount: _totalCount }: { totalCount: number }) {
  return null;
}
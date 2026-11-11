"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Search, Users, Globe, Calendar, ArrowRight } from "lucide-react";
import HERO_BANNER_IMAGE from "../../../public/images/home/home_banner.png";

export function HeroBanner() {
  return (
    <section className="relative flex min-h-[640px] sm:min-h-[700px] lg:h-[100dvh] lg:min-h-[750px] w-full items-center overflow-hidden py-14 sm:py-20 lg:py-0">
      {/* ================= FULL BLEED BACKGROUND IMAGE & RESPONSIVE SCRIM ================= */}
      <div className="absolute inset-0 z-0 h-full w-full">
        <Image
          src={HERO_BANNER_IMAGE}
          alt="Study Abroad Mentorship"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[78%_center] sm:object-[70%_center] lg:object-right"
        />
        {/* Responsive gradient scrim ensuring 100% text readability on mobile, tablet, and desktop */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#FAFBF9]/95 via-[#FAFBF9]/88 to-[#FAFBF9]/40 sm:bg-gradient-to-r sm:from-[#FAFBF9]/98 sm:via-[#FAFBF9]/92 sm:via-55% sm:to-transparent lg:w-[68%]" />
      </div>

      {/* ================= INNER CONTAINER ================= */}
      <div className="relative z-10 mx-auto flex h-full w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8 xl:px-12">
        {/* Left Content Column */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="z-10 flex w-full max-w-xl flex-col justify-center lg:max-w-2xl"
        >
          {/* Tagline */}
          <span className="text-[12px] sm:text-xs font-bold tracking-[0.22em] text-[#2F5243] uppercase">
            REAL EXPERIENCE. REAL GUIDANCE.
          </span>

          {/* Headline */}
          <h1 className="mt-3 font-serif text-3xl font-extrabold leading-[1.18] tracking-tight text-[#0F1E17] sm:text-5xl lg:text-6xl xl:text-[4rem] xl:leading-[1.12]">
            Find someone who’s <br />
            already been there.
          </h1>

          {/* Subtitle */}
          <p className="mt-3.5 max-w-xl text-sm leading-relaxed text-[#404F47] sm:text-base lg:text-[18px]">
            Connect with students from Bangladesh who are already studying abroad and
            get honest, practical guidance from people who have lived the journey.
          </p>

          {/* CTA Action Buttons */}
          <div className="mt-6 flex flex-wrap items-center gap-3 sm:mt-8 sm:gap-4">
            <a
              href="/mentors"
              className="inline-flex w-full sm:w-auto justify-center items-center gap-2 rounded-full border border-transparent bg-[#36887F] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:border-[#D5DCD7] hover:bg-white hover:text-[#20332B] active:scale-[0.98]"
            >
              <span>Find a Mentor</span>
              <ArrowRight className="h-4 w-4" />
            </a>

            <a
              href="/become-a-mentor"
              className="inline-flex w-full sm:w-auto justify-center items-center rounded-full border border-[#D5DCD7] bg-white px-6 py-3 text-sm font-semibold text-[#20332B] shadow-sm transition-all duration-200 hover:border-[#36887F] hover:bg-[#36887F] hover:text-white active:scale-[0.98]"
            >
              Become a Mentor
            </a>
          </div>

          {/* Search Box */}
          <div className="mt-7 w-full max-w-md sm:mt-9">
            <label
              htmlFor="hero-search"
              className="block text-xs font-semibold tracking-wide text-[#33463E]"
            >
              Where do you want to study?
            </label>

            <form
              action="/mentors"
              method="get"
              className="mt-2 flex items-center rounded-full border border-[#E3E8E5] bg-white px-4 py-2.5 shadow-sm transition-all focus-within:border-[#1C3E30] focus-within:ring-2 focus-within:ring-[#1C3E30]/10"
            >
              <Search className="h-4 w-4 shrink-0 text-[#8C9B94]" />
              <input
                id="hero-search"
                name="q"
                type="text"
                placeholder="Search country, university, subject..."
                className="ml-3 w-full bg-transparent text-sm text-[#1B2923] placeholder-[#9AA6A0] focus:outline-none"
              />
            </form>
          </div>

          {/* Mobile Clean Trust Stats Strip (clean, zero overlap with search bar) */}
          <div className="mt-6 flex flex-wrap items-center gap-2 sm:hidden">
            <div className="flex items-center gap-1.5 rounded-full border border-[#D5E3DB] bg-white/95 px-3 py-1 shadow-2xs backdrop-blur-xs">
              <Users className="h-3 w-3 text-[#36887F]" />
              <span className="text-[11px] font-bold text-[#14231C]">
                500+ <span className="font-normal text-[#6E7E77]">Mentors</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-[#D5E3DB] bg-white/95 px-3 py-1 shadow-2xs backdrop-blur-xs">
              <Globe className="h-3 w-3 text-[#36887F]" />
              <span className="text-[11px] font-bold text-[#14231C]">
                40+ <span className="font-normal text-[#6E7E77]">Countries</span>
              </span>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-[#D5E3DB] bg-white/95 px-3 py-1 shadow-2xs backdrop-blur-xs">
              <Calendar className="h-3 w-3 text-[#36887F]" />
              <span className="text-[11px] font-bold text-[#14231C]">
                2,000+ <span className="font-normal text-[#6E7E77]">Sessions</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* ================= FLOATING BADGES (Desktop & Tablet with zero collision) ================= */}
        <div className="pointer-events-none absolute inset-0 mx-auto">
          {/* Badge 1: 500+ Verified Mentors (Top area, large desktop) */}
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="pointer-events-auto absolute top-28 right-[40%] hidden items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.08)] backdrop-blur-md xl:flex"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EBF4F0] text-[#1C3E30]">
              <Users className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-[#14231C]">500+</p>
              <p className="text-[11px] text-[#6E7E77]">Verified Mentors</p>
            </div>
          </motion.div>

          {/* Badge 2: 40+ Destinations (Middle-Right) */}
          <motion.div
            initial={{ opacity: 0, x: 15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.45, duration: 0.6 }}
            className="pointer-events-auto absolute top-[30%] right-6 hidden md:flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.08)] backdrop-blur-md lg:right-12 xl:right-16"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EBF4F0] text-[#1C3E30]">
              <Globe className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-[#14231C]">40+</p>
              <p className="text-[11px] text-[#6E7E77]">Destinations</p>
            </div>
          </motion.div>

          {/* Badge 3: 2,000+ Sessions (Bottom-Right) */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.6 }}
            className="pointer-events-auto absolute bottom-12 right-6 hidden sm:flex items-center gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-[0_8px_30px_rgb(0,0,0,0.08)] backdrop-blur-md lg:bottom-16 lg:right-12 xl:right-16"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EBF4F0] text-[#1C3E30]">
              <Calendar className="h-4 w-4" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-[#14231C]">2,000+</p>
              <p className="text-[11px] text-[#6E7E77]">Sessions</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

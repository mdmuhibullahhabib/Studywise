"use client";

import { useEffect, useId, useRef, useState, useCallback } from "react";
import { usePathname } from "next/navigation";
import {
  X,
  ShieldCheck,
  Shield,
  Layers,
  Sparkles,
  Check,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";

const AUTHOR_NAME = "Md. Muhib Ullah Habib";
const AUTHOR_URL = "https://muhibullahhabib.vercel.app/";
const GITHUB_URL = ""; // optional, hide the link if empty
const LINKEDIN_URL = ""; // optional, hide the link if empty

const WHAT_IT_DOES = [
  "Role-based dashboards for Students, Mentors and Admins",
  "Mentor discovery with search, filters and sorting",
  "Booking, availability and in-app messaging with unread badges",
  "Mentor application → admin approval, on the same account",
  "Consultation room UI with WebRTC/Zoom provider boundary",
];

const TECH_STACK = [
  "Next.js (App Router)",
  "TypeScript",
  "Tailwind CSS",
  "PostgreSQL (Neon)",
  "Prisma",
  "Auth.js",
  "Zod",
];

const SECURITY_MEASURES = [
  "Passwords hashed with bcrypt (cost 12) — never stored in plain text",
  "Auth.js with signed JWT sessions and built-in CSRF protection",
  "Role-based route protection in middleware PLUS server-side permission checks on every action",
  "Ownership checks so users can only access their own data",
  "Zod input validation and Prisma parameterised queries (SQL-injection safe)",
];

function getFocusableElements(container: HTMLElement | null): HTMLElement[] {
  if (!container) return [];
  const selectors = [
    "a[href]",
    "button:not([disabled])",
    "input:not([disabled])",
    "select:not([disabled])",
    "textarea:not([disabled])",
    "[tabindex]:not([tabindex='-1'])",
  ].join(",");

  return Array.from(container.querySelectorAll<HTMLElement>(selectors)).filter(
    (el) => !el.hasAttribute("disabled") && el.offsetParent !== null
  );
}

export function ProjectInfoPopup() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";

  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const hasShownRef = useRef(false);
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const closeTimeoutRef = useRef<number | null>(null);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reducedMotion ? 0 : 250;

    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }

    closeTimeoutRef.current = window.setTimeout(() => {
      setIsVisible(false);
      previousFocusRef.current?.focus();
    }, delay);
  }, []);

  // Show popup once per full page load after 5s on "/" only
  useEffect(() => {
    if (!isHomepage) {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
        closeTimeoutRef.current = null;
      }
      setIsOpen(false);
      setIsVisible(false);
      return;
    }

    if (hasShownRef.current) return;

    const timerId = window.setTimeout(() => {
      hasShownRef.current = true;
      previousFocusRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;

      setIsVisible(true);
      window.requestAnimationFrame(() => {
        setIsOpen(true);
      });
    }, 5000);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [isHomepage]);

  // Cleanup close animation timer if component unmounts
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Lock body scroll, move focus into dialog, and trap Escape / Tab while open
  useEffect(() => {
    if (!isVisible) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const focusTimer = window.requestAnimationFrame(() => {
      closeButtonRef.current?.focus();
    });

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        handleClose();
        return;
      }

      if (e.key === "Tab") {
        const focusable = getFocusableElements(dialogRef.current);
        if (focusable.length === 0) {
          e.preventDefault();
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        const active = document.activeElement;

        if (e.shiftKey) {
          if (active === first || !dialogRef.current?.contains(active)) {
            e.preventDefault();
            last?.focus();
          }
        } else if (active === last || !dialogRef.current?.contains(active)) {
          e.preventDefault();
          first?.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isVisible, handleClose]);

  if (!isHomepage || !isVisible) return null;

  const hasAuthorLinks = Boolean(GITHUB_URL.trim() || LINKEDIN_URL.trim());

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className={`fixed inset-0 z-50 flex items-end justify-center bg-ink/50 p-0 backdrop-blur-sm transition-opacity duration-[250ms] ease-out sm:items-center sm:p-6 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative flex max-h-[92vh] w-full flex-col overflow-y-auto rounded-t-3xl border border-line bg-white shadow-raised ring-1 ring-ink/5 transition-all duration-[250ms] ease-out focus:outline-none sm:max-h-[88vh] sm:max-w-2xl sm:rounded-3xl lg:max-w-4xl ${
          isOpen
            ? "translate-y-0 scale-100 opacity-100"
            : "translate-y-full opacity-0 sm:translate-y-3 sm:scale-95"
        }`}
      >
        {/* Sticky Header (always reachable on mobile & short landscape viewports) */}
        <header className="sticky top-0 z-20 shrink-0 overflow-hidden bg-gradient-to-br from-sage-soft/60 via-white to-white">
          <div className="h-1 w-full bg-gradient-to-r from-sage via-sage-text to-sage" />

          {/* Subtle decorative circle behind Close button */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-sage/10 blur-2xl"
          />

          <div className="relative flex items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-5 sm:px-8 sm:pb-5 sm:pt-6 lg:px-10 lg:pb-6 lg:pt-7">
            <div className="min-w-0">
              <span className="badge badge-success px-3 py-1 text-xs font-semibold tracking-widest uppercase">
                PORTFOLIO PROJECT
              </span>
              <h2
                id={titleId}
                className="mt-3 font-display !text-3xl !leading-tight font-bold tracking-tight text-ink lg:!text-4xl"
              >
                StudyWise
              </h2>
              <p className="mt-1.5 text-base leading-relaxed text-ink-500 lg:text-lg break-words">
                A mentorship marketplace connecting students with mentors already studying abroad.
              </p>
            </div>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={handleClose}
              aria-label="Close"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink-500 transition-colors duration-150 hover:bg-ink/5 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 sm:h-10 sm:w-10"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </header>

        {/* Body: 1 column on mobile/tablet, refined 2 columns on desktop */}
        <div className="grid grid-cols-1 gap-6 px-5 py-6 sm:px-8 sm:py-7 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-8">
          {/* Left Column: What it does + Tech stack */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <section aria-label="What it does">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-soft text-sage-text">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold tracking-wider text-sage-text uppercase sm:text-[13px]">
                  What it does
                </span>
              </div>

              <ul className="mt-3.5 space-y-3 text-[15px] leading-relaxed text-ink sm:text-base lg:text-[17px]">
                {WHAT_IT_DOES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-text"
                    >
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section aria-label="Tech stack">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-soft text-sage-text">
                  <Layers className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold tracking-wider text-sage-text uppercase sm:text-[13px]">
                  Tech stack
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {TECH_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-paper-muted px-3 py-1.5 text-[13px] font-medium text-ink transition-colors duration-150 hover:border-sage/40 sm:text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          </div>

          {/* Right Column: Highlighted Security Card */}
          <section
            aria-label="Security"
            className="relative min-w-0 overflow-hidden rounded-2xl border border-sage/20 bg-sage-soft/40 p-5 sm:p-6 lg:col-span-5"
          >
            {/* Subtle watermark shield */}
            <Shield
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-5 -right-5 h-32 w-32 text-sage/10"
            />

            <div className="relative z-10">
              <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sage-soft text-sage-text">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="text-xs font-semibold tracking-wider text-sage-text uppercase sm:text-[13px]">
                  Security
                </span>
              </div>

              <ul className="mt-3.5 space-y-3 text-[15px] leading-relaxed text-ink sm:text-base lg:text-[17px]">
                {SECURITY_MEASURES.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage-text"
                    >
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span className="min-w-0 break-words">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Full-Width Footer */}
        <footer className="mt-auto border-t border-line bg-paper-muted/60 px-5 pt-4 pb-[calc(1rem+env(safe-area-inset-bottom))] sm:px-8 sm:py-5 lg:px-10 lg:py-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between lg:gap-6">
            <div className="min-w-0 space-y-1.5">
              <p className="text-sm leading-relaxed text-ink-500 sm:text-[15px] break-words">
                Demo environment — seeded data; payments and email are provider-ready, not live.
              </p>

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-ink-500 sm:text-base">
                <span className="break-words">
                  Built by{" "}
                  <a
                    href={AUTHOR_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Open Md. Muhib Ullah Habib's portfolio (opens in a new tab)"
                    className="inline-flex items-center gap-1 rounded-sm font-semibold text-ink underline decoration-sage underline-offset-4 transition-colors duration-150 hover:text-sage focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2"
                  >
                    <span>{AUTHOR_NAME}</span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-sage" aria-hidden="true" />
                  </a>
                </span>

                {hasAuthorLinks && (
                  <div className="flex items-center gap-3">
                    {GITHUB_URL.trim() && (
                      <a
                        href={GITHUB_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[28px] items-center gap-1 font-medium text-sage-text transition-colors hover:text-ink hover:underline"
                      >
                        <span>GitHub</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                    {LINKEDIN_URL.trim() && (
                      <a
                        href={LINKEDIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[28px] items-center gap-1 font-medium text-sage-text transition-colors hover:text-ink hover:underline"
                      >
                        <span>LinkedIn</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="inline-flex h-12 min-h-[44px] w-full shrink-0 items-center justify-center rounded-full bg-ink px-7 text-[15px] font-semibold text-white shadow-card transition-all duration-200 hover:bg-sage active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sage focus-visible:ring-offset-2 sm:text-base lg:w-auto"
            >
              Explore the site
            </button>
          </div>
        </footer>
      </div>
    </div>
  );
}

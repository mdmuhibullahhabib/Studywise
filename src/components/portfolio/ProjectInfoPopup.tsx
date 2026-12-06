"use client";

import { useEffect, useId, useRef, useState, useCallback } from "react";
import { X, ShieldCheck, Layers, Sparkles, ExternalLink } from "lucide-react";

const AUTHOR_NAME = "Your Name";
const GITHUB_URL = ""; // optional, hide the link if empty
const LINKEDIN_URL = ""; // optional, hide the link if empty

const STORAGE_KEY = "studywise_info_popup_seen_v1";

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
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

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
    const delay = reducedMotion ? 0 : 200;

    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
    }

    closeTimeoutRef.current = window.setTimeout(() => {
      setIsVisible(false);
      previousFocusRef.current?.focus();
    }, delay);
  }, []);

  // Show popup once after 5 seconds if localStorage flag is unset and storage is usable
  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = Boolean(window.localStorage.getItem(STORAGE_KEY));
    } catch {
      return;
    }

    if (alreadySeen) return;

    const timerId = window.setTimeout(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, "1");
      } catch {
        return;
      }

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
  }, []);

  // Cleanup close animation timer if component unmounts while closing
  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  // Lock body scroll, move initial focus into dialog, and trap Escape / Tab keys while visible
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

  if (!isVisible) return null;

  const hasAuthorLinks = Boolean(GITHUB_URL.trim() || LINKEDIN_URL.trim());

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-ink/50 p-4 backdrop-blur-sm transition-opacity duration-200 ${
        isOpen ? "opacity-100" : "opacity-0"
      }`}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={`relative w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-2xl border border-line bg-white p-5 shadow-raised transition-all duration-200 focus:outline-none sm:p-6 ${
          isOpen ? "translate-y-0 scale-100 opacity-100" : "translate-y-2 scale-95 opacity-0"
        }`}
      >
        {/* Close Button */}
        <button
          ref={closeButtonRef}
          type="button"
          onClick={handleClose}
          aria-label="Close"
          className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full text-ink-300 transition-colors duration-150 hover:bg-paper-muted hover:text-ink"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>

        {/* Header */}
        <div className="pr-8">
          <span className="badge badge-success text-label uppercase">
            PORTFOLIO PROJECT
          </span>
          <h2
            id={titleId}
            className="mt-2.5 font-display !text-2xl !leading-tight font-extrabold tracking-tight text-ink"
          >
            StudyWise
          </h2>
          <p className="mt-1.5 text-p4 text-ink-500">
            A mentorship marketplace connecting students with mentors already studying abroad.
          </p>
        </div>

        <div className="my-4 border-t border-line" />

        {/* What it does */}
        <section aria-label="What it does">
          <div className="flex items-center gap-1.5 text-label uppercase text-sage-text">
            <Sparkles className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            <span>What it does</span>
          </div>
          <ul className="mt-2 space-y-1.5 text-p4 text-ink-700">
            {WHAT_IT_DOES.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Tech stack */}
        <section aria-label="Tech stack" className="mt-4">
          <div className="flex items-center gap-1.5 text-label uppercase text-sage-text">
            <Layers className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            <span>Tech stack</span>
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {TECH_STACK.map((tech) => (
              <span
                key={tech}
                className="badge badge-neutral border border-line/70 px-2.5 py-0.5 text-p5 font-medium text-ink-700"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Security */}
        <section aria-label="Security" className="mt-4">
          <div className="flex items-center gap-1.5 text-label uppercase text-sage-text">
            <ShieldCheck className="h-3.5 w-3.5 text-sage" aria-hidden="true" />
            <span>Security</span>
          </div>
          <ul className="mt-2 space-y-1.5 text-p4 text-ink-700">
            {SECURITY_MEASURES.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-ink-500" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Footer note & Action */}
        <div className="mt-5 border-t border-line pt-4">
          <p className="text-p5 text-ink-500">
            Demo environment — seeded data; payments and email are provider-ready, not live.
          </p>

          <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-p5 text-ink-500">
            <span>
              Built by <strong className="font-semibold text-ink">{AUTHOR_NAME}</strong>
            </span>
            {hasAuthorLinks && (
              <div className="flex items-center gap-3">
                {GITHUB_URL.trim() && (
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-sage-text hover:underline"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
                {LINKEDIN_URL.trim() && (
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-medium text-sage-text hover:underline"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                )}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={handleClose}
            className="btn-primary mt-4 w-full"
          >
            Explore the site
          </button>
        </div>
      </div>
    </div>
  );
}

import Link from "next/link";
import Image from "next/image";
import { Mail, Globe, User } from "lucide-react";
import { auth } from "@/lib/auth";
import { getUnreadMessageCount } from "@/lib/unread";
import { PublicMobileNav } from "./public-mobile-nav";
import { AccountMenu } from "./account-menu";
import { DesktopNav } from "./desktop-nav";
import Logo from "../../../public/images/logo/studywise_logo.png";

const NAV_LINKS = [
  { href: "/", label: "HOME" },
  { href: "/mentors", label: "MENTORS" },
  { href: "/how-it-works", label: "HOW IT WORKS" },
  { href: "/resources", label: "RESOURCES" },
  { href: "/become-a-mentor", label: "BECOME A MENTOR" },
];

const ROLE_PATHS = {
  STUDENT: {
    dashboard: "/student/dashboard",
    messages: "/student/messages",
    profile: "/student/profile",
    settings: "/student/settings",
  },
  MENTOR: {
    dashboard: "/mentor/dashboard",
    messages: "/mentor/messages",
    profile: "/mentor/profile",
    settings: "/mentor/settings",
  },
  ADMIN: {
    dashboard: "/admin/dashboard",
    messages: "/admin/messages",
    profile: "/admin/profile",
    settings: "/admin/settings",
  },
} as const;

export async function PublicHeader() {
  const session = await auth();
  const user = session?.user;
  const paths = user ? ROLE_PATHS[user.role] : null;
  const unreadCount = user ? await getUnreadMessageCount(user.id, user.role) : 0;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#EAEFEA] bg-white shadow-[0_2px_15px_-3px_rgba(0,0,0,0.04)]">

      <div className="flex h-[74px] sm:h-[80px] w-full max-w-7xl mx-auto items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo Section */}
        <Link
          href="/"
          className="flex shrink-0 items-center bg-transparent transition-opacity duration-150 hover:opacity-90"
        >
          <Image
            src={Logo}
            alt="StudyWise Logo"
            width={260}
            height={60}
            className="h-9 sm:h-11 w-auto max-w-[170px] sm:max-w-[220px] bg-transparent object-contain shadow-none"
            priority
            unoptimized
          />
        </Link>

        {/* Center Desktop Navigation */}
        <DesktopNav links={NAV_LINKS} />

        {/* Right Section: Actions & Buttons */}
        <div className="flex items-center gap-3">
          {user && paths ? (
            <div className="hidden lg:flex items-center gap-3">
              {/* Messages Icon */}
              <Link
                href={paths.messages}
                aria-label="Messages"
                className="relative flex h-[40px] w-[40px] items-center justify-center rounded-full border border-gray-200/90 bg-white text-[#162E34] transition-all hover:border-[#36887F] hover:text-[#36887F] hover:bg-gray-50 active:scale-95"
              >
                <Mail className="h-4.5 w-4.5" strokeWidth={2} />
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 flex h-2.5 w-2.5 rounded-full bg-[#36887F] ring-2 ring-white" />
                )}
              </Link>

              {/* Profile Menu */}
              <AccountMenu
                name={user.name ?? "Account"}
                avatarUrl={user.image}
                dashboardHref={paths.dashboard}
                profileHref={paths.profile}
                settingsHref={paths.settings}
              />

              {/* Dashboard Button */}
              <Link
                href={paths.dashboard}
                className="inline-flex h-[42px] items-center justify-center gap-1.5 rounded-full bg-[#162E34] px-3 text-[13px] font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#0E1E22] active:scale-[0.98] whitespace-nowrap"
              >
                <User className="h-3.5 w-3.5 shrink-0" />
                <span>Dashboard</span>
              </Link>
            </div>
          ) : (
            <div className="hidden lg:flex items-center gap-3">
              {/* Language Pill */}
              <div className="flex h-[40px] items-center gap-1.5 rounded-full border border-gray-200 px-3 text-[13px] font-bold text-[#162E34]">
                <Globe className="h-3.5 w-3.5 text-gray-500" />
                <span>EN</span>
              </div>

              {/* Login / Register Pill */}
              <Link
                href="/auth/login"
                className="inline-flex h-[42px] items-center justify-center gap-2 rounded-full bg-[#162E34] px-5 text-[13px] font-bold text-white transition-all duration-200 hover:bg-[#0E1E22] active:scale-[0.98] shadow-sm whitespace-nowrap"
              >
                <User className="h-3.5 w-3.5" />
                <span>Login / Register</span>
              </Link>
            </div>
          )}

          {/* Mobile & Tablet Navigation Drawer (visible on < lg) */}
          <div className="lg:hidden">
            <PublicMobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}
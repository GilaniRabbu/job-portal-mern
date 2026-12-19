"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSelector } from "react-redux";
import {
  Briefcase,
  ChevronDown,
  Compass,
  LayoutGrid,
  LogOut,
  Plus,
  User as UserIcon,
} from "lucide-react";
import ContainerWrapper from "../common/ContainerWrapper";
import Logo from "./Logo";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import useLogout from "@/hooks/useLogout";
import { cn } from "@/lib/utils";
import type { RootState } from "@/redux/store";

const navLinkClassName =
  "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]";

const DesktopHeader = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { logout, isLoggingOut } = useLogout();
  const pathname = usePathname();

  const isLoggedIn = Boolean(user);
  const isJobsActive = pathname === "/jobs";
  const isDashboardActive = pathname === "/dashboard";

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#071400]/92 backdrop-blur-xl">
      <ContainerWrapper className="hidden py-3 lg:block">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-8">
            <Logo />
            <nav aria-label="Main navigation" className="flex items-center gap-1">
              <Link
                href="/jobs"
                aria-current={isJobsActive ? "page" : undefined}
                className={cn(
                  navLinkClassName,
                  isJobsActive
                    ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                    : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                <LayoutGrid size={15} aria-hidden="true" />
                Browse Jobs
              </Link>
              <Link
                href="/#employers"
                className={cn(
                  navLinkClassName,
                  "text-white/70 hover:bg-white/[0.06] hover:text-white"
                )}
              >
                <Compass size={15} aria-hidden="true" />
                For Employers
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-2.5">
            {isLoggedIn && user ? (
              <>
                <Link
                  href="/dashboard"
                  aria-current={isDashboardActive ? "page" : undefined}
                  className={cn(
                    navLinkClassName,
                    isDashboardActive
                      ? "bg-white/12 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]"
                      : "text-white/70 hover:bg-white/[0.06] hover:text-white"
                  )}
                >
                  <Briefcase size={15} aria-hidden="true" />
                  Dashboard
                </Link>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] py-1 pl-1.5 pr-3 text-sm font-medium text-white transition-colors hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      <span
                        className="flex h-7 w-7 items-center justify-center rounded-full bg-[#05AF2B] text-xs font-semibold text-white"
                        aria-hidden="true"
                      >
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </span>
                      <span className="max-w-[130px] truncate">{user.name}</span>
                      <ChevronDown size={14} className="text-white/60" aria-hidden="true" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56 border-0 shadow-xl">
                    <DropdownMenuLabel className="font-normal">
                      <p className="truncate text-sm font-semibold text-foreground">
                        {user.name}
                      </p>
                      <p className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="cursor-pointer">
                        <Briefcase size={15} aria-hidden="true" />
                        Dashboard
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/user-detail" className="cursor-pointer">
                        <UserIcon size={15} aria-hidden="true" />
                        My Profile
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={logout}
                      disabled={isLoggingOut}
                      className="cursor-pointer text-destructive focus:text-destructive"
                    >
                      <LogOut size={15} aria-hidden="true" />
                      {isLoggingOut ? "Logging out..." : "Log out"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className={cn(
                    navLinkClassName,
                    pathname === "/login"
                      ? "bg-white/12 text-white"
                      : "text-white/80 hover:bg-white/[0.06] hover:text-white"
                  )}
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#05AF2B] px-4 py-2 text-sm font-semibold text-white shadow-[0_1px_12px_rgba(5,175,43,0.35)] transition-all duration-150 hover:bg-[#049a25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071400]"
                >
                  <Plus size={15} aria-hidden="true" />
                  Post a Job
                </Link>
              </>
            )}
          </div>
        </div>
      </ContainerWrapper>
    </header>
  );
};

export default DesktopHeader;

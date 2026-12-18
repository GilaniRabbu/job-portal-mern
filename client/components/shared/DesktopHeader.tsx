"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import {
  Briefcase,
  ChevronDown,
  LayoutGrid,
  LogOut,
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
import type { RootState } from "@/redux/store";

const DesktopHeader = () => {
  const { user } = useSelector((state: RootState) => state.auth);
  const { logout, isLoggingOut } = useLogout();

  const isLoggedIn = Boolean(user);

  return (
    <header className="bg-[#071400]">
      <ContainerWrapper className="hidden py-4 lg:block">
        <div className="flex items-center justify-between gap-6">
          <div className="flex items-center gap-6">
            <Logo />
            <nav aria-label="Main navigation">
              <Link
                href="/"
                className="inline-flex items-center gap-2 rounded-full border border-[#05AF2B] bg-white/5 px-5 py-2 text-sm font-medium text-[#05AF2B] transition-colors hover:bg-[#05AF2B] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
              >
                <LayoutGrid size={16} aria-hidden="true" />
                Browse Jobs
              </Link>
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {isLoggedIn && user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button
                    type="button"
                    aria-label="Open account menu"
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 py-1.5 pl-2 pr-3 text-sm text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                  >
                    <span
                      className="flex h-8 w-8 items-center justify-center rounded-full bg-[#05AF2B] text-sm font-semibold text-white"
                      aria-hidden="true"
                    >
                      {user.name.charAt(0).toUpperCase() || "U"}
                    </span>
                    <span className="max-w-[140px] truncate font-medium">
                      {user.name}
                    </span>
                    <ChevronDown size={16} className="text-white/70" aria-hidden="true" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56">
                  <DropdownMenuLabel className="truncate">
                    {user.name}
                    <span className="block truncate text-xs font-normal text-muted-foreground">
                      {user.email}
                    </span>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href="/dashboard" className="cursor-pointer">
                      <Briefcase aria-hidden="true" />
                      Dashboard
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/user-detail" className="cursor-pointer">
                      <UserIcon aria-hidden="true" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    variant="destructive"
                    disabled={isLoggingOut}
                    onSelect={() => {
                      void logout();
                    }}
                    className="cursor-pointer"
                  >
                    <LogOut aria-hidden="true" />
                    {isLoggingOut ? "Logging out..." : "Log out"}
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link
                  href="/signup"
                  className="rounded-full px-4 py-2 text-sm font-medium text-[#05AF2B] transition-colors hover:text-white"
                >
                  Become a Seller
                </Link>
                <Link
                  href="/login"
                  className="rounded-full px-4 py-2 text-sm font-medium text-white transition-colors hover:text-[#05AF2B]"
                >
                  Log in
                </Link>
                <Link
                  href="/signup"
                  className="rounded-full bg-[#05AF2B] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#049a25]"
                >
                  Sign up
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

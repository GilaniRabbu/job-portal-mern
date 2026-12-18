"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import {
  Briefcase,
  LayoutGrid,
  LogOut,
  Menu,
  User as UserIcon,
  X,
} from "lucide-react";
import ContainerWrapper from "../common/ContainerWrapper";
import Logo from "./Logo";
import { cn } from "@/lib/utils";
import useLogout from "@/hooks/useLogout";
import type { RootState } from "@/redux/store";

const linkClassName =
  "flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]";

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user } = useSelector((state: RootState) => state.auth);
  const { logout, isLoggingOut } = useLogout();
  const panelRef = useRef<HTMLElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  const isLoggedIn = Boolean(user);

  const closeMenu = useCallback(() => {
    setIsOpen(false);
    menuButtonRef.current?.focus();
  }, []);

  // Close on Escape, lock page scroll and keep focus inside the drawer.
  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const panel = panelRef.current;
      if (!panel) {
        return;
      }

      const focusable = panel.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])'
      );
      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeyDown);

    const closeButton = panelRef.current?.querySelector<HTMLElement>(
      "[data-drawer-close]"
    );
    closeButton?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  const handleLogout = async () => {
    setIsOpen(false);
    await logout();
  };

  return (
    <header className="bg-[#071400] lg:hidden">
      <ContainerWrapper className="py-4">
        <div className="flex items-center justify-between">
          <Logo />
          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsOpen(true)}
            className="rounded-md p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
            aria-label="Open menu"
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <Menu size={24} aria-hidden="true" />
          </button>
        </div>
      </ContainerWrapper>

      <div
        className={cn(
          "fixed inset-0 z-40 bg-black/60 transition-opacity duration-300",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={closeMenu}
        aria-hidden="true"
      />

      <aside
        id="mobile-navigation"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={cn(
          "fixed right-0 top-0 z-50 flex h-full w-72 max-w-[85vw] flex-col bg-[#071400] shadow-2xl transition-transform duration-300",
          isOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        <div className="flex items-center justify-between border-b border-[#05AF2B] p-4">
          <Logo />
          <button
            type="button"
            data-drawer-close
            onClick={closeMenu}
            className="rounded-md p-2 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
            aria-label="Close menu"
          >
            <X size={24} aria-hidden="true" />
          </button>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex flex-1 flex-col gap-1 overflow-y-auto p-4"
        >
          {isLoggedIn && user ? (
            <>
              <div className="mb-2 border-b border-white/10 px-4 pb-3">
                <p className="text-sm text-white/60">Hello,</p>
                <p className="truncate font-medium text-white">{user.name}</p>
              </div>

              <Link href="/" onClick={closeMenu} className={linkClassName}>
                <LayoutGrid size={18} aria-hidden="true" />
                Browse Jobs
              </Link>
              <Link
                href="/dashboard"
                onClick={closeMenu}
                className={linkClassName}
              >
                <Briefcase size={18} aria-hidden="true" />
                Dashboard
              </Link>
              <Link
                href="/user-detail"
                onClick={closeMenu}
                className={linkClassName}
              >
                <UserIcon size={18} aria-hidden="true" />
                Profile
              </Link>
              <button
                type="button"
                onClick={() => {
                  void handleLogout();
                }}
                disabled={isLoggingOut}
                className="mt-2 flex w-full items-center gap-3 rounded-lg px-4 py-3 text-left text-sm font-medium text-red-400 transition-colors hover:bg-red-600/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 disabled:opacity-60"
              >
                <LogOut size={18} aria-hidden="true" />
                {isLoggingOut ? "Logging out..." : "Log out"}
              </button>
            </>
          ) : (
            <>
              <Link href="/" onClick={closeMenu} className={linkClassName}>
                <LayoutGrid size={18} aria-hidden="true" />
                Browse Jobs
              </Link>
              <Link href="/login" onClick={closeMenu} className={linkClassName}>
                Log in
              </Link>
              <Link href="/signup" onClick={closeMenu} className={linkClassName}>
                Become a Seller
              </Link>
              <Link
                href="/signup"
                onClick={closeMenu}
                className="mt-3 rounded-full bg-[#05AF2B] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#049a25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
              >
                Sign up
              </Link>
            </>
          )}
        </nav>
      </aside>
    </header>
  );
};

export default MobileHeader;

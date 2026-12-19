"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { AnimatePresence, motion } from "motion/react";
import {
  Briefcase,
  Compass,
  LayoutGrid,
  LogIn,
  LogOut,
  Menu,
  User as UserIcon,
  UserPlus,
  X,
} from "lucide-react";
import ContainerWrapper from "../common/ContainerWrapper";
import Logo from "./Logo";
import { cn } from "@/lib/utils";
import useLogout from "@/hooks/useLogout";
import type { RootState } from "@/redux/store";

const linkClassName =
  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]";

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

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeMenu();
        return;
      }
      if (event.key !== "Tab") return;

      const panel = panelRef.current;
      if (!panel) return;

      const focusable = panel.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])"
      );
      if (focusable.length === 0) return;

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

  return (
    <>
      <div className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#071400]/95 backdrop-blur-xl lg:hidden">
        <ContainerWrapper className="py-3">
          <div className="flex items-center justify-between gap-4">
            <Logo />
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setIsOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isOpen}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
            >
              <Menu size={20} aria-hidden="true" />
            </button>
          </div>
        </ContainerWrapper>
      </div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={closeMenu}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.nav
              ref={panelRef}
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex h-full w-full max-w-xs flex-col border-l border-white/10 bg-[#071400] p-5 text-white shadow-2xl"
            >
              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4">
                <Logo />
                <button
                  type="button"
                  data-drawer-close
                  onClick={closeMenu}
                  aria-label="Close navigation menu"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                >
                  <X size={18} aria-hidden="true" />
                </button>
              </div>

              <div className="flex flex-1 flex-col gap-1.5">
                <Link href="/jobs" onClick={closeMenu} className={linkClassName}>
                  <LayoutGrid size={18} className="text-[#45e869]" aria-hidden="true" />
                  Browse Jobs
                </Link>
                <Link href="/#employers" onClick={closeMenu} className={linkClassName}>
                  <Compass size={18} className="text-[#45e869]" aria-hidden="true" />
                  For Employers
                </Link>

                {isLoggedIn && user ? (
                  <>
                    <div className="my-2 border-t border-white/10" />
                    <Link href="/dashboard" onClick={closeMenu} className={linkClassName}>
                      <Briefcase size={18} className="text-[#45e869]" aria-hidden="true" />
                      Dashboard
                    </Link>
                    <Link href="/user-detail" onClick={closeMenu} className={linkClassName}>
                      <UserIcon size={18} className="text-[#45e869]" aria-hidden="true" />
                      My Profile
                    </Link>
                  </>
                ) : null}
              </div>

              <div className="mt-auto border-t border-white/10 pt-4">
                {isLoggedIn && user ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 rounded-xl bg-white/[0.05] px-3 py-2.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#05AF2B] text-sm font-semibold text-white">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold">{user.name}</p>
                        <p className="truncate text-xs text-white/60">{user.email}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        closeMenu();
                        logout();
                      }}
                      disabled={isLoggingOut}
                      className={cn(
                        linkClassName,
                        "w-full cursor-pointer text-red-400 hover:bg-red-500/10 hover:text-red-300"
                      )}
                    >
                      <LogOut size={18} aria-hidden="true" />
                      {isLoggingOut ? "Logging out..." : "Log out"}
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2.5">
                    <Link
                      href="/login"
                      onClick={closeMenu}
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
                    >
                      <LogIn size={16} aria-hidden="true" />
                      Log in
                    </Link>
                    <Link
                      href="/signup"
                      onClick={closeMenu}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#05AF2B] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#049a25]"
                    >
                      <UserPlus size={16} aria-hidden="true" />
                      Sign up
                    </Link>
                  </div>
                )}
              </div>
            </motion.nav>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MobileHeader;

"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { ArrowRight, Sparkles } from "lucide-react";
import ContainerWrapper from "../common/ContainerWrapper";
import Logo from "./Logo";
import type { RootState } from "@/redux/store";

const exploreLinks = [
  { label: "Browse Jobs", href: "/jobs" },
  { label: "Post a Job", href: "/dashboard" },
  { label: "Create an Account", href: "/signup" },
  { label: "Log In", href: "/login" },
];

const accountLinks = [
  { label: "Dashboard", href: "/dashboard" },
  { label: "My Profile", href: "/user-detail" },
];

const Footer = () => {
  const user = useSelector((state: RootState) => state.auth.user);
  const isLoggedIn = Boolean(user);

  return (
    <footer className="border-t border-white/10 bg-[#071400] text-white">
      <ContainerWrapper className="py-14 lg:py-16">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-7 sm:p-10">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#05AF2B]/20 blur-3xl"
            aria-hidden="true"
          />
          <div className="relative grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.25fr_1fr]">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#05AF2B]/35 bg-[#05AF2B]/12 px-3 py-1 text-xs font-medium tracking-wide text-[#7ee796]">
                <Sparkles size={13} aria-hidden="true" />
                JobFinder Marketplace
              </span>
              <h2 className="font-display text-2xl font-bold leading-tight text-balance sm:text-3xl">
                Ready for your next role or your next hire?
              </h2>
            </div>
            <div>
              <p className="mb-6 text-sm leading-relaxed text-white/65 sm:text-base">
                Browse open roles with transparent details, or publish a listing
                in minutes from one focused dashboard.
              </p>
              <Link
                href={isLoggedIn ? "/dashboard" : "/signup"}
                className="inline-flex items-center gap-2 rounded-full bg-[#05AF2B] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(5,175,43,0.35)] transition-all duration-150 hover:bg-[#049a25] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B] focus-visible:ring-offset-2 focus-visible:ring-offset-[#071400]"
              >
                {isLoggedIn ? "Go to Dashboard" : "Create an Account"}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>

        <div className="border-b border-white/10 py-12">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4 lg:col-span-2">
              <Logo />
              <p className="max-w-sm text-sm leading-relaxed text-white/60">
                A focused job marketplace to discover open roles, compare clear
                compensation and workplace details, and manage your listings.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                Explore
              </h3>
              <ul className="space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-[0.14em] text-white/80">
                Account
              </h3>
              <ul className="space-y-3">
                {accountLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/65 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 pt-8 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} JobFinder. All rights reserved.</p>
          <p>Built for clear, transparent hiring.</p>
        </div>
      </ContainerWrapper>
    </footer>
  );
};

export default Footer;

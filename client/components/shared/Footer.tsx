"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { ArrowRight } from "lucide-react";
import ContainerWrapper from "../common/ContainerWrapper";
import Logo from "./Logo";
import type { RootState } from "@/redux/store";

const exploreLinks = [
  { label: "Browse Jobs", href: "/" },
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
    <footer className="bg-[#071400]">
      <ContainerWrapper className="py-12">
        <div className="grid grid-cols-1 items-start gap-8 py-4 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold leading-tight text-balance text-white sm:text-3xl">
              Reach Your Requirement Goals Right on Schedule
            </h2>
          </div>
          <div>
            <p className="mb-6 leading-relaxed text-gray-400">
              Sign up, complete your profile, and start browsing jobs. Post a
              role in minutes and reach the right people.
            </p>
            <Link
              href={isLoggedIn ? "/dashboard" : "/signup"}
              className="inline-flex items-center gap-2 rounded-full bg-[#05AF2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#049a25]"
            >
              {isLoggedIn ? "Go to Dashboard" : "Get Started"}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="border-y border-white/10 py-10">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-4 lg:col-span-2">
              <Logo />
              <p className="max-w-sm text-sm leading-relaxed text-gray-400">
                A simple place to find open roles and manage your job postings.
              </p>
            </div>

            <div>
              <h3 className="mb-4 text-base font-semibold text-white">
                Explore
              </h3>
              <ul className="space-y-3">
                {exploreLinks.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="mb-4 text-base font-semibold text-white">
                Account
              </h3>
              <ul className="space-y-3">
                {accountLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-gray-300 transition-colors hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-6">
          <p className="text-center text-sm text-gray-400">
            © 2026 JobFinder. All rights reserved.
          </p>
        </div>
      </ContainerWrapper>
    </footer>
  );
};

export default Footer;

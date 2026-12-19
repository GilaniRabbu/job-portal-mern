"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import {
  Activity,
  ArrowLeft,
  Briefcase,
  Calendar,
  Copy,
  LayoutDashboard,
  Mail,
  Shield,
  User,
} from "lucide-react";
import type { RootState } from "@/redux/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import ContainerWrapper from "@/components/common/ContainerWrapper";
import { formatDate } from "@/lib/formatDate";

export default function UserDetail() {
  const { user } = useSelector((state: RootState) => state.auth);

  if (!user) {
    return null;
  }

  const copyToClipboard = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      toast.success(`${label} copied to clipboard!`);
    } catch {
      toast.error("Could not copy to clipboard.");
    }
  };

  const roleBadgeClass = user.role.includes("ADMIN")
    ? "border-amber-400/40 bg-amber-400/15 text-amber-200"
    : "border-[#05AF2B]/40 bg-[#05AF2B]/15 text-[#8ceca3]";

  const statusBadgeClass =
    user.userStatus === "ACTIVE"
      ? "border-[#05AF2B]/40 bg-[#05AF2B]/15 text-[#8ceca3]"
      : user.userStatus === "BLOCKED" || user.userStatus === "DELETED"
      ? "border-red-400/40 bg-red-400/15 text-red-200"
      : "border-orange-400/40 bg-orange-400/15 text-orange-200";

  const copyButtonClassName =
    "h-8 w-8 shrink-0 rounded-full text-muted-foreground hover:bg-muted hover:text-foreground";

  const detailCardClassName =
    "rounded-2xl border border-border bg-card p-5 transition-all duration-200 hover:border-[#05AF2B]/30 hover:shadow-[0_16px_36px_-30px_rgba(7,20,0,0.35)]";

  const detailTitleClassName =
    "flex items-center gap-2 text-sm font-medium text-muted-foreground";

  const initial = user.name.charAt(0).toUpperCase() || "U";

  return (
    <section className="py-10 lg:py-14">
      <ContainerWrapper className="max-w-5xl">
        <div className="animate-fade-up overflow-hidden rounded-3xl bg-[#071400] text-white shadow-[0_30px_80px_-44px_rgba(7,20,0,0.55)]">
          <div className="relative p-6 sm:p-10">
            <div className="hero-grid absolute inset-0 opacity-60" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#05AF2B]/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 flex-col items-start gap-4 sm:flex-row sm:items-center">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#05AF2B] to-[#0a8f25] text-2xl font-bold text-white shadow-[0_0_32px_rgba(5,175,43,0.35)] sm:h-20 sm:w-20 sm:text-3xl">
                  {initial}
                </div>
                <div className="min-w-0">
                  <span className="mb-2 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-medium uppercase tracking-[0.14em] text-white/65">
                    Profile
                  </span>
                  <h1 className="truncate text-2xl font-bold sm:text-3xl">
                    {user.name}
                  </h1>
                  <p className="mt-1 flex items-center gap-2 break-all text-sm text-white/65">
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {user.email}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Badge
                  variant="secondary"
                  className={`border ${roleBadgeClass} rounded-full px-3 py-1`}
                >
                  {user.role}
                </Badge>
                <Badge
                  variant="secondary"
                  className={`border ${statusBadgeClass} rounded-full px-3 py-1`}
                >
                  {user.userStatus}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className={detailCardClassName}>
            <p className={detailTitleClassName}>
              <User size={16} className="text-[#05AF2B]" aria-hidden="true" />
              User ID
            </p>
            <div className="mt-2 flex items-center gap-2">
              <code className="break-all rounded-lg bg-muted px-2 py-1 font-mono text-xs text-foreground">
                {user._id}
              </code>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={() => copyToClipboard(user._id, "User ID")}
                aria-label="Copy user ID"
                className={copyButtonClassName}
              >
                <Copy aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className={detailCardClassName}>
            <p className={detailTitleClassName}>
              <Mail size={16} className="text-[#05AF2B]" aria-hidden="true" />
              Email address
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="break-all text-sm font-medium text-foreground sm:text-base">
                {user.email}
              </span>
              <Button
                type="button"
                size="icon"
                variant="ghost"
                onClick={() => copyToClipboard(user.email, "Email")}
                aria-label="Copy email address"
                className={copyButtonClassName}
              >
                <Copy aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className={detailCardClassName}>
            <p className={detailTitleClassName}>
              <Shield size={16} className="text-[#05AF2B]" aria-hidden="true" />
              Role
            </p>
            <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
              {user.role}
            </p>
          </div>

          <div className={detailCardClassName}>
            <p className={detailTitleClassName}>
              <Activity
                size={16}
                className="text-[#05AF2B]"
                aria-hidden="true"
              />
              Status
            </p>
            <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
              {user.userStatus}
            </p>
          </div>

          <div className={detailCardClassName}>
            <p className={detailTitleClassName}>
              <Calendar
                size={16}
                className="text-[#05AF2B]"
                aria-hidden="true"
              />
              Joined
            </p>
            <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
              {formatDate(user.createdAt, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {new Date(user.createdAt).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>

          <div className={detailCardClassName}>
            <p className={detailTitleClassName}>
              <Calendar
                size={16}
                className="text-[#05AF2B]"
                aria-hidden="true"
              />
              Last updated
            </p>
            <p className="mt-2 text-sm font-medium text-foreground sm:text-base">
              {formatDate(user.updatedAt, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {new Date(user.updatedAt).toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button
            asChild
            className="h-11 rounded-full bg-[#05AF2B] px-5 text-white hover:bg-[#049a25]"
          >
            <Link href="/dashboard">
              <LayoutDashboard aria-hidden="true" />
              Go to Dashboard
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-border bg-card text-foreground hover:bg-muted"
          >
            <Link href="/jobs">
              <Briefcase aria-hidden="true" />
              Browse Jobs
            </Link>
          </Button>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-border bg-card text-foreground hover:bg-muted"
          >
            <Link href="/">
              <ArrowLeft aria-hidden="true" />
              Back to Home
            </Link>
          </Button>
        </div>
      </ContainerWrapper>
    </section>
  );
}

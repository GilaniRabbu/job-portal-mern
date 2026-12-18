"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import {
  Activity,
  Calendar,
  Copy,
  Mail,
  Shield,
  User,
} from "lucide-react";
import type { RootState } from "@/redux/store";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ContainerWrapper from "@/components/common/ContainerWrapper";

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
    ? "border-yellow-400/30 bg-yellow-500/20 text-yellow-100"
    : "border-green-400/30 bg-green-500/20 text-green-100";

  const statusBadgeClass =
    user.userStatus === "ACTIVE"
      ? "border-green-400/30 bg-green-500/20 text-green-100"
      : user.userStatus === "BLOCKED" || user.userStatus === "DELETED"
      ? "border-red-400/30 bg-red-500/20 text-red-100"
      : "border-orange-400/30 bg-orange-500/20 text-orange-100";

  const cardClassName = "gap-3 border-white/10 bg-white/5 py-4 text-white";
  const titleClassName = "flex items-center gap-2 text-base font-semibold";
  const copyButtonClassName =
    "text-white/70 hover:bg-white/10 hover:text-white";

  return (
    <section className="py-10 lg:py-16">
      <ContainerWrapper>
        <div className="mx-auto w-full max-w-3xl rounded-2xl bg-[#071400] p-6 text-white shadow-xl sm:p-8 lg:p-10">
          <div className="mb-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#05AF2B] to-green-600 text-2xl font-bold text-white shadow-lg sm:h-20 sm:w-20 sm:text-3xl">
              {user.name.charAt(0).toUpperCase() || "U"}
            </div>
            <div className="min-w-0">
              <h1 className="text-2xl font-bold text-white">{user.name}</h1>
              <p className="mt-1 flex items-center gap-2 break-all text-sm text-white/70">
                <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                {user.email}
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <Card className={cardClassName}>
              <CardHeader className="px-4 pb-0 sm:px-6">
                <CardTitle className={titleClassName}>
                  <User
                    className="h-5 w-5 text-[#05AF2B]"
                    aria-hidden="true"
                  />
                  User ID
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 sm:px-6">
                <div className="flex items-center gap-2">
                  <code className="break-all rounded bg-black/30 px-2 py-1 font-mono text-xs text-white/80">
                    {user._id}
                  </code>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => copyToClipboard(user._id, "User ID")}
                    aria-label="Copy user ID"
                    className={`h-8 w-8 shrink-0 ${copyButtonClassName}`}
                  >
                    <Copy aria-hidden="true" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className={cardClassName}>
              <CardHeader className="px-4 pb-0 sm:px-6">
                <CardTitle className={titleClassName}>
                  <Mail
                    className="h-5 w-5 text-[#05AF2B]"
                    aria-hidden="true"
                  />
                  Email Address
                </CardTitle>
              </CardHeader>
              <CardContent className="px-4 sm:px-6">
                <div className="flex items-center gap-2">
                  <span className="break-all text-sm text-white/90 sm:text-base">
                    {user.email}
                  </span>
                  <Button
                    type="button"
                    size="icon"
                    variant="ghost"
                    onClick={() => copyToClipboard(user.email, "Email")}
                    aria-label="Copy email address"
                    className={`h-8 w-8 shrink-0 ${copyButtonClassName}`}
                  >
                    <Copy aria-hidden="true" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Card className={cardClassName}>
                <CardHeader className="px-4 pb-0 sm:px-6">
                  <CardTitle className={titleClassName}>
                    <Shield
                      className="h-5 w-5 text-[#05AF2B]"
                      aria-hidden="true"
                    />
                    Role
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4 sm:px-6">
                  <Badge
                    variant="secondary"
                    className={`border ${roleBadgeClass}`}
                  >
                    {user.role}
                  </Badge>
                </CardContent>
              </Card>

              <Card className={cardClassName}>
                <CardHeader className="px-4 pb-0 sm:px-6">
                  <CardTitle className={titleClassName}>
                    <Activity
                      className="h-5 w-5 text-[#05AF2B]"
                      aria-hidden="true"
                    />
                    Status
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4 sm:px-6">
                  <Badge
                    variant="secondary"
                    className={`border ${statusBadgeClass}`}
                  >
                    {user.userStatus}
                  </Badge>
                </CardContent>
              </Card>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Card className={cardClassName}>
                <CardHeader className="px-4 pb-0 sm:px-6">
                  <CardTitle className={titleClassName}>
                    <Calendar
                      className="h-5 w-5 text-[#05AF2B]"
                      aria-hidden="true"
                    />
                    Joined
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4 sm:px-6">
                  <p className="text-sm text-white/80 sm:text-base">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                    <span className="block text-sm text-white/50">
                      {new Date(user.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </p>
                </CardContent>
              </Card>

              <Card className={cardClassName}>
                <CardHeader className="px-4 pb-0 sm:px-6">
                  <CardTitle className={titleClassName}>
                    <Calendar
                      className="h-5 w-5 text-[#05AF2B]"
                      aria-hidden="true"
                    />
                    Last Updated
                  </CardTitle>
                </CardHeader>
                <CardContent className="px-4 sm:px-6">
                  <p className="text-sm text-white/80 sm:text-base">
                    {new Date(user.updatedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                    <span className="block text-sm text-white/50">
                      {new Date(user.updatedAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button
              asChild
              variant="outline"
              className="rounded-full border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
            >
              <Link href="/dashboard">Go to Dashboard</Link>
            </Button>
            <Button
              asChild
              className="rounded-full bg-[#05AF2B] text-white hover:bg-[#049a25]"
            >
              <Link href="/">Back to Home</Link>
            </Button>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}

/* eslint-disable */
"use client";

import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { RootState } from "@/redux/store";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import ContainerWrapper from "@/components/common/ContainerWrapper";
import { toast } from "sonner";
import { Copy, Mail, User, Calendar, Shield, Activity } from "lucide-react";

export default function UserDetail() {
  const router = useRouter();
  const { user, accessToken } = useSelector((state: RootState) => state.auth);

  // Redirect if not logged in
  useEffect(() => {
    if (!user || !accessToken) {
      toast.error("Please log in to view your profile.");
      router.push("/login");
    }
  }, [user, accessToken, router]);

  if (!user) {
    return null; // Will redirect
  }

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied to clipboard!`);
  };

  return (
    <section className="py-10 lg:py-24">
      <ContainerWrapper className="flex flex-col items-center">
        <div className="bg-[#071400] rounded-2xl max-w-3xl w-full p-8 lg:p-12 shadow-lg text-white">
          <div className="flex items-center gap-4 mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-[#05AF2B] to-green-600 rounded-full flex items-center justify-center text-3xl font-bold text-white shadow-lg">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold">{user.name}</h1>
              <p className="text-white/70 flex items-center gap-2">
                <Mail className="w-4 h-4" />
                {user.email}
              </p>
            </div>
          </div>

          <div className="grid gap-6">
            {/* User ID */}
            <Card className="bg-black/20 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="w-5 h-5 text-[#05AF2B]" />
                  User ID
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <code className="text-xs text-white/80 font-mono bg-black/30 px-2 py-1 rounded">
                    {user._id}
                  </code>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(user._id, "User ID")}
                    className="text-white/70 hover:text-white"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Email */}
            <Card className="bg-black/20 border-white/10">
              <CardHeader className="pb-3">
                <CardTitle className="text-lg flex items-center gap-2">
                  <Mail className="w-5 h-5 text-[#05AF2B]" />
                  Email Address
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex items-center gap-2">
                  <span className="text-white/90">{user.email}</span>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => copyToClipboard(user.email, "Email")}
                    className="text-white/70 hover:text-white"
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Role & Status */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="bg-black/20 border-white/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Shield className="w-5 h-5 text-[#05AF2B]" />
                    Role
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge
                    variant="secondary"
                    className={`${
                      user.role === "ADMIN" ? "bg-yellow-600" : "bg-[#05AF2B]"
                    } text-white`}
                  >
                    {user.role}
                  </Badge>
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-white/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Activity className="w-5 h-5 text-[#05AF2B]" />
                    Status
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge
                    variant="secondary"
                    className={`${
                      user.userStatus === "ACTIVE"
                        ? "bg-green-600"
                        : user.userStatus === "BANNED"
                        ? "bg-red-600"
                        : "bg-orange-600"
                    } text-white`}
                  >
                    {user.userStatus}
                  </Badge>
                </CardContent>
              </Card>
            </div>

            {/* Dates */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="bg-black/20 border-white/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#05AF2B]" />
                    Joined
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80">
                    {new Date(user.createdAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                    <span className="text-white/50 text-sm block">
                      {new Date(user.createdAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-black/20 border-white/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#05AF2B]" />
                    Last Updated
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80">
                    {new Date(user.updatedAt).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                    <span className="text-white/50 text-sm block">
                      {new Date(user.updatedAt).toLocaleTimeString("en-US", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Token Info (Optional - Dev Only) */}
            {process.env.NODE_ENV === "development" && (
              <Card className="bg-black/20 border-white/10">
                <CardHeader className="pb-3">
                  <CardTitle className="text-lg text-yellow-500">
                    Access Token (Dev Only)
                  </CardTitle>
                  <CardDescription className="text-white/50">
                    Never share this in production
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <code className="text-xs text-white/70 break-all font-mono bg-black/30 p-2 rounded block">
                    {accessToken}
                  </code>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="mt-8 text-center">
            <Button
              onClick={() => router.push("/")}
              className="bg-[#05AF2B] hover:bg-green-600 text-white"
            >
              Back to Home
            </Button>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}

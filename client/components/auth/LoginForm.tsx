"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { FaApple, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import { useLoginUserMutation } from "@/redux/api/authApi";
import { getApiErrorMessage } from "@/lib/apiError";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import ContainerWrapper from "../common/ContainerWrapper";

const REMEMBERED_EMAIL_KEY = "jobfinder:remembered-email";

const readRememberedEmail = (): string => {
  try {
    if (typeof window === "undefined") {
      return "";
    }
    return window.localStorage.getItem(REMEMBERED_EMAIL_KEY) ?? "";
  } catch {
    // Storage can be blocked.
    return "";
  }
};

const inputClassName =
  "h-12 rounded-full border-white/15 bg-white/5 pl-12 pr-12 text-white placeholder:text-white/40 focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/40";

export default function LoginForm() {
  const router = useRouter();
  const [loginUser, { isLoading }] = useLoginUserMutation();
  const [formData, setFormData] = useState(() => ({
    email: readRememberedEmail(),
    password: "",
  }));
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(
    () => readRememberedEmail() !== ""
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      await loginUser({
        email: formData.email.trim(),
        password: formData.password,
      }).unwrap();

      try {
        if (rememberMe) {
          window.localStorage.setItem(
            REMEMBERED_EMAIL_KEY,
            formData.email.trim()
          );
        } else {
          window.localStorage.removeItem(REMEMBERED_EMAIL_KEY);
        }
      } catch {
        // Storage can be blocked.
      }

      toast.success("Welcome back!");
      router.replace("/user-detail");
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Login failed. Check your email and password.")
      );
    }
  };

  return (
    <section className="py-10 lg:py-20">
      <ContainerWrapper>
        <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl bg-[#071400] shadow-xl">
          <div className="lg:flex">
            <div className="flex-1 p-6 sm:p-10 lg:p-12">
              <div className="mx-auto lg:mx-0 lg:max-w-lg">
                <h1 className="mb-2 text-center text-2xl font-bold text-white sm:text-3xl">
                  Log in to your account
                </h1>
                <p className="mb-8 text-center text-sm text-white/70 sm:text-base">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/signup"
                    className="font-medium text-[#05AF2B] transition-colors hover:text-white"
                  >
                    Sign up
                  </Link>
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="relative">
                    <label htmlFor="login-email" className="sr-only">
                      Email address
                    </label>
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
                      aria-hidden="true"
                    />
                    <Input
                      type="email"
                      id="login-email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="Email address"
                      className={inputClassName}
                      required
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="login-password" className="sr-only">
                      Password
                    </label>
                    <Lock
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
                      aria-hidden="true"
                    />
                    <Input
                      type={showPassword ? "text" : "password"}
                      id="login-password"
                      name="password"
                      autoComplete="current-password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Password"
                      className={inputClassName}
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="remember"
                        checked={rememberMe}
                        onCheckedChange={(value) =>
                          setRememberMe(value === true)
                        }
                        className="border-white/50 data-[state=checked]:border-[#05AF2B] data-[state=checked]:bg-[#05AF2B]"
                      />
                      <label
                        htmlFor="remember"
                        className="cursor-pointer text-sm text-white/80"
                      >
                        Remember me
                      </label>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        toast.info("Password reset is not available yet.")
                      }
                      className="text-sm text-white/80 transition-colors hover:text-[#05AF2B]"
                    >
                      Forgot password?
                    </button>
                  </div>

                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="h-12 w-full rounded-full bg-[#05AF2B] text-base font-semibold text-white hover:bg-[#049a25] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {isLoading && (
                      <Loader2 className="animate-spin" aria-hidden="true" />
                    )}
                    {isLoading ? "Logging in..." : "Log in"}
                  </Button>

                  <div className="text-center text-sm text-white/50">or</div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        toast.info("Social login is not available yet.")
                      }
                      aria-label="Continue with Facebook"
                      className="h-12 flex-1 rounded-full border-white/15 bg-black/40 text-white hover:bg-white/10 hover:text-white"
                    >
                      <FaFacebookF aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        toast.info("Social login is not available yet.")
                      }
                      aria-label="Continue with Apple"
                      className="h-12 flex-1 rounded-full border-white/15 bg-black/40 text-white hover:bg-white/10 hover:text-white"
                    >
                      <FaApple aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        toast.info("Social login is not available yet.")
                      }
                      aria-label="Continue with X"
                      className="h-12 flex-1 rounded-full border-white/15 bg-black/40 text-white hover:bg-white/10 hover:text-white"
                    >
                      <FaXTwitter aria-hidden="true" />
                    </Button>
                  </div>
                </form>
              </div>
            </div>

            <div className="relative hidden flex-1 p-4 lg:block">
              <div className="relative h-full min-h-[540px]">
                <Image
                  src="/form-img.png"
                  alt="People working together in an office"
                  fill
                  className="rounded-2xl object-cover"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                />
              </div>
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
} from "lucide-react";
import { FaFacebookF, FaXTwitter } from "react-icons/fa6";
import { FcGoogle } from "react-icons/fc";
import { useCreateUserMutation } from "@/redux/api/userApi";
import { getApiErrorMessage } from "@/lib/apiError";
import Logo from "@/components/shared/Logo";
import ContainerWrapper from "../common/ContainerWrapper";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const inputClassName =
  "h-12 rounded-xl border-border bg-background pl-11 pr-11 text-foreground placeholder:text-muted-foreground focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/20";

const benefits = [
  "Post a role with clear details in minutes.",
  "Edit or delete your listings from your dashboard.",
  "Browse open roles any time, even without an account.",
];

export default function SignUpForm() {
  const router = useRouter();
  const [createUser, { isLoading }] = useCreateUserMutation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((previous) => ({ ...previous, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match.");
      return;
    }

    try {
      const res = await createUser({
        name: formData.name.trim(),
        email: formData.email.trim(),
        password: formData.password,
      }).unwrap();

      if (!res.success) {
        toast.error(res.message || "Sign up failed. Please try again.");
        return;
      }

      toast.success(res.message || "Account created successfully.");
      router.push("/login");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Sign up failed. Please try again."));
    }
  };

  return (
    <section className="py-10 lg:py-16">
      <ContainerWrapper className="max-w-6xl">
        <div className="grid overflow-hidden rounded-3xl border border-border bg-card shadow-[0_30px_80px_-44px_rgba(7,20,0,0.4)] lg:grid-cols-[1.05fr_0.95fr]">
          <div className="p-6 sm:p-10 lg:p-14">
            <div className="mx-auto w-full max-w-md lg:mx-0">
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#05AF2B]/25 bg-[#05AF2B]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#0b6b1f]">
                Get started
              </span>
              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Create your account
              </h1>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Already have an account?{" "}
                <Link
                  href="/login"
                  className="font-semibold text-[#0b6b1f] underline-offset-4 transition-colors hover:text-[#05AF2B] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                >
                  Log in
                </Link>
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-4">
                <div>
                  <label
                    htmlFor="signup-name"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Your name
                  </label>
                  <div className="relative">
                    <User
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type="text"
                      id="signup-name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your full name"
                      className={inputClassName}
                      required
                      minLength={2}
                      maxLength={100}
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-email"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Email address
                  </label>
                  <div className="relative">
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type="email"
                      id="signup-email"
                      name="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className={inputClassName}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-password"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type={showPassword ? "text" : "password"}
                      id="signup-password"
                      name="password"
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="At least 6 characters"
                      className={inputClassName}
                      required
                      minLength={6}
                      maxLength={128}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((value) => !value)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="signup-confirm-password"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Confirm password
                  </label>
                  <div className="relative">
                    <Lock
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
                      aria-hidden="true"
                    />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      id="signup-confirm-password"
                      name="confirmPassword"
                      autoComplete="new-password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Repeat your password"
                      className={inputClassName}
                      required
                      minLength={6}
                      maxLength={128}
                    />
                    <button
                      type="button"
                      onClick={() =>
                        setShowConfirmPassword((value) => !value)
                      }
                      aria-label={
                        showConfirmPassword
                          ? "Hide confirm password"
                          : "Show confirm password"
                      }
                      className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                </div>

                <Button
                  type="submit"
                  disabled={isLoading}
                  className="h-12 w-full rounded-full bg-[#05AF2B] text-base font-semibold text-white shadow-[0_12px_28px_-14px_rgba(5,175,43,0.7)] hover:bg-[#049a25] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading && (
                    <Loader2 className="animate-spin" aria-hidden="true" />
                  )}
                  {isLoading ? "Signing up..." : "Sign up"}
                </Button>

                <div className="flex items-center gap-3 text-xs font-medium uppercase tracking-[0.14em] text-muted-foreground">
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                  or continue with
                  <span className="h-px flex-1 bg-border" aria-hidden="true" />
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      toast.info("Social sign up is not available yet.")
                    }
                    aria-label="Continue with Google"
                    className="h-12 flex-1 cursor-pointer rounded-xl border-border bg-background transition-all duration-150 hover:border-[#05AF2B]/40 hover:bg-[#05AF2B]/[0.05]"
                  >
                    <FcGoogle size={20} aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      toast.info("Social sign up is not available yet.")
                    }
                    aria-label="Continue with Facebook"
                    className="h-12 flex-1 cursor-pointer rounded-xl border-border bg-background text-[#1877F2] transition-all duration-150 hover:border-[#1877F2]/40 hover:bg-[#1877F2]/[0.05] hover:text-[#1877F2]"
                  >
                    <FaFacebookF size={18} aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    onClick={() =>
                      toast.info("Social sign up is not available yet.")
                    }
                    aria-label="Continue with X"
                    className="h-12 flex-1 cursor-pointer rounded-xl border-border bg-background text-foreground transition-all duration-150 hover:border-foreground/30 hover:bg-muted"
                  >
                    <FaXTwitter size={18} aria-hidden="true" />
                  </Button>
                </div>

                <p className="mt-2 text-center text-xs leading-relaxed text-muted-foreground">
                  By signing up, you agree to the{" "}
                  <span className="font-semibold text-foreground">
                    Terms of Service
                  </span>{" "}
                  and to receive occasional emails about your account. Read the{" "}
                  <span className="font-semibold text-foreground">
                    Privacy Policy
                  </span>{" "}
                  to learn how we use your personal data.
                </p>
              </form>
            </div>
          </div>

          <div className="relative hidden overflow-hidden bg-[#071400] lg:block">
            <Image
              src="/form-img.png"
              alt=""
              fill
              className="object-cover opacity-30"
              sizes="(min-width: 1024px) 50vw, 100vw"
            />
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#071400] via-[#071400]/85 to-[#05AF2B]/25"
              aria-hidden="true"
            />
            <div
              className="hero-grid absolute inset-0 opacity-60"
              aria-hidden="true"
            />
            <div className="relative flex h-full flex-col justify-between p-10 text-white">
              <Logo />
              <div>
                <h2 className="text-3xl font-bold leading-tight text-balance">
                  Hire or get hired, without the noise.
                </h2>
                <ul className="mt-6 space-y-3">
                  {benefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-3 text-sm leading-relaxed text-white/75"
                    >
                      <CheckCircle2
                        size={18}
                        className="mt-0.5 shrink-0 text-[#05AF2B]"
                        aria-hidden="true"
                      />
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="text-sm text-white/50">
                One account to post roles and keep them up to date.
              </p>
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </section>
  );
}

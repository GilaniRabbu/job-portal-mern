"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Eye, EyeOff, Loader2, Lock, Mail, User } from "lucide-react";
import { FaApple, FaFacebookF, FaXTwitter } from "react-icons/fa6";
import Image from "next/image";
import { useCreateUserMutation } from "@/redux/api/userApi";
import { getApiErrorMessage } from "@/lib/apiError";
import ContainerWrapper from "../common/ContainerWrapper";
import { Input } from "../ui/input";
import { Button } from "../ui/button";

const inputClassName =
  "h-12 rounded-full border-white/15 bg-white/5 pl-12 pr-12 text-white placeholder:text-white/40 focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/40";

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
    <section className="py-10 lg:py-20">
      <ContainerWrapper>
        <div className="mx-auto w-full max-w-5xl overflow-hidden rounded-2xl bg-[#071400] shadow-xl">
          <div className="lg:flex">
            <div className="flex-1 p-6 sm:p-10 lg:p-12">
              <div className="mx-auto lg:mx-0 lg:max-w-lg">
                <h1 className="mb-2 text-center text-2xl font-bold text-white sm:text-3xl">
                  Create your account
                </h1>
                <p className="mb-8 text-center text-sm text-white/70 sm:text-base">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-medium text-[#05AF2B] transition-colors hover:text-white"
                  >
                    Log in
                  </Link>
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="relative">
                    <label htmlFor="signup-name" className="sr-only">
                      Your name
                    </label>
                    <User
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
                      aria-hidden="true"
                    />
                    <Input
                      type="text"
                      id="signup-name"
                      name="name"
                      autoComplete="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      className={inputClassName}
                      required
                      minLength={2}
                      maxLength={100}
                    />
                  </div>

                  <div className="relative">
                    <label htmlFor="signup-email" className="sr-only">
                      Email address
                    </label>
                    <Mail
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
                      aria-hidden="true"
                    />
                    <Input
                      type="email"
                      id="signup-email"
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
                    <label htmlFor="signup-password" className="sr-only">
                      Password
                    </label>
                    <Lock
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
                      aria-hidden="true"
                    />
                    <Input
                      type={showPassword ? "text" : "password"}
                      id="signup-password"
                      name="password"
                      autoComplete="new-password"
                      value={formData.password}
                      onChange={handleInputChange}
                      placeholder="Password (at least 6 characters)"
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
                      className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      {showPassword ? (
                        <EyeOff className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-5 w-5" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  <div className="relative">
                    <label htmlFor="signup-confirm-password" className="sr-only">
                      Confirm password
                    </label>
                    <Lock
                      className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
                      aria-hidden="true"
                    />
                    <Input
                      type={showConfirmPassword ? "text" : "password"}
                      id="signup-confirm-password"
                      name="confirmPassword"
                      autoComplete="new-password"
                      value={formData.confirmPassword}
                      onChange={handleInputChange}
                      placeholder="Confirm password"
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
                      className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                    >
                      {showConfirmPassword ? (
                        <EyeOff className="h-5 w-5" aria-hidden="true" />
                      ) : (
                        <Eye className="h-5 w-5" aria-hidden="true" />
                      )}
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
                    {isLoading ? "Signing up..." : "Sign up"}
                  </Button>

                  <div className="text-center text-sm text-white/50">or</div>

                  <div className="flex gap-4">
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      onClick={() =>
                        toast.info("Social sign up is not available yet.")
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
                        toast.info("Social sign up is not available yet.")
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
                        toast.info("Social sign up is not available yet.")
                      }
                      aria-label="Continue with X"
                      className="h-12 flex-1 rounded-full border-white/15 bg-black/40 text-white hover:bg-white/10 hover:text-white"
                    >
                      <FaXTwitter aria-hidden="true" />
                    </Button>
                  </div>

                  <p className="mx-auto mt-4 max-w-sm text-center text-xs leading-relaxed text-white/60">
                    By signing up, you agree to the{" "}
                    <span className="font-semibold text-white/80">
                      Terms of Service
                    </span>{" "}
                    and to receive occasional emails about your account. Read
                    the{" "}
                    <span className="font-semibold text-white/80">
                      Privacy Policy
                    </span>{" "}
                    to learn how we use your personal data.
                  </p>
                </form>
              </div>
            </div>

            <div className="relative hidden flex-1 p-4 lg:block">
              <div className="relative h-full min-h-[620px]">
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

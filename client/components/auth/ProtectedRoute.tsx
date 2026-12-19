"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { Loader2 } from "lucide-react";
import type { RootState } from "@/redux/store";

export default function ProtectedRoute({
  children,
}: {
  children: React.ReactNode;
}) {
  const user = useSelector((state: RootState) => state.auth.user);
  const router = useRouter();

  useEffect(() => {
    if (!user) {
      router.replace("/login");
    }
  }, [user, router]);

  if (!user) {
    return (
      <div
        className="flex min-h-[60vh] flex-col items-center justify-center gap-3"
        role="status"
        aria-live="polite"
      >
        <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#05AF2B]/10">
          <Loader2
            className="h-6 w-6 animate-spin text-[#05AF2B]"
            aria-hidden="true"
          />
        </span>
        <p className="text-sm text-muted-foreground">
          Redirecting you to log in...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}

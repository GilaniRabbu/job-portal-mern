"use client";

import { useCallback, useState } from "react";
import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import type { AppDispatch } from "@/redux/store";
import { useLogoutUserMutation } from "@/redux/api/authApi";
import { clearSession } from "@/redux/api/baseApi";

export default function useLogout() {
  const dispatch = useDispatch<AppDispatch>();
  const router = useRouter();
  const [logoutUser] = useLogoutUserMutation();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  const logout = useCallback(async () => {
    if (isLoggingOut) {
      return;
    }

    setIsLoggingOut(true);

    try {
      await logoutUser().unwrap();
    } catch {
      // The server cookie can already be expired. Clear local state anyway.
    }

    await clearSession(dispatch);
    toast.success("You are logged out.");
    router.replace("/login");
    setIsLoggingOut(false);
  }, [dispatch, isLoggingOut, logoutUser, router]);

  return { logout, isLoggingOut };
}

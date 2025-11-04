"use client";
import React from "react";
import Link from "next/link";
import ContainerWrapper from "../common/ContainerWrapper";
import { ChevronDown, LayoutGrid, LogOut } from "lucide-react";
import Logo from "./Logo";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/rootReducer";
import { removeCredentials } from "@/redux/slice/authSlice";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Cookies from "js-cookie";

const DesktopHeader = () => {
  const { user, accessToken } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const isLoggedIn = !!accessToken && !!user;

  const handleLogout = () => {
    dispatch(removeCredentials());
    localStorage.removeItem("accessToken");
    Cookies.remove("accessToken");
    toast.success("Logged out");
    router.push("/login");
  };

  return (
    <div className="bg-[#071400]">
      <ContainerWrapper className="py-5 hidden lg:block">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-5">
            <Logo />
            <button className="px-5 py-2 rounded-full border border-[#05AF2B] text-[#05AF2B] bg-white/5 xl:block hidden">
              <LayoutGrid className="inline-block mr-2" size={16} />
              Categories
            </button>
          </div>

          <div className="flex items-center gap-5">
            {isLoggedIn ? (
              <>
                <div className="flex items-center gap-2 text-white">
                  <span className="font-medium">{user.name}</span>
                  <ChevronDown size={16} />
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 text-[#05AF2B] hover:underline"
                >
                  <LogOut size={16} /> Logout
                </button>
              </>
            ) : (
              <>
            <div className="relative w-xs p-2 rounded-lg bg-white/10">
              <button className="px-3 py-2 rounded-md text-white bg-white/20">
                Freelancer
                <ChevronDown className="inline-block ml-2" size={16} />
              </button>
            </div>
            <Link href="/login" className="px-3 py-2 text-[#05AF2B]">
              BECAME A SELLER
            </Link>
            <Link href="/login" className="px-3 py-2 text-white">
              LOGIN
            </Link>
            <Link
              href="/signup"
              className="px-4 py-2 rounded-full text-white bg-[#05AF2B]"
            >
              Registration
            </Link></>
            )}
          </div>
        </div>
      </ContainerWrapper>
    </div>
  );
};

export default DesktopHeader;

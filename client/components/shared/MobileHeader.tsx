/* eslint-disable */
"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Menu, X, User, Briefcase, LogOut, PlusCircle } from "lucide-react";
import Logo from "./Logo";
import ContainerWrapper from "../common/ContainerWrapper";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { removeCredentials } from "@/redux/slice/authSlice";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import Cookies from "js-cookie";

const MobileHeader = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, accessToken } = useSelector((state: RootState) => state.auth);
  const dispatch = useDispatch();
  const router = useRouter();

  const isLoggedIn = !!accessToken && !!user;

  const handleLogout = () => {
    dispatch(removeCredentials());
    localStorage.removeItem("accessToken");
    Cookies.remove("accessToken");
    toast.success("Logged out");
    setIsOpen(false);
    router.push("/login");
  };

  return (
    <div className="bg-[#071400]">
      <ContainerWrapper className="py-5 block lg:hidden relative z-50">
        <div className="flex items-center justify-between">
          <Logo />
          <button
            onClick={() => setIsOpen(true)}
            className="cursor-pointer text-white"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>

        {/* Overlay */}
        {isOpen && (
          <div
            className="fixed inset-0 bg-black/50 z-40"
            onClick={() => setIsOpen(false)}
          />
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-[#071400] shadow-lg z-50 transform transition-transform duration-300 ${
            isOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex items-center justify-between p-4 border-[#05AF2B] border-b">
            <Logo />
            <button
              onClick={() => setIsOpen(false)}
              className="cursor-pointer text-white"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>
          </div>

          <div className="p-4">
            <div className="flex flex-col space-y-2">
              {/* LOGGED IN */}
              {isLoggedIn ? (
                <>
                  {/* User Greeting */}
                  <div className="px-4 py-3 border-b border-white/10">
                    <p className="text-white/70 text-sm">Hello,</p>
                    <p className="text-white font-medium truncate">
                      {user.name}
                    </p>
                  </div>

                  {/* My Jobs */}
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-white hover:bg-white/10 rounded-md transition"
                  >
                    <Briefcase size={18} />
                    My Jobs
                  </Link>

                  {/* Create Job */}
                  <Link
                    href="/dashboard"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-white hover:bg-white/10 rounded-md transition"
                  >
                    <PlusCircle size={18} />
                    Create Job
                  </Link>

                  {/* Profile */}
                  <Link
                    href="/user-detail"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 px-4 py-2 text-white hover:bg-white/10 rounded-md transition"
                  >
                    <User size={18} />
                    Profile
                  </Link>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="flex items-center gap-3 w-full px-4 py-2 text-red-400 hover:bg-red-600/20 rounded-md transition text-left"
                  >
                    <LogOut size={18} />
                    Logout
                  </button>
                </>
              ) : (
                <>
                  {/* NOT LOGGED IN */}
                  <Link
                    href="/seller/register"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 text-[#05AF2B] font-medium"
                  >
                    BECOME A SELLER
                  </Link>

                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 text-white hover:bg-white/10 rounded-md transition"
                  >
                    LOGIN
                  </Link>

                  <Link
                    href="/signup"
                    onClick={() => setIsOpen(false)}
                    className="px-4 py-2 rounded-full text-white bg-[#05AF2B] hover:bg-green-600 text-center font-medium transition"
                  >
                    Registration
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </ContainerWrapper>
    </div>
  );
};

export default MobileHeader;

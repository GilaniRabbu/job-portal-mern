import type { Metadata } from "next";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import UserDetail from "@/components/home/user-detail";

export const metadata: Metadata = {
  title: "Profile",
};

const UserDetailPage = () => {
  return (
    <ProtectedRoute>
      <UserDetail />
    </ProtectedRoute>
  );
};

export default UserDetailPage;

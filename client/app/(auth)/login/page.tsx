import type { Metadata } from "next";
import LoginForm from "@/components/auth/LoginForm";

export const metadata: Metadata = {
  title: "Log In",
};

const LoginPage = () => {
  return <LoginForm />;
};

export default LoginPage;

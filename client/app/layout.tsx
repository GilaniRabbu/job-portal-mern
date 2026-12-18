import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import ReduxProvider from "@/redux/ReduxProvider";
import { Toaster } from "sonner";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JobFinder — Find and Post Jobs",
    template: "%s | JobFinder",
  },
  description: "Browse open roles and post job openings in one place.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppins.className} flex min-h-screen flex-col antialiased`}
      >
        <ReduxProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Toaster position="top-right" richColors closeButton />
          <Footer />
        </ReduxProvider>
      </body>
    </html>
  );
}

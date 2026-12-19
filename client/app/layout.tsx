import type { Metadata, Viewport } from "next";
import { Open_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { MotionConfig } from "motion/react";
import ReduxProvider from "@/redux/ReduxProvider";
import { Toaster } from "sonner";
import "./globals.css";
import Header from "@/components/shared/Header";
import Footer from "@/components/shared/Footer";

const plusJakarta = Plus_Jakarta_Sans({
  weight: ["500", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const openSans = Open_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "JobFinder — Find and Post Jobs",
    template: "%s | JobFinder",
  },
  description:
    "Browse open roles, compare clear job details, and post openings in one focused job marketplace.",
  applicationName: "JobFinder",
};

export const viewport: Viewport = {
  themeColor: "#071400",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${openSans.variable}`}
      data-scroll-behavior="smooth"
    >
      <body className="flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <MotionConfig reducedMotion="user">
          <ReduxProvider>
            <Header />
            <main className="flex-1">{children}</main>
            <Toaster position="top-right" richColors closeButton />
            <Footer />
          </ReduxProvider>
        </MotionConfig>
      </body>
    </html>
  );
}

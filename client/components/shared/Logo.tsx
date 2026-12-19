import Link from "next/link";
import { Briefcase } from "lucide-react";
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link
      href="/"
      aria-label="JobFinder home"
      className={cn(
        "group inline-flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]",
        className
      )}
    >
      <span
        className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#06c933] to-[#049023] text-white shadow-[0_0_20px_rgba(5,175,43,0.32)] ring-1 ring-white/20 transition-transform duration-200 group-hover:scale-105"
        aria-hidden="true"
      >
        <Briefcase size={17} strokeWidth={2.4} />
      </span>
      <span className="font-display text-lg font-bold tracking-tight text-white">
        Job<span className="text-[#45e869]">Finder</span>
      </span>
    </Link>
  );
};

export default Logo;

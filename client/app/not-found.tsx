import Link from "next/link";
import { ArrowLeft, Search } from "lucide-react";
import ContainerWrapper from "@/components/common/ContainerWrapper";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center py-20">
      <ContainerWrapper className="max-w-2xl text-center">
        <span className="mb-4 inline-flex items-center rounded-full border border-[#05AF2B]/25 bg-[#05AF2B]/10 px-3.5 py-1 font-mono text-xs font-semibold text-[#0b6b1f]">
          404 — Page not found
        </span>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
          The link may be broken or the page may have been moved. Head back home
          or browse open roles.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[#071400] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#05AF2B]"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/jobs"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            <Search size={16} aria-hidden="true" />
            Browse Jobs
          </Link>
        </div>
      </ContainerWrapper>
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import {
  AlertCircle,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Plus,
  RotateCcw,
  Search,
  SearchX,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { useGetAllJobsQuery } from "@/redux/api/jobsApi";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import ContainerWrapper from "@/components/common/ContainerWrapper";
import JobCard from "./job-card";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";
import { cn } from "@/lib/utils";
import type { RootState } from "@/redux/store";

const getPageNumbers = (
  current: number,
  totalPages: number
): (number | "ellipsis")[] => {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const pages: (number | "ellipsis")[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(totalPages - 1, current + 1);

  if (start > 2) pages.push("ellipsis");
  for (let pageNumber = start; pageNumber <= end; pageNumber += 1) {
    pages.push(pageNumber);
  }
  if (end < totalPages - 1) pages.push("ellipsis");
  pages.push(totalPages);
  return pages;
};

const selectTriggerClassName =
  "h-11 w-full rounded-xl border-border bg-background text-sm text-foreground focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/20 sm:w-[170px]";

export default function GetAllJobs({
  initialSearch = "",
}: {
  initialSearch?: string;
}) {
  const user = useSelector((state: RootState) => state.auth.user);
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [debouncedQuery, setDebouncedQuery] = useState(initialSearch.trim());

  const limit = 6;

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
      setPage(1);
    }, 350);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data, isLoading, isFetching, isError, refetch } = useGetAllJobsQuery({
    page,
    limit,
    sortBy,
    sortOrder,
    search: debouncedQuery || undefined,
  });

  useEffect(() => {
    if (isError) {
      toast.error("Could not load jobs. Please try again.");
    }
  }, [isError]);

  const jobs = data?.jobs ?? [];
  const total = data?.total ?? 0;
  const totalPages = data?.totalPages ?? 0;
  const hasFilters =
    Boolean(debouncedQuery) || sortBy !== "createdAt" || sortOrder !== "desc";

  const resetFilters = () => {
    setSearchQuery("");
    setDebouncedQuery("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setPage(1);
  };

  return (
    <section className="py-10 lg:py-16">
      <ContainerWrapper>
        <Reveal className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Browse open roles
            </h1>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Search by title or description, compare compensation, and sort results.
            </p>
          </div>
          <Link
            href={user ? "/dashboard" : "/signup"}
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#071400] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05AF2B]"
          >
            <Plus size={15} aria-hidden="true" />
            Post a Job
          </Link>
        </Reveal>

        {/* Search & Filter Toolbar */}
        <div className="mb-8 rounded-2xl border border-border bg-card p-4 shadow-[0_1px_2px_rgba(7,20,0,0.03)] sm:p-5">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search
                size={17}
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                aria-hidden="true"
              />
              <Input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search by job title, skill, or keyword..."
                aria-label="Search jobs"
                className="h-11 rounded-xl border-border bg-background pl-10 pr-10 text-sm focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setDebouncedQuery("");
                    setPage(1);
                  }}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full p-1 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <X size={15} aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <div className="flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                <SlidersHorizontal size={14} aria-hidden="true" />
                <span className="hidden sm:inline">Sort:</span>
              </div>
              <Select
                value={sortBy}
                onValueChange={(value) => {
                  setSortBy(value);
                  setPage(1);
                }}
              >
                <SelectTrigger className={selectTriggerClassName} aria-label="Sort by">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="createdAt">Newest first</SelectItem>
                  <SelectItem value="title">Job title</SelectItem>
                  <SelectItem value="priceRange">Price range</SelectItem>
                </SelectContent>
              </Select>

              <Select
                value={sortOrder}
                onValueChange={(value: "asc" | "desc") => {
                  setSortOrder(value);
                  setPage(1);
                }}
              >
                <SelectTrigger className={selectTriggerClassName} aria-label="Sort order">
                  <SelectValue placeholder="Order" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="desc">Descending</SelectItem>
                  <SelectItem value="asc">Ascending</SelectItem>
                </SelectContent>
              </Select>

              {hasFilters && (
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={resetFilters}
                  className="h-11 cursor-pointer rounded-xl px-3.5 text-xs font-medium text-muted-foreground hover:text-foreground"
                >
                  <RotateCcw size={14} aria-hidden="true" />
                  Reset
                </Button>
              )}
            </div>
          </div>

          <div className="mt-3 flex items-center justify-between border-t border-border/60 pt-3 text-xs text-muted-foreground">
            <span className="font-mono">
              {isLoading
                ? "Loading roles..."
                : `${total} ${total === 1 ? "role" : "roles"} found`}
              {debouncedQuery ? ` for "${debouncedQuery}"` : ""}
            </span>
            {isFetching && !isLoading && (
              <span className="text-[#05AF2B]">Updating...</span>
            )}
          </div>
        </div>

        {/* Results */}
        {isError ? (
          <div className="rounded-2xl border border-destructive/30 bg-card p-10 text-center">
            <AlertCircle
              size={28}
              className="mx-auto mb-3 text-destructive"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-semibold text-foreground">
              Unable to load jobs
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Something went wrong while fetching open roles.
            </p>
            <Button
              type="button"
              onClick={() => refetch()}
              className="mt-5 cursor-pointer rounded-full bg-[#071400] px-6 text-white hover:bg-[#05AF2B]"
            >
              Try again
            </Button>
          </div>
        ) : isLoading ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div
                key={i}
                className="h-64 animate-pulse rounded-2xl border border-border bg-card p-6"
              />
            ))}
          </div>
        ) : jobs.length > 0 ? (
          <>
            <StaggerGrid
              key={`${debouncedQuery}-${page}-${sortBy}-${sortOrder}`}
              className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {jobs.map((job) => (
                <StaggerItem key={job._id} className="h-full">
                  <JobCard job={job} />
                </StaggerItem>
              ))}
            </StaggerGrid>

            {totalPages > 1 && (
              <nav
                aria-label="Pagination"
                className="mt-10 flex items-center justify-center gap-1.5"
              >
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={page <= 1}
                  className="cursor-pointer rounded-full px-3"
                >
                  <ChevronLeft size={15} aria-hidden="true" />
                  <span className="sr-only sm:not-sr-only">Prev</span>
                </Button>

                {getPageNumbers(page, totalPages).map((item, idx) =>
                  item === "ellipsis" ? (
                    <span
                      key={`ellipsis-${idx}`}
                      className="px-2 text-sm text-muted-foreground"
                    >
                      ...
                    </span>
                  ) : (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setPage(item)}
                      aria-current={page === item ? "page" : undefined}
                      className={cn(
                        "h-9 min-w-9 cursor-pointer rounded-full px-3 font-mono text-xs font-semibold transition-colors",
                        page === item
                          ? "bg-[#071400] text-white"
                          : "border border-border bg-card text-foreground hover:bg-muted"
                      )}
                    >
                      {item}
                    </button>
                  )
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  disabled={page >= totalPages}
                  className="cursor-pointer rounded-full px-3"
                >
                  <span className="sr-only sm:not-sr-only">Next</span>
                  <ChevronRight size={15} aria-hidden="true" />
                </Button>
              </nav>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
            <SearchX
              size={30}
              className="mx-auto mb-3 text-muted-foreground"
              aria-hidden="true"
            />
            <h2 className="font-display text-lg font-semibold text-foreground">
              No matching roles found
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Try adjusting your search terms or resetting your filters.
            </p>
            {hasFilters ? (
              <Button
                type="button"
                variant="outline"
                onClick={resetFilters}
                className="mt-5 cursor-pointer rounded-full px-5"
              >
                Clear filters
              </Button>
            ) : (
              <Link
                href="/"
                className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#05AF2B]"
              >
                Back to home
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </ContainerWrapper>
    </section>
  );
}

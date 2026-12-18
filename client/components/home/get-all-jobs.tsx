"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import {
  ChevronLeft,
  ChevronRight,
  Loader2,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useGetAllJobsQuery } from "@/redux/api/jobsApi";
import { Badge } from "@/components/ui/badge";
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

export default function GetAllJobs() {
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const limit = 6;

  // Wait for the user to stop typing before the search request runs.
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery.trim());
      setPage(1);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data, isLoading, isFetching, isError, error, refetch } =
    useGetAllJobsQuery({
      page,
      limit,
      sortBy,
      sortOrder,
      search: debouncedQuery || undefined,
    });

  const { jobs = [], total = 0, totalPages = 0 } = data || {};

  useEffect(() => {
    if (isError) {
      toast.error("Failed to load jobs. Please try again.");
    }
  }, [isError, error]);

  const isPrevDisabled = page <= 1 || isFetching;
  const isNextDisabled = page >= totalPages || totalPages === 0 || isFetching;
  const isRefreshing = isFetching && !isLoading;

  const handleSortByChange = (value: string) => {
    setSortBy(value);
    setPage(1);
  };

  const handleSortOrderChange = (value: string) => {
    setSortOrder(value === "asc" ? "asc" : "desc");
    setPage(1);
  };

  const clearSearch = () => {
    setSearchQuery("");
    setDebouncedQuery("");
    setPage(1);
  };

  const resetFilters = () => {
    setSearchQuery("");
    setDebouncedQuery("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setPage(1);
  };

  const hasFilters =
    searchQuery.trim().length > 0 ||
    sortBy !== "createdAt" ||
    sortOrder !== "desc";

  return (
    <section className="py-10 lg:py-16">
      <ContainerWrapper>
        <div className="mx-auto w-full max-w-6xl rounded-2xl bg-[#071400] p-6 text-white shadow-xl sm:p-8 lg:p-12">
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold text-white sm:text-3xl">
              All Jobs
            </h1>
            <p className="mt-2 text-sm text-white/60">
              {total > 0
                ? `${total} open ${total === 1 ? "role" : "roles"} available`
                : "Find your next opportunity"}
            </p>
          </div>

          <div className="mb-8 space-y-4">
            <div className="relative mx-auto max-w-xl">
              <label htmlFor="job-search" className="sr-only">
                Search jobs
              </label>
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/40"
                aria-hidden="true"
              />
              <Input
                id="job-search"
                type="text"
                placeholder="Search jobs by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-11 rounded-full border-white/10 bg-white/5 pl-11 pr-11 text-white placeholder:text-white/40 focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/40"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={clearSearch}
                  className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/50 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#05AF2B]"
                  aria-label="Clear search"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:flex-wrap">
              <div className="flex flex-wrap items-center justify-center gap-4">
                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap text-sm text-white/70">
                    Sort by
                  </span>
                  <Select
                    value={sortBy}
                    onValueChange={handleSortByChange}
                    disabled={isFetching}
                  >
                    <SelectTrigger
                      aria-label="Sort jobs by"
                      className="w-[160px] rounded-full border-white/10 bg-white/5 text-white focus-visible:ring-[#05AF2B]/40"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-white/10 bg-[#071400] text-white">
                      <SelectItem value="createdAt">Created At</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                      <SelectItem value="priceRange">Price Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2">
                  <span className="whitespace-nowrap text-sm text-white/70">
                    Order
                  </span>
                  <Select
                    value={sortOrder}
                    onValueChange={handleSortOrderChange}
                    disabled={isFetching}
                  >
                    <SelectTrigger
                      aria-label="Sort order"
                      className="w-[140px] rounded-full border-white/10 bg-white/5 text-white focus-visible:ring-[#05AF2B]/40"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="border-white/10 bg-[#071400] text-white">
                      <SelectItem value="desc">Descending</SelectItem>
                      <SelectItem value="asc">Ascending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {hasFilters && (
                <Button
                  type="button"
                  onClick={resetFilters}
                  variant="outline"
                  className="rounded-full border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
                  disabled={isFetching}
                >
                  <RotateCcw aria-hidden="true" />
                  Reset
                </Button>
              )}
            </div>
          </div>

          {isLoading ? (
            <div
              className="flex h-64 items-center justify-center"
              role="status"
              aria-live="polite"
            >
              <Loader2
                className="h-10 w-10 animate-spin text-[#05AF2B]"
                aria-hidden="true"
              />
              <span className="sr-only">Loading jobs</span>
            </div>
          ) : isError && jobs.length === 0 ? (
            <div className="flex flex-col items-center gap-4 py-16 text-center">
              <p className="text-lg text-white/80">
                We could not load the jobs right now.
              </p>
              <Button
                type="button"
                onClick={() => refetch()}
                className="rounded-full bg-[#05AF2B] text-white hover:bg-[#049a25]"
              >
                Try again
              </Button>
            </div>
          ) : jobs.length > 0 ? (
            <>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {jobs.map((job) => (
                  <article
                    key={job._id}
                    className="flex flex-col rounded-2xl border border-white/10 bg-white/5 p-6 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                  >
                    <h2 className="mb-2 line-clamp-2 text-lg font-semibold leading-snug text-white">
                      {job.title}
                    </h2>
                    <p className="mb-3 text-sm text-white/50">
                      {new Date(job.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    <p className="mb-5 line-clamp-4 text-sm leading-relaxed text-white/70">
                      {job.description}
                    </p>

                    <div className="mb-4 flex flex-wrap gap-2">
                      {job.projectType && (
                        <Badge
                          variant="secondary"
                          className="border border-blue-400/20 bg-blue-500/15 text-blue-100"
                        >
                          {job.projectType}
                        </Badge>
                      )}
                      {job.workplace && (
                        <Badge
                          variant="secondary"
                          className="border border-purple-400/20 bg-purple-500/15 text-purple-100"
                        >
                          {job.workplace}
                        </Badge>
                      )}
                    </div>

                    {job.tags?.length > 0 && (
                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {job.tags.slice(0, 4).map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/10 px-2.5 py-0.5 text-xs text-white/60"
                          >
                            {tag}
                          </span>
                        ))}
                        {job.tags.length > 4 && (
                          <span className="px-1 text-xs text-white/50">
                            +{job.tags.length - 4}
                          </span>
                        )}
                      </div>
                    )}

                    <div className="mt-auto flex items-end justify-between gap-3 border-t border-white/10 pt-4">
                      <div className="min-w-0">
                        <p className="text-xs uppercase tracking-wide text-white/40">
                          Price range
                        </p>
                        <p className="truncate text-sm font-semibold text-[#05AF2B]">
                          {job.priceRange}
                        </p>
                      </div>
                      <div className="min-w-0 text-right">
                        <p className="text-xs uppercase tracking-wide text-white/40">
                          Posted by
                        </p>
                        <p className="truncate text-sm text-white/80">
                          {job.createdBy?.name || "Unknown"}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>

              <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
                <Button
                  type="button"
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={isPrevDisabled}
                  variant="outline"
                  className="w-full rounded-full border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/10 hover:text-white disabled:opacity-40 sm:w-auto"
                >
                  <ChevronLeft aria-hidden="true" />
                  Previous
                </Button>

                <p className="order-first text-center text-sm text-white/70 sm:order-none">
                  Page{" "}
                  <span className="font-semibold text-white">{page}</span> of{" "}
                  <span className="font-semibold text-white">
                    {Math.max(totalPages, 1)}
                  </span>
                  <span className="hidden sm:inline">
                    {" "}
                    · {total} {total === 1 ? "job" : "jobs"}
                  </span>
                  {isRefreshing && (
                    <span className="ml-2 inline-flex items-center gap-1 text-[#05AF2B]">
                      <Loader2
                        className="h-3.5 w-3.5 animate-spin"
                        aria-hidden="true"
                      />
                      Updating
                    </span>
                  )}
                </p>

                <Button
                  type="button"
                  onClick={() => setPage((current) => current + 1)}
                  disabled={isNextDisabled}
                  className="w-full rounded-full bg-[#05AF2B] text-white hover:bg-[#049a25] disabled:opacity-40 sm:w-auto"
                >
                  Next
                  <ChevronRight aria-hidden="true" />
                </Button>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center gap-2 py-16 text-center">
              <p className="text-lg text-white/80">
                {debouncedQuery
                  ? `No jobs found for "${debouncedQuery}"`
                  : "No jobs available at the moment."}
              </p>
              <p className="text-sm text-white/50">
                {debouncedQuery
                  ? "Try a different search term."
                  : "Check back later for new openings."}
              </p>
              {hasFilters && (
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetFilters}
                  className="mt-4 rounded-full border-white/20 bg-transparent text-white hover:border-white/40 hover:bg-white/10 hover:text-white"
                >
                  Clear filters
                </Button>
              )}
            </div>
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}

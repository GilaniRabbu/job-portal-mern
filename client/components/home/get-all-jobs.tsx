/* eslint-disable */
"use client";

import { useState, useEffect, useMemo } from "react";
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
import { toast } from "sonner";
import { Loader2, Search, X, RotateCcw } from "lucide-react";

export default function GetAllJobs() {
  const [page, setPage] = useState(1);
  const [sortBy, setSortBy] = useState("createdAt");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc");
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  const limit = 6;

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
      setPage(1); // ← CRITICAL: reset page on search
    }, 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  const { data, isLoading, isFetching, isError, error } = useGetAllJobsQuery({
    page,
    limit,
    sortBy,
    sortOrder,
    search: debouncedQuery || undefined,
  });

  const { jobs = [], total = 0, totalPages = 0 } = data || {};

  // Error toast
  useMemo(() => {
    if (isError) {
      toast.error("Failed to load jobs. Please try again.");
      console.error("Jobs API error:", error);
    }
  }, [isError, error]);

  const isPrevDisabled = page === 1 || isFetching;
  const isNextDisabled = page === totalPages || isFetching;

  const clearSearch = () => {
    setSearchQuery("");
    setDebouncedQuery("");
    setPage(1);
  };

  // RESET ALL FILTERS
  const resetFilters = () => {
    setSearchQuery("");
    setDebouncedQuery("");
    setSortBy("createdAt");
    setSortOrder("desc");
    setPage(1);
  };

  const hasFilters =
    searchQuery || sortBy !== "createdAt" || sortOrder !== "desc";

  return (
    <section className="py-10 lg:py-24">
      <ContainerWrapper className="flex flex-col items-center">
        <div className="bg-[#071400] rounded-2xl max-w-5xl w-full p-8 lg:p-12 shadow-lg text-white">
          <h1 className="text-2xl font-bold mb-6 text-center">All Jobs</h1>

          {/* Search + Sorting + Reset */}
          <div className="space-y-6 mb-8">
            {/* Search Bar */}
            <div className="relative max-w-md mx-auto">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-white/50 w-5 h-5" />
              <Input
                type="text"
                placeholder="Search jobs by title or description..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 pr-10 bg-black/20 border-white/10 text-white placeholder:text-white/40 focus:ring-[#05AF2B] focus:border-[#05AF2B]"
              />
              {searchQuery && (
                <button
                  onClick={clearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-white/50 hover:text-white"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Sorting + Reset Button */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <div className="flex flex-wrap gap-4 justify-center">
                <div className="flex items-center gap-2">
                  <label className="text-sm text-white/70 whitespace-nowrap">
                    Sort By:
                  </label>
                  <Select
                    value={sortBy}
                    onValueChange={setSortBy}
                    disabled={isFetching}
                  >
                    <SelectTrigger className="w-[180px] bg-[#071400] border-white/10 text-white focus:ring-[#05AF2B]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#071400] text-white border-white/10">
                      <SelectItem value="createdAt">Created At</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                      <SelectItem value="priceRange">Price Range</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex items-center gap-2">
                  <label className="text-sm text-white/70 whitespace-nowrap">
                    Order:
                  </label>
                  <Select
                    value={sortOrder}
                    onValueChange={(v) => setSortOrder(v as "asc" | "desc")}
                    disabled={isFetching}
                  >
                    <SelectTrigger className="w-[120px] bg-[#071400] border-white/10 text-white focus:ring-[#05AF2B]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="bg-[#071400] text-white border-white/10">
                      <SelectItem value="desc">Descending</SelectItem>
                      <SelectItem value="asc">Ascending</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* RESET BUTTON */}
              {hasFilters && (
                <Button
                  onClick={resetFilters}
                  variant="outline"
                  className="border-white/20 text-white hover:bg-white/10 hover:border-white/40 flex items-center gap-2"
                  disabled={isFetching}
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </Button>
              )}
            </div>
          </div>

          {/* Loading */}
          {isLoading || isFetching ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-10 h-10 animate-spin text-[#05AF2B]" />
            </div>
          ) : jobs.length > 0 ? (
            <>
              <div className="space-y-6">
                {jobs.map((job) => (
                  <div
                    key={job._id}
                    className="p-6 bg-black/20 rounded-xl border border-white/10 hover:bg-black/30 transition-all duration-200"
                  >
                    <h3 className="text-lg font-semibold text-white">
                      {job.title}
                    </h3>
                    <p className="text-white/70 mt-1 line-clamp-2 text-sm">
                      {job.description}
                    </p>

                    <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm text-white/60">
                      <p>
                        Posted by:{" "}
                        <span className="text-white/90">
                          {job.createdBy?.name || "Unknown"}
                        </span>
                      </p>
                      <p>
                        Type:{" "}
                        <span className="text-white/90">{job.projectType}</span>
                      </p>
                      <p>
                        Price:{" "}
                        <span className="text-white/90">{job.priceRange}</span>
                      </p>
                      {job.tags?.length > 0 && (
                        <p className="sm:col-span-2">
                          Tags:{" "}
                          <span className="text-white/90">
                            {job.tags.join(", ")}
                          </span>
                        </p>
                      )}
                      {job.categories?.length > 0 && (
                        <p className="sm:col-span-2">
                          Categories:{" "}
                          <span className="text-white/90">
                            {job.categories.join(", ")}
                          </span>
                        </p>
                      )}
                    </div>

                    <p className="text-xs text-white/50 mt-3">
                      Created:{" "}
                      {new Date(job.createdAt).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex flex-col sm:flex-row justify-between items-center mt-8 gap-4">
                <Button
                  onClick={() => setPage((p) => p - 1)}
                  disabled={isPrevDisabled}
                  className="bg-[#05AF2B] hover:bg-green-600 text-white disabled:opacity-50"
                >
                  Previous
                </Button>

                <p className="text-sm text-white/70 text-center">
                  Page <strong>{page}</strong> of <strong>{totalPages}</strong>{" "}
                  ({total} jobs)
                  {debouncedQuery && ` • Searching: "${debouncedQuery}"`}
                </p>

                <Button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={isNextDisabled}
                  className="bg-[#05AF2B] hover:bg-green-600 text-white disabled:opacity-50"
                >
                  Next
                </Button>
              </div>
            </>
          ) : (
            <div className="text-center py-16">
              <p className="text-white/70 text-lg">
                {debouncedQuery
                  ? `No jobs found for "${debouncedQuery}"`
                  : "No jobs available at the moment."}
              </p>
              <p className="text-white/50 text-sm mt-2">
                {debouncedQuery
                  ? "Try a different search term."
                  : "Check back later."}
              </p>
            </div>
          )}
        </div>
      </ContainerWrapper>
    </section>
  );
}

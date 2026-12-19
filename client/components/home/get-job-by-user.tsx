"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import {
  Briefcase,
  CalendarDays,
  Edit,
  Loader2,
  Plus,
  Save,
  Tags,
  Trash2,
  X,
} from "lucide-react";
import Link from "next/link";
import {
  useDeleteJobMutation,
  useGetMyJobsQuery,
  useUpdateJobMutation,
  type Job,
} from "@/redux/api/jobsApi";
import { getApiErrorMessage } from "@/lib/apiError";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatDate } from "@/lib/formatDate";

interface EditFormData {
  title: string;
  description: string;
  projectType: string;
  priceRange: string;
  workplace: string;
  tags: string;
  categories: string;
}

const PROJECT_TYPES = ["Fixed", "Hourly", "Milestone"];

const fieldClassName =
  "mt-1.5 h-11 rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/20";

const textareaClassName =
  "mt-1.5 min-h-32 rounded-xl border-border bg-background text-foreground placeholder:text-muted-foreground focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/20";

const splitList = (value: string): string[] =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

export default function GetJobByUser() {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [jobToDelete, setJobToDelete] = useState<Job | null>(null);

  const { data: jobs = [], isLoading, isError, error } = useGetMyJobsQuery();
  const [updateJob, { isLoading: isUpdating }] = useUpdateJobMutation();
  const [deleteJob, { isLoading: isDeleting }] = useDeleteJobMutation();

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<EditFormData>();

  const projectType = useWatch({ control, name: "projectType" });

  useEffect(() => {
    if (isError) {
      toast.error(getApiErrorMessage(error, "Failed to load your jobs."));
    }
  }, [isError, error]);

  const categoryCount = new Set(
    jobs.flatMap((job) => job.categories ?? []).map((item) => item.trim())
  ).size;
  const latestJobDate = jobs[0]?.createdAt ? formatDate(jobs[0].createdAt) : null;

  const openEditDialog = (job: Job) => {
    setSelectedJob(job);
    reset({
      title: job.title ?? "",
      description: job.description ?? "",
      projectType: job.projectType ?? "",
      priceRange: job.priceRange ?? "",
      workplace: job.workplace ?? "",
      tags: (job.tags ?? []).join(", "),
      categories: (job.categories ?? []).join(", "),
    });
    setEditDialogOpen(true);
  };

  const closeEditDialog = () => {
    setEditDialogOpen(false);
    setSelectedJob(null);
    reset();
  };

  const handleEditOpenChange = (open: boolean) => {
    if (open) {
      setEditDialogOpen(true);
      return;
    }
    if (isUpdating) {
      return;
    }
    closeEditDialog();
  };

  const onSubmitEdit = async (data: EditFormData) => {
    if (!selectedJob) {
      return;
    }

    try {
      await updateJob({
        id: selectedJob._id,
        title: data.title.trim(),
        description: data.description.trim(),
        projectType: data.projectType,
        priceRange: data.priceRange.trim(),
        workplace: data.workplace.trim() || "Not specified",
        tags: splitList(data.tags),
        categories: splitList(data.categories),
      }).unwrap();

      toast.success("Job updated successfully!");
      closeEditDialog();
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Failed to update job. Please try again.")
      );
    }
  };

  const handleDelete = async (jobId: string) => {
    try {
      await deleteJob(jobId).unwrap();
      toast.success("Job deleted successfully!");
      setJobToDelete(null);
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Failed to delete job. Please try again.")
      );
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 mb-4">
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Briefcase size={16} aria-hidden="true" />
            Total postings
          </div>
          <p className="mt-2 text-3xl font-bold text-foreground">
            {isLoading ? "—" : jobs.length}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Tags size={16} aria-hidden="true" />
            Categories used
          </div>
          <p className="mt-2 text-3xl font-bold text-foreground">
            {isLoading ? "—" : categoryCount}
          </p>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <CalendarDays size={16} aria-hidden="true" />
            Latest posting
          </div>
          <p className="mt-2 text-lg font-semibold text-foreground sm:text-xl">
            {isLoading ? "—" : latestJobDate ?? "No postings yet"}
          </p>
        </div>
      </div>

      <div className="rounded-3xl border border-border bg-card p-5 shadow-[0_1px_2px_rgba(7,20,0,0.04)] sm:p-8">
        <div className="mb-6 flex flex-col gap-1 border-b border-border pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-foreground sm:text-2xl">
              My Jobs
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              {isLoading
                ? "Loading your postings..."
                : `${jobs.length} ${jobs.length === 1 ? "job" : "jobs"} posted`}
            </p>
          </div>
        </div>

        {isLoading ? (
          <div
            className="space-y-4"
            role="status"
            aria-live="polite"
          >
            {Array.from({ length: 2 }).map((_, index) => (
              <div
                key={index}
                className="rounded-2xl border border-border p-5"
              >
                <div className="mb-3 h-5 w-1/2 animate-pulse rounded bg-muted" />
                <div className="mb-4 h-3 w-full animate-pulse rounded bg-muted" />
                <div className="flex gap-2">
                  <div className="h-6 w-20 animate-pulse rounded-full bg-muted" />
                  <div className="h-6 w-24 animate-pulse rounded-full bg-muted" />
                </div>
              </div>
            ))}
            <span className="sr-only">Loading your jobs</span>
          </div>
        ) : jobs.length > 0 ? (
          <div className="space-y-4">
            {jobs.map((job) => (
              <article
                key={job._id}
                className="rounded-2xl border border-border bg-background/60 p-5 transition-all duration-200 hover:border-[#05AF2B]/35 hover:bg-background"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="break-words text-base font-semibold text-foreground sm:text-lg">
                      {job.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground">
                      Posted on {formatDate(job.createdAt)}
                    </p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => openEditDialog(job)}
                      aria-label={`Edit ${job.title}`}
                      title="Edit job"
                      className="h-9 w-9 rounded-full border-border bg-card text-foreground hover:border-[#05AF2B]/40 hover:bg-muted"
                      disabled={isUpdating || isDeleting}
                    >
                      <Edit aria-hidden="true" />
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="destructive"
                      onClick={() => setJobToDelete(job)}
                      aria-label={`Delete ${job.title}`}
                      title="Delete job"
                      className="h-9 w-9 rounded-full bg-red-50 text-red-600 hover:bg-red-100"
                      disabled={isUpdating || isDeleting}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <p className="mb-4 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
                  {job.description}
                </p>

                <div className="flex flex-wrap items-center gap-2">
                  {job.projectType && (
                    <Badge className="rounded-full border border-[#05AF2B]/20 bg-[#05AF2B]/10 px-2.5 py-0.5 text-[#0b6b1f]">
                      {job.projectType}
                    </Badge>
                  )}
                  <Badge
                    variant="outline"
                    className="rounded-full border-border bg-card px-2.5 py-0.5 text-muted-foreground"
                  >
                    {job.workplace || "Not specified"}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="rounded-full border-border bg-card px-2.5 py-0.5 font-semibold text-foreground"
                  >
                    {job.priceRange}
                  </Badge>
                </div>

                {((job.categories ?? []).length > 0 ||
                  (job.tags ?? []).length > 0) && (
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-border pt-3">
                    {(job.categories ?? []).map((category, index) => (
                      <span
                        key={`cat-${category}-${index}`}
                        className="rounded-full bg-[#05AF2B]/10 px-2.5 py-0.5 text-xs text-[#0b6b1f]"
                      >
                        {category}
                      </span>
                    ))}
                    {(job.tags ?? []).map((tag, index) => (
                      <span
                        key={`tag-${tag}-${index}`}
                        className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-muted-foreground"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border px-6 py-14 text-center">
            <span
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted text-muted-foreground"
              aria-hidden="true"
            >
              <Briefcase size={26} />
            </span>
            <div>
              <p className="text-lg font-semibold text-foreground">
                You haven&apos;t created any jobs yet.
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Use the Create Job button above to post your first role.
              </p>
            </div>
            <Button
              asChild
              variant="outline"
              className="mt-2 rounded-full border-border bg-background text-foreground hover:bg-muted"
            >
              <Link href="/jobs">
                <Plus aria-hidden="true" />
                Browse jobs for inspiration
              </Link>
            </Button>
          </div>
        )}
      </div>

      {/* Edit dialog */}
      <Dialog open={editDialogOpen} onOpenChange={handleEditOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-border bg-card text-card-foreground sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-foreground">
              Edit Job
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Update the details of your job posting.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmitEdit)} className="space-y-4">
            <div>
              <Label htmlFor="edit-title" className="text-foreground">
                Title
              </Label>
              <Input
                id="edit-title"
                {...register("title", { required: "Title is required" })}
                className={fieldClassName}
                maxLength={200}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="edit-description" className="text-foreground">
                Description
              </Label>
              <Textarea
                id="edit-description"
                {...register("description", {
                  required: "Description is required",
                })}
                className={textareaClassName}
                maxLength={5000}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-600">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-project-type" className="text-foreground">
                  Project Type
                </Label>
                <input
                  type="hidden"
                  {...register("projectType", {
                    required: "Project type is required",
                  })}
                />
                <Select
                  value={projectType || undefined}
                  onValueChange={(value) =>
                    setValue("projectType", value, {
                      shouldValidate: true,
                      shouldDirty: true,
                    })
                  }
                >
                  <SelectTrigger
                    id="edit-project-type"
                    className={`w-full ${fieldClassName}`}
                  >
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    {PROJECT_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.projectType && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.projectType.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="edit-price-range" className="text-foreground">
                  Price Range
                </Label>
                <Input
                  id="edit-price-range"
                  {...register("priceRange", {
                    required: "Price range is required",
                  })}
                  placeholder="e.g. $500 - $1000"
                  className={fieldClassName}
                  maxLength={100}
                />
                {errors.priceRange && (
                  <p className="mt-1 text-sm text-red-600">
                    {errors.priceRange.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="edit-workplace" className="text-foreground">
                Workplace
              </Label>
              <Input
                id="edit-workplace"
                {...register("workplace")}
                placeholder="e.g. Remote, Hybrid, On-site"
                className={fieldClassName}
                maxLength={100}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-tags" className="text-foreground">
                  Tags (comma-separated)
                </Label>
                <Input
                  id="edit-tags"
                  {...register("tags")}
                  placeholder="e.g. React, Node.js, API"
                  className={fieldClassName}
                />
              </div>

              <div>
                <Label htmlFor="edit-categories" className="text-foreground">
                  Categories (comma-separated)
                </Label>
                <Input
                  id="edit-categories"
                  {...register("categories")}
                  placeholder="e.g. Web Development, Backend"
                  className={fieldClassName}
                />
              </div>
            </div>

            <DialogFooter className="mt-6 gap-3">
              <Button
                type="button"
                variant="outline"
                onClick={closeEditDialog}
                disabled={isUpdating}
                className="rounded-full border-border bg-background text-foreground hover:bg-muted"
              >
                <X aria-hidden="true" />
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isUpdating}
                className="rounded-full bg-[#05AF2B] text-white hover:bg-[#049a25]"
              >
                {isUpdating ? (
                  <Loader2 className="animate-spin" aria-hidden="true" />
                ) : (
                  <Save aria-hidden="true" />
                )}
                {isUpdating ? "Saving..." : "Save Changes"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* Delete confirmation dialog */}
      <Dialog
        open={Boolean(jobToDelete)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) {
            setJobToDelete(null);
          }
        }}
      >
        <DialogContent className="border-border bg-card text-card-foreground sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-foreground">
              Delete Job
            </DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Are you sure you want to delete &ldquo;{jobToDelete?.title}
              &rdquo;? This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="mt-4 gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => setJobToDelete(null)}
              disabled={isDeleting}
              className="rounded-full border-border bg-background text-foreground hover:bg-muted"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => jobToDelete && handleDelete(jobToDelete._id)}
              disabled={isDeleting}
              className="rounded-full bg-red-600 text-white hover:bg-red-700"
            >
              {isDeleting ? (
                <Loader2 className="animate-spin" aria-hidden="true" />
              ) : (
                <Trash2 aria-hidden="true" />
              )}
              {isDeleting ? "Deleting..." : "Delete Job"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

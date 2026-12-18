"use client";

import { useEffect, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { Edit, Loader2, Save, Trash2, X } from "lucide-react";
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
  "mt-1 border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/40";

const splitList = (value: string): string[] =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const formatCreatedDate = (value: string): string => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "Unknown date";
  }
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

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
      toast.error(
        getApiErrorMessage(error, "Failed to load your jobs.")
      );
    }
  }, [isError, error]);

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
      <div className="w-full rounded-2xl bg-[#071400] p-6 text-white shadow-xl sm:p-8 lg:p-10">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-white sm:text-2xl">My Jobs</h2>
          <p className="mt-1 text-sm text-white/60">
            {jobs.length} {jobs.length === 1 ? "job" : "jobs"} posted
          </p>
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
            <span className="sr-only">Loading your jobs</span>
          </div>
        ) : jobs.length > 0 ? (
          <div className="space-y-4">
            {jobs.map((job) => (
              <article
                key={job._id}
                className="rounded-xl border border-white/10 bg-white/5 p-4 transition-colors hover:border-white/20 hover:bg-white/[0.07] sm:p-6"
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <h3 className="min-w-0 break-words text-base font-semibold text-white sm:text-lg">
                    {job.title}
                  </h3>
                  <div className="flex shrink-0 gap-2">
                    <Button
                      type="button"
                      size="icon"
                      variant="outline"
                      onClick={() => openEditDialog(job)}
                      aria-label={`Edit ${job.title}`}
                      title="Edit job"
                      className="border-white/15 bg-white/5 text-white hover:border-white/30 hover:bg-white/10 hover:text-white"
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
                      className="bg-red-600/80 text-white hover:bg-red-600"
                      disabled={isUpdating || isDeleting}
                    >
                      <Trash2 aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <p className="mb-4 line-clamp-2 text-sm text-white/70">
                  {job.description}
                </p>

                <div className="mb-4 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2 lg:grid-cols-3">
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-wide text-white/50">
                      Type
                    </p>
                    <Badge
                      variant="secondary"
                      className="border border-blue-400/20 bg-blue-500/15 text-blue-100"
                    >
                      {job.projectType}
                    </Badge>
                  </div>
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-wide text-white/50">
                      Workplace
                    </p>
                    <Badge
                      variant="secondary"
                      className="border border-purple-400/20 bg-purple-500/15 text-purple-100"
                    >
                      {job.workplace || "Not specified"}
                    </Badge>
                  </div>
                  <div>
                    <p className="mb-1 text-xs uppercase tracking-wide text-white/50">
                      Price
                    </p>
                    <Badge
                      variant="secondary"
                      className="border border-green-400/20 bg-green-500/15 text-green-100"
                    >
                      {job.priceRange}
                    </Badge>
                  </div>
                  {(job.categories ?? []).length > 0 && (
                    <div>
                      <p className="mb-1 text-xs uppercase tracking-wide text-white/50">
                        Categories
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {job.categories.slice(0, 3).map((category, index) => (
                          <Badge
                            key={`${category}-${index}`}
                            variant="outline"
                            className="border-white/15 text-xs text-white/70"
                          >
                            {category}
                          </Badge>
                        ))}
                        {job.categories.length > 3 && (
                          <span className="text-xs text-white/50">
                            +{job.categories.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                  {(job.tags ?? []).length > 0 && (
                    <div>
                      <p className="mb-1 text-xs uppercase tracking-wide text-white/50">
                        Tags
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {job.tags.slice(0, 3).map((tag, index) => (
                          <Badge
                            key={`${tag}-${index}`}
                            variant="outline"
                            className="border-white/15 text-xs text-white/70"
                          >
                            {tag}
                          </Badge>
                        ))}
                        {job.tags.length > 3 && (
                          <span className="text-xs text-white/50">
                            +{job.tags.length - 3}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-white/10 pt-3">
                  <p className="text-xs text-white/50">
                    Posted on {formatCreatedDate(job.createdAt)}
                  </p>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-2 py-16 text-center">
            <p className="text-lg text-white/80">
              You haven&apos;t created any jobs yet.
            </p>
            <p className="text-sm text-white/50">
              Use the Create Job button above to post your first role.
            </p>
          </div>
        )}
      </div>

      {/* Edit dialog */}
      <Dialog open={editDialogOpen} onOpenChange={handleEditOpenChange}>
        <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-[#071400] text-white sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-white">
              Edit Job
            </DialogTitle>
            <DialogDescription className="text-white/70">
              Update the details of your job posting.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit(onSubmitEdit)} className="space-y-4">
            <div>
              <Label htmlFor="edit-title" className="text-white/80">
                Title
              </Label>
              <Input
                id="edit-title"
                {...register("title", { required: "Title is required" })}
                className={fieldClassName}
                maxLength={200}
              />
              {errors.title && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="edit-description" className="text-white/80">
                Description
              </Label>
              <Textarea
                id="edit-description"
                {...register("description", {
                  required: "Description is required",
                })}
                className={`min-h-28 ${fieldClassName}`}
                maxLength={5000}
              />
              {errors.description && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.description.message}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <Label htmlFor="edit-project-type" className="text-white/80">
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
                  <SelectContent className="border-white/10 bg-[#071400] text-white">
                    {PROJECT_TYPES.map((type) => (
                      <SelectItem key={type} value={type}>
                        {type}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {errors.projectType && (
                  <p className="mt-1 text-sm text-red-400">
                    {errors.projectType.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="edit-price-range" className="text-white/80">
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
                  <p className="mt-1 text-sm text-red-400">
                    {errors.priceRange.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="edit-workplace" className="text-white/80">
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
                <Label htmlFor="edit-tags" className="text-white/80">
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
                <Label htmlFor="edit-categories" className="text-white/80">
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
                className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
              >
                <X aria-hidden="true" />
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={isUpdating}
                className="bg-[#05AF2B] text-white hover:bg-[#049a25]"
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
        <DialogContent className="border-white/10 bg-[#071400] text-white sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-lg font-semibold text-white">
              Delete Job
            </DialogTitle>
            <DialogDescription className="text-white/70">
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
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="destructive"
              onClick={() => jobToDelete && handleDelete(jobToDelete._id)}
              disabled={isDeleting}
              className="bg-red-600 text-white hover:bg-red-700"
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

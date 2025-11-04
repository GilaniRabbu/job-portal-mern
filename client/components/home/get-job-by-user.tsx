/* eslint-disable */
"use client";

import { useState } from "react";
import {
  useGetMyJobsQuery,
  useUpdateJobMutation,
  useDeleteJobMutation,
} from "@/redux/api/jobsApi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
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
import ContainerWrapper from "@/components/common/ContainerWrapper";
import { toast } from "sonner";
import { Loader2, Plus, Edit, Trash2, Save, X } from "lucide-react";
import Link from "next/link";
import { useForm } from "react-hook-form";

interface Job {
  _id: string;
  title: string;
  description: string;
  projectType: string;
  priceRange: string;
  tags: string[];
  categories: string[];
  createdAt: string;
}

interface EditFormData {
  title: string;
  description: string;
  projectType: string;
  priceRange: string;
  tags: string;
  categories: string;
}

export default function GetJobByUser() {
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);

  const { data: jobs = [], isLoading, isError, error } = useGetMyJobsQuery();

  const [updateJob, { isLoading: isUpdating }] = useUpdateJobMutation();
  const [deleteJob, { isLoading: isDeleting }] = useDeleteJobMutation();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<EditFormData>();

  // Open edit dialog
  const openEditDialog = (job: Job) => {
    setSelectedJob(job);
    setValue("title", job.title);
    setValue("description", job.description);
    setValue("projectType", job.projectType);
    setValue("priceRange", job.priceRange);
    setValue("tags", job.tags.join(", "));
    setValue("categories", job.categories.join(", "));
    setEditDialogOpen(true);
  };

  // Close dialog
  const closeEditDialog = () => {
    setEditDialogOpen(false);
    setSelectedJob(null);
    reset();
  };

  // Submit edit
  const onSubmitEdit = async (data: EditFormData) => {
    if (!selectedJob) return;

    try {
      await updateJob({
        id: selectedJob._id,
        ...data,
        tags: data.tags
          .split(",")
          .map((t) => t.trim())
          .filter(Boolean),
        categories: data.categories
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean),
      }).unwrap();

      toast.success("Job updated successfully!");
      closeEditDialog();
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to update job");
    }
  };

  // Delete job
  const handleDelete = async (jobId: string) => {
    if (!confirm("Are you sure you want to delete this job?")) return;

    try {
      await deleteJob(jobId).unwrap();
      toast.success("Job deleted successfully!");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to delete job");
    }
  };

  if (isError) {
    toast.error("Failed to load your jobs.");
    console.error(error);
  }

  return (
    <section className="py-10 lg:py-24">
      <ContainerWrapper className="flex flex-col items-center">
        <div className="bg-[#071400] rounded-2xl max-w-6xl w-full p-8 lg:p-12 shadow-lg text-white">
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold">My Jobs ({jobs.length})</h1>
            <Link href="/jobs/create">
              <Button className="bg-[#05AF2B] hover:bg-green-600 text-white flex items-center gap-2">
                <Plus className="w-4 h-4" />
                Create Job
              </Button>
            </Link>
          </div>

          {/* Loading */}
          {isLoading ? (
            <div className="flex justify-center items-center h-64">
              <Loader2 className="w-10 h-10 animate-spin text-[#05AF2B]" />
            </div>
          ) : jobs.length > 0 ? (
            <div className="space-y-4">
              {jobs.map((job) => (
                <div
                  key={job._id}
                  className="p-6 bg-black/20 rounded-xl border border-white/10 hover:bg-black/30 transition-all duration-200"
                >
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-lg font-semibold text-white">
                      {job.title}
                    </h3>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => openEditDialog(job)}
                        className="border-white/20 text-white hover:bg-white/10"
                        disabled={isUpdating}
                      >
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button
                        size="sm"
                        variant="destructive"
                        onClick={() => handleDelete(job._id)}
                        className="bg-red-600 hover:bg-red-700 text-white"
                        disabled={isDeleting}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <p className="text-white/70 text-sm mb-3 line-clamp-2">
                    {job.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-3 text-sm text-white/60">
                    <div>
                      <span className="text-white/80 font-medium">Type:</span>
                      <br />
                      <Badge
                        variant="secondary"
                        className="mt-1 bg-blue-600/20 border-blue-400/30 text-blue-100"
                      >
                        {job.projectType}
                      </Badge>
                    </div>
                    <div>
                      <span className="text-white/80 font-medium">Price:</span>
                      <br />
                      <Badge
                        variant="secondary"
                        className="mt-1 bg-green-600/20 border-green-400/30 text-green-100"
                      >
                        {job.priceRange}
                      </Badge>
                    </div>
                    {job.tags?.length > 0 && (
                      <div>
                        <span className="text-white/80 font-medium">Tags:</span>
                        <br />
                        <div className="flex flex-wrap gap-1 mt-1">
                          {job.tags.slice(0, 3).map((tag, i) => (
                            <Badge
                              key={i}
                              variant="outline"
                              className="text-xs border-white/20 text-white/70"
                            >
                              {tag}
                            </Badge>
                          ))}
                          {job.tags.length > 3 && (
                            <span className="text-white/50 text-xs">
                              +{job.tags.length - 3}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                    {job.categories?.length > 0 && (
                      <div>
                        <span className="text-white/80 font-medium">
                          Categories:
                        </span>
                        <br />
                        <div className="flex flex-wrap gap-1 mt-1">
                          {job.categories.slice(0, 2).map((cat, i) => (
                            <Badge
                              key={i}
                              variant="secondary"
                              className="text-xs bg-purple-600/20 border-purple-400/30 text-purple-100"
                            >
                              {cat}
                            </Badge>
                          ))}
                          {job.categories.length > 2 && (
                            <span className="text-white/50 text-xs">
                              +{job.categories.length - 2}
                            </span>
                          )}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex justify-between items-center pt-3 border-t border-white/10">
                    <p className="text-xs text-white/50">
                      Created: {new Date(job.createdAt).toLocaleDateString()}
                    </p>
                    <Badge className="bg-green-600/20 border-green-400/30 text-green-100">
                      Active
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-white/70 text-lg mb-4">
                You haven't created any jobs yet
              </p>
              <Link href="/jobs/create">
                <Button className="bg-[#05AF2B] hover:bg-green-600 text-white">
                  Create Your First Job
                </Button>
              </Link>
            </div>
          )}
        </div>

        {/* EDIT DIALOG */}
        <Dialog open={editDialogOpen} onOpenChange={setEditDialogOpen}>
          <DialogContent className="bg-[#071400] text-white border-white/10 max-w-2xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle>Edit Job</DialogTitle>
              <DialogDescription className="text-white/70">
                Update the details of your job posting.
              </DialogDescription>
            </DialogHeader>

            <form onSubmit={handleSubmit(onSubmitEdit)} className="space-y-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  {...register("title", { required: "Title is required" })}
                  className="mt-1 bg-black/20 border-white/10 text-white focus:ring-[#05AF2B]"
                />
                {errors.title && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.title.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  {...register("description", {
                    required: "Description is required",
                  })}
                  className="mt-1 bg-black/20 border-white/10 text-white focus:ring-[#05AF2B] min-h-24"
                />
                {errors.description && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="projectType">Project Type</Label>
                  <Select
                    onValueChange={(v) => setValue("projectType", v)}
                    defaultValue={selectedJob?.projectType}
                  >
                    <SelectTrigger className="mt-1 bg-black/20 border-white/10 text-white">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#071400] text-white border-white/10">
                      <SelectItem value="Fixed">Fixed</SelectItem>
                      <SelectItem value="Hourly">Hourly</SelectItem>
                      <SelectItem value="Milestone">Milestone</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="priceRange">Price Range</Label>
                  <Input
                    id="priceRange"
                    {...register("priceRange", {
                      required: "Price range is required",
                    })}
                    placeholder="e.g. $500 - $1000"
                    className="mt-1 bg-black/20 border-white/10 text-white focus:ring-[#05AF2B]"
                  />
                  {errors.priceRange && (
                    <p className="text-red-400 text-sm mt-1">
                      {errors.priceRange.message}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="tags">Tags (comma-separated)</Label>
                <Input
                  id="tags"
                  {...register("tags")}
                  placeholder="e.g. React, Node.js, API"
                  className="mt-1 bg-black/20 border-white/10 text-white focus:ring-[#05AF2B]"
                />
              </div>

              <div>
                <Label htmlFor="categories">Categories (comma-separated)</Label>
                <Input
                  id="categories"
                  {...register("categories")}
                  placeholder="e.g. Web Development, Backend"
                  className="mt-1 bg-black/20 border-white/10 text-white focus:ring-[#05AF2B]"
                />
              </div>

              <DialogFooter className="flex gap-3 mt-6">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeEditDialog}
                  className="border-white/20 text-white hover:bg-white/10"
                >
                  <X className="w-4 h-4 mr-2" />
                  Cancel
                </Button>
                <Button
                  type="submit"
                  disabled={isUpdating}
                  className="bg-[#05AF2B] hover:bg-green-600 text-white flex items-center"
                >
                  {isUpdating ? (
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  ) : (
                    <Save className="w-4 h-4 mr-2" />
                  )}
                  Save Changes
                </Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>
      </ContainerWrapper>
    </section>
  );
}

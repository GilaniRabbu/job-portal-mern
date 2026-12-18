"use client";

import { useState } from "react";
import { useSelector } from "react-redux";
import { useForm, useWatch } from "react-hook-form";
import { toast } from "sonner";
import { Loader2, Plus } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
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
import { useCreateJobMutation } from "@/redux/api/jobsApi";
import { getApiErrorMessage } from "@/lib/apiError";
import type { RootState } from "@/redux/store";

interface JobFormFields {
  title: string;
  projectType: string;
  priceRange: string;
  workplace: string;
  description: string;
  tags: string;
  categories: string;
}

const EMPTY_FORM: JobFormFields = {
  title: "",
  projectType: "",
  priceRange: "",
  workplace: "",
  description: "",
  tags: "",
  categories: "",
};

const PROJECT_TYPES = ["Fixed", "Hourly", "Milestone"];

const fieldClassName =
  "mt-1 border-white/10 bg-white/5 text-white placeholder:text-white/40 focus-visible:border-[#05AF2B] focus-visible:ring-[#05AF2B]/40";

const splitList = (value: string): string[] =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

const CreateJobForm = () => {
  const [open, setOpen] = useState(false);
  const user = useSelector((state: RootState) => state.auth.user);
  const [createJob, { isLoading }] = useCreateJobMutation();

  const {
    register,
    handleSubmit,
    reset,
    control,
    setValue,
    formState: { errors },
  } = useForm<JobFormFields>({ defaultValues: EMPTY_FORM });

  const projectType = useWatch({ control, name: "projectType" });

  const handleOpenChange = (nextOpen: boolean) => {
    if (!nextOpen) {
      if (isLoading) {
        return;
      }
      setOpen(false);
      reset(EMPTY_FORM);
      return;
    }

    reset(EMPTY_FORM);
    setOpen(true);
  };

  const onSubmit = async (data: JobFormFields) => {
    if (!user) {
      toast.error("Please log in to create a job.");
      return;
    }

    try {
      await createJob({
        title: data.title.trim(),
        projectType: data.projectType,
        priceRange: data.priceRange.trim(),
        description: data.description.trim(),
        workplace: data.workplace.trim() || "Not specified",
        tags: splitList(data.tags),
        categories: splitList(data.categories),
      }).unwrap();

      toast.success("Job created successfully!");
      setOpen(false);
      reset(EMPTY_FORM);
    } catch (error) {
      toast.error(
        getApiErrorMessage(error, "Failed to create job. Please try again.")
      );
    }
  };

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogTrigger asChild>
        <Button
          type="button"
          className="rounded-full bg-[#05AF2B] px-5 text-white hover:bg-[#049a25]"
        >
          <Plus aria-hidden="true" />
          Create Job
        </Button>
      </DialogTrigger>
      <DialogContent className="max-h-[90vh] overflow-y-auto border-white/10 bg-[#071400] text-white sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="text-lg font-semibold text-white">
            Create Job
          </DialogTitle>
          <DialogDescription className="text-white/70">
            Fill in the details of the role you want to post.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <Label htmlFor="create-title" className="text-white/80">
              Title
            </Label>
            <Input
              id="create-title"
              type="text"
              {...register("title", { required: "Title is required" })}
              placeholder="e.g. Senior Frontend Developer"
              className={fieldClassName}
              maxLength={200}
            />
            {errors.title && (
              <p className="mt-1 text-sm text-red-400">{errors.title.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="create-project-type" className="text-white/80">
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
                  id="create-project-type"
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
              <Label htmlFor="create-price-range" className="text-white/80">
                Price Range
              </Label>
              <Input
                id="create-price-range"
                type="text"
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
            <Label htmlFor="create-workplace" className="text-white/80">
              Workplace
            </Label>
            <Input
              id="create-workplace"
              type="text"
              {...register("workplace")}
              placeholder="e.g. Remote, Hybrid, On-site"
              className={fieldClassName}
              maxLength={100}
            />
          </div>

          <div>
            <Label htmlFor="create-description" className="text-white/80">
              Description
            </Label>
            <Textarea
              id="create-description"
              {...register("description", {
                required: "Description is required",
              })}
              placeholder="Describe the role, responsibilities and requirements..."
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
              <Label htmlFor="create-tags" className="text-white/80">
                Tags (comma-separated)
              </Label>
              <Input
                id="create-tags"
                type="text"
                {...register("tags")}
                placeholder="e.g. React, Node.js"
                className={fieldClassName}
              />
            </div>

            <div>
              <Label htmlFor="create-categories" className="text-white/80">
                Categories (comma-separated)
              </Label>
              <Input
                id="create-categories"
                type="text"
                {...register("categories")}
                placeholder="e.g. Web Development"
                className={fieldClassName}
              />
            </div>
          </div>

          <p className="text-xs text-white/50">
            Posting as{" "}
            <span className="font-medium text-white/80">
              {user?.name || "your account"}
            </span>
          </p>

          <DialogFooter className="mt-6 gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => handleOpenChange(false)}
              disabled={isLoading}
              className="border-white/20 bg-transparent text-white hover:bg-white/10 hover:text-white"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={isLoading}
              className="bg-[#05AF2B] text-white hover:bg-[#049a25]"
            >
              {isLoading && (
                <Loader2 className="animate-spin" aria-hidden="true" />
              )}
              {isLoading ? "Creating..." : "Create Job"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateJobForm;

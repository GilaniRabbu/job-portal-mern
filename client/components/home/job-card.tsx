"use client";

import { useState } from "react";
import { toast } from "sonner";
import {
  ArrowUpRight,
  Calendar,
  Clock,
  Layers,
  MapPin,
  User as UserIcon,
  Wallet,
} from "lucide-react";
import type { Job } from "@/redux/api/jobsApi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatDate } from "@/lib/formatDate";

const JobCard = ({ job }: { job: Job }) => {
  const [open, setOpen] = useState(false);

  const posterName = job.createdBy?.name || "Unknown";
  const posterInitial = posterName.charAt(0).toUpperCase() || "U";
  const tags = job.tags ?? [];
  const categories = job.categories ?? [];

  return (
    <>
      <article className="group flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(7,20,0,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#05AF2B]/40 hover:shadow-[0_18px_40px_-24px_rgba(7,20,0,0.28)]">
        <div className="mb-4 flex items-start gap-3.5">
          <span
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#071400] font-display text-sm font-bold text-white ring-1 ring-black/5 transition-transform duration-200 group-hover:scale-105"
            aria-hidden="true"
          >
            {posterInitial}
          </span>
          <div className="min-w-0 flex-1">
            <h3 className="line-clamp-2 font-display text-base font-semibold leading-snug text-foreground transition-colors group-hover:text-[#071400]">
              {job.title}
            </h3>
            <p className="mt-1 truncate text-xs font-medium text-muted-foreground">
              {posterName}
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-border/80 bg-muted/60 px-2.5 py-1 font-mono text-[11px] font-medium text-muted-foreground">
            <Clock size={11} aria-hidden="true" />
            {formatDate(job.createdAt, { month: "short", day: "numeric" })}
          </span>
        </div>

        <p className="mb-4 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {job.description}
        </p>

        <div className="mb-4 flex flex-wrap gap-1.5">
          {job.projectType && (
            <Badge className="rounded-full border border-[#05AF2B]/20 bg-[#05AF2B]/10 px-2.5 py-0.5 text-xs font-medium text-[#0b6b1f] hover:bg-[#05AF2B]/15">
              {job.projectType}
            </Badge>
          )}
          {job.workplace && (
            <Badge
              variant="outline"
              className="rounded-full border-border bg-background px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
            >
              <MapPin size={11} className="mr-1" aria-hidden="true" />
              {job.workplace}
            </Badge>
          )}
        </div>

        {tags.length > 0 && (
          <div className="mb-5 flex flex-wrap gap-1.5">
            {tags.slice(0, 4).map((tag, index) => (
              <span
                key={`${tag}-${index}`}
                className="rounded-md bg-muted/80 px-2 py-0.5 text-xs font-medium text-muted-foreground"
              >
                {tag}
              </span>
            ))}
            {tags.length > 4 && (
              <span className="px-1 text-xs font-medium text-muted-foreground">
                +{tags.length - 4}
              </span>
            )}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-3 border-t border-border/80 pt-4">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-muted-foreground">
              Compensation
            </p>
            <p className="truncate font-mono text-sm font-semibold text-foreground">
              {job.priceRange}
            </p>
          </div>
          <Button
            type="button"
            variant="secondary"
            size="sm"
            onClick={() => setOpen(true)}
            className="shrink-0 cursor-pointer rounded-full bg-[#071400] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#05AF2B]"
          >
            View details
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">for {job.title}</span>
          </Button>
        </div>
      </article>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[88vh] overflow-y-auto border-0 shadow-2xl sm:max-w-2xl">
          <DialogHeader>
            <div className="flex items-start gap-3.5 pr-6">
              <span
                className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#071400] font-display text-base font-bold text-white"
                aria-hidden="true"
              >
                {posterInitial}
              </span>
              <div className="min-w-0">
                <DialogTitle className="font-display text-xl font-bold leading-snug text-foreground">
                  {job.title}
                </DialogTitle>
                <DialogDescription className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5">
                    <UserIcon size={14} aria-hidden="true" />
                    Posted by {posterName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs">
                    <Calendar size={13} aria-hidden="true" />
                    {formatDate(job.createdAt)}
                  </span>
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          <div className="grid grid-cols-1 gap-3 rounded-2xl border border-border bg-muted/40 p-4 sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Wallet size={16} className="mt-0.5 shrink-0 text-[#05AF2B]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">Compensation</p>
                <p className="truncate font-mono text-sm font-semibold text-foreground">
                  {job.priceRange}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <Layers size={16} className="mt-0.5 shrink-0 text-[#05AF2B]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">Project type</p>
                <p className="truncate text-sm font-semibold text-foreground">
                  {job.projectType}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-[#05AF2B]" aria-hidden="true" />
              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">Workplace</p>
                <p className="truncate text-sm font-semibold text-foreground">
                  {job.workplace}
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-display text-sm font-semibold text-foreground">
              Role description
            </h4>
            <p className="whitespace-pre-line text-sm leading-relaxed text-muted-foreground">
              {job.description}
            </p>
          </div>

          {categories.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-display text-sm font-semibold text-foreground">
                Categories
              </h4>
              <div className="flex flex-wrap gap-2">
                {categories.map((category, index) => (
                  <Badge
                    key={`${category}-${index}`}
                    variant="secondary"
                    className="rounded-full px-3 py-1 text-xs font-medium"
                  >
                    {category}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {tags.length > 0 && (
            <div className="space-y-2">
              <h4 className="font-display text-sm font-semibold text-foreground">
                Skills &amp; tags
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {tags.map((tag, index) => (
                  <span
                    key={`${tag}-${index}`}
                    className="rounded-md border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          )}

          <DialogFooter className="flex-row items-center justify-between border-t border-border pt-4 sm:justify-between">
            <Button
              type="button"
              onClick={() => {
                toast.success(`Application submitted for ${job.title}`);
                setOpen(false);
              }}
              className="cursor-pointer rounded-full bg-[#05AF2B] px-6 text-white hover:bg-[#049a25]"
            >
              Apply Now
            </Button>
            <DialogClose asChild>
              <Button
                type="button"
                variant="outline"
                className="cursor-pointer rounded-full px-6"
              >
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default JobCard;

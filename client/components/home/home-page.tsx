"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Briefcase,
  ChevronDown,
  LayoutDashboard,
  ListChecks,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  UserPlus,
} from "lucide-react";
import { useGetAllJobsQuery } from "@/redux/api/jobsApi";
import { Button } from "@/components/ui/button";
import ContainerWrapper from "@/components/common/ContainerWrapper";
import JobCard from "./job-card";
import HeroBackground from "./HeroBackground";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/MotionPrimitives";
import type { RootState } from "@/redux/store";

const steps = [
  {
    number: "01",
    title: "Create your account",
    description:
      "Sign up with your name, email, and password. Log in to post roles and manage your listings.",
    icon: UserPlus,
  },
  {
    number: "02",
    title: "Search or post a role",
    description:
      "Search open roles by title or description. Hiring? Post a job with type, price range, workplace, and details.",
    icon: Briefcase,
  },
  {
    number: "03",
    title: "Stay in control",
    description:
      "Edit or delete your postings from your dashboard whenever your team's needs change.",
    icon: LayoutDashboard,
  },
];

const reasons = [
  {
    title: "Focused search",
    description:
      "Search matches job titles and descriptions, so you can find roles by the exact skills that matter.",
    icon: Search,
  },
  {
    title: "Clear role details",
    description:
      "Every listing shows project type, workplace, price range, tags, categories, and who posted it.",
    icon: ListChecks,
  },
  {
    title: "Simple job management",
    description:
      "Post, edit, and remove roles from one clean dashboard without unnecessary steps.",
    icon: LayoutDashboard,
  },
  {
    title: "Privacy-minded sessions",
    description:
      "Access tokens stay in memory, and your refresh token lives securely in an HttpOnly cookie.",
    icon: ShieldCheck,
  },
];

const faqs = [
  {
    question: "How do I post a job?",
    answer:
      "Create an account or log in, open your dashboard, and choose Create Job. Add the title, project type, price range, workplace, description, and optional tags and categories.",
  },
  {
    question: "Do I need an account to browse jobs?",
    answer:
      "No. Anyone can browse and search open roles. You need an account to post jobs and manage your listings.",
  },
  {
    question: "How do I edit or delete a job?",
    answer:
      "Open your dashboard and find the role under My Jobs. Use the edit button to update the details or the delete button to remove it. Only the account that posted the job can change it.",
  },
  {
    question: "How does job search work?",
    answer:
      "Search looks for your words in job titles and descriptions. You can also sort results by created date, title, or price range, and switch the order between ascending and descending.",
  },
  {
    question: "What should I include in a job post?",
    answer:
      "Clear details help people decide faster. Add the role title, project type, price range, workplace, a full description, and tags or categories that describe the work.",
  },
];

const HomePage = () => {
  const router = useRouter();
  const user = useSelector((state: RootState) => state.auth.user);
  const [searchTerm, setSearchTerm] = useState("");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const { data, isLoading } = useGetAllJobsQuery({
    page: 1,
    limit: 6,
    sortBy: "createdAt",
    sortOrder: "desc",
  });

  const jobs = data?.jobs ?? [];
  const totalJobs = data?.total ?? 0;

  const topCategories = useMemo(() => {
    const counts = new Map<string, number>();
    jobs.forEach((job) => {
      (job.categories ?? []).forEach((cat) => {
        const trimmed = cat.trim();
        if (trimmed) counts.set(trimmed, (counts.get(trimmed) ?? 0) + 1);
      });
    });
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([name]) => name);
  }, [jobs]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchTerm.trim();
    if (trimmed) {
      router.push(`/jobs?search=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/jobs");
    }
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden py-20 text-white lg:py-28">
        <HeroBackground />

        <ContainerWrapper className="relative z-10 max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#05AF2B]/35 bg-[#05AF2B]/12 px-3.5 py-1.5 text-xs font-medium text-[#7ee796]"
          >
            <Sparkles size={13} aria-hidden="true" />
            {totalJobs > 0
              ? `${totalJobs} open ${totalJobs === 1 ? "role" : "roles"} live now`
              : "Focused job marketplace"}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-3xl font-display text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
          >
            Find your next role with complete clarity.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg"
          >
            Browse transparent job listings with upfront compensation, workplace
            details, and project scope—or post your own opening in minutes.
          </motion.p>

          <motion.form
            onSubmit={handleSearch}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-9 flex max-w-2xl flex-col gap-2.5 rounded-2xl border border-white/15 bg-white/[0.07] p-2 backdrop-blur-md sm:flex-row sm:items-center sm:rounded-full"
          >
            <div className="relative flex flex-1 items-center">
              <Search
                size={18}
                className="pointer-events-none absolute left-4 text-white/50"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by role title or keyword..."
                aria-label="Search jobs by title or keyword"
                className="h-11 w-full rounded-full bg-transparent pl-11 pr-4 text-sm text-white placeholder:text-white/50 focus:outline-none"
              />
            </div>
            <Button
              type="submit"
              className="h-11 cursor-pointer rounded-full bg-[#05AF2B] px-6 text-sm font-semibold text-white shadow-[0_2px_16px_rgba(5,175,43,0.35)] hover:bg-[#049a25]"
            >
              Search Jobs
              <ArrowRight size={15} aria-hidden="true" />
            </Button>
          </motion.form>

          {topCategories.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.25 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-2"
            >
              <span className="text-xs text-white/50">Popular:</span>
              {topCategories.map((cat) => (
                <Link
                  key={cat}
                  href={`/jobs?search=${encodeURIComponent(cat)}`}
                  className="rounded-full border border-white/12 bg-white/[0.05] px-3 py-1 text-xs font-medium text-white/80 transition-colors hover:border-[#05AF2B]/50 hover:bg-white/10 hover:text-white"
                >
                  {cat}
                </Link>
              ))}
            </motion.div>
          )}
        </ContainerWrapper>
      </section>

      {/* Latest Open Roles */}
      <section className="py-16 lg:py-24">
        <ContainerWrapper>
          <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Latest open roles
              </h2>
              <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                Recently published opportunities ready for your review.
              </p>
            </div>
            <Link
              href="/jobs"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b6b1f] transition-colors hover:text-[#05AF2B]"
            >
              Browse all roles
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          {isLoading ? (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="h-64 animate-pulse rounded-2xl border border-border bg-card p-6"
                />
              ))}
            </div>
          ) : jobs.length > 0 ? (
            <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job) => (
                <StaggerItem key={job._id} className="h-full">
                  <JobCard job={job} />
                </StaggerItem>
              ))}
            </StaggerGrid>
          ) : (
            <div className="rounded-2xl border border-dashed border-border bg-card p-12 text-center">
              <p className="font-display text-base font-semibold text-foreground">
                No open roles yet
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                Be the first to post an opportunity on JobFinder.
              </p>
              <Link
                href={user ? "/dashboard" : "/signup"}
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#05AF2B] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#049a25]"
              >
                <Plus size={15} aria-hidden="true" />
                Post a Job
              </Link>
            </div>
          )}
        </ContainerWrapper>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="border-y border-border bg-white py-16 lg:py-24">
        <ContainerWrapper>
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              How JobFinder works
            </h2>
            <p className="mt-2.5 text-sm text-muted-foreground sm:text-base">
              Three straightforward steps from discovery to hiring.
            </p>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {steps.map((step) => {
              const Icon = step.icon;
              return (
                <StaggerItem key={step.number}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-background/60 p-7">
                    <div className="mb-5 flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#071400] text-white">
                        <Icon size={19} aria-hidden="true" />
                      </span>
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {step.number}
                      </span>
                    </div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {step.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </ContainerWrapper>
      </section>

      {/* For Employers / Why JobFinder */}
      <section id="employers" className="surface-grid py-16 lg:py-24">
        <ContainerWrapper>
          <Reveal className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Built for focused hiring
              </h2>
              <p className="mt-2.5 text-sm text-muted-foreground sm:text-base">
                No clutter or hidden fees—just structured job listings that help
                candidates and employers connect faster.
              </p>
            </div>
            <Link
              href={user ? "/dashboard" : "/signup"}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-[#071400] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#05AF2B]"
            >
              {user ? "Open Dashboard" : "Start Hiring"}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </Reveal>

          <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {reasons.map((reason) => {
              const Icon = reason.icon;
              return (
                <StaggerItem key={reason.title}>
                  <div className="flex h-full flex-col rounded-2xl border border-border bg-card p-6 shadow-[0_1px_2px_rgba(7,20,0,0.03)]">
                    <span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#05AF2B]/12 text-[#0b6b1f]">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-base font-semibold text-foreground">
                      {reason.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                      {reason.description}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </ContainerWrapper>
      </section>

      {/* FAQ Section */}
      <section className="border-t border-border bg-white py-16 lg:py-24">
        <ContainerWrapper className="max-w-3xl">
          <Reveal className="mb-10 text-center">
            <h2 className="font-display text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Frequently asked questions
            </h2>
            <p className="mt-2 text-sm text-muted-foreground sm:text-base">
              Everything you need to know about browsing and posting on JobFinder.
            </p>
          </Reveal>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-border bg-background/50 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-4 text-left font-display text-sm font-semibold text-foreground sm:text-base"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-muted-foreground transition-transform duration-200 ${
                        isOpen ? "rotate-180 text-[#05AF2B]" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-border/60 px-6 py-4 text-sm leading-relaxed text-muted-foreground">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </ContainerWrapper>
      </section>
    </div>
  );
};

export default HomePage;

import type { Metadata } from "next";
import GetAllJobs from "@/components/home/get-all-jobs";

export const metadata: Metadata = {
  title: "Browse Jobs",
  description:
    "Search open roles by title or description, compare clear job details, and sort results.",
};

export default async function JobsPage({
  searchParams,
}: {
  searchParams: Promise<{ search?: string | string[] }>;
}) {
  const params = await searchParams;
  const search = Array.isArray(params.search)
    ? params.search[0] ?? ""
    : params.search ?? "";

  return <GetAllJobs initialSearch={search} />;
}

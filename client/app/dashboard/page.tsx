import type { Metadata } from "next";
import ContainerWrapper from "@/components/common/ContainerWrapper";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import CreateJobForm from "@/components/home/create-job-form";
import GetJobByUser from "@/components/home/get-job-by-user";
import { Reveal } from "@/components/motion/MotionPrimitives";

export const metadata: Metadata = {
  title: "Dashboard",
};

const DashboardPage = () => {
  return (
    <ProtectedRoute>
      <section className="py-10 lg:py-16">
        <ContainerWrapper className="max-w-6xl">
          <Reveal className="mb-8 flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="mb-2.5 inline-flex items-center gap-2 rounded-full border border-[#05AF2B]/25 bg-[#05AF2B]/10 px-3 py-1 text-xs font-semibold text-[#0b6b1f]">
                Employer dashboard
              </span>
              <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Manage your listings
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Create, edit, and organize your open roles in one focused workspace.
              </p>
            </div>
            <CreateJobForm />
          </Reveal>
          <GetJobByUser />
        </ContainerWrapper>
      </section>
    </ProtectedRoute>
  );
};

export default DashboardPage;

import type { Metadata } from "next";
import ContainerWrapper from "@/components/common/ContainerWrapper";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import CreateJobForm from "@/components/home/create-job-form";
import GetJobByUser from "@/components/home/get-job-by-user";

export const metadata: Metadata = {
  title: "Dashboard",
};

const DashboardPage = () => {
  return (
    <ProtectedRoute>
      <section className="py-10 lg:py-16">
        <ContainerWrapper className="max-w-6xl">
          <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
                Dashboard
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                Create and manage your job postings.
              </p>
            </div>
            <CreateJobForm />
          </div>
          <GetJobByUser />
        </ContainerWrapper>
      </section>
    </ProtectedRoute>
  );
};

export default DashboardPage;

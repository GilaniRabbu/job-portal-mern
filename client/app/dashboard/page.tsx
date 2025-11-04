import CreateJobForm from "@/components/home/create-job-form";
import GetJobByUser from "@/components/home/get-job-by-user";
import React from "react";

const page = () => {
  return (
    <div>
      <CreateJobForm />
      <GetJobByUser />
    </div>
  );
};

export default page;

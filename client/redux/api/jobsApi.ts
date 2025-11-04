/* eslint-disable */

import { baseApi } from "./baseApi";

export interface Job {
  _id: string;
  id: string;
  title: string;
  projectType: string;
  priceRange: string;
  description: string;
  tags: string[];
  categories: string[];
  createdBy: {
    _id: string;
    name: string;
    id: string;
  };
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface GetAllJobsResponse {
  jobs: Job[];
  total: number;
  page: number;
  totalPages: number;
}

export const jobsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createJob: build.mutation<any, any>({
      query: (data) => ({
        url: "/jobs",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Jobs"],
    }),

    getAllJobs: build.query<
      GetAllJobsResponse,
      {
        page?: number;
        limit?: number;
        sortBy?: string;
        sortOrder?: "asc" | "desc";
        search?: string;
      }
    >({
      query: ({
        page = 1,
        limit = 6,
        sortBy = "createdAt",
        sortOrder = "desc",
        search,
      }) => ({
        url: "/jobs/all",
        method: "GET",
        params: {
          page,
          limit,
          sortBy,
          sortOrder,
          ...(search && { search }),
        },
      }),
      transformResponse: (response: { data?: Partial<GetAllJobsResponse> }) => {
        const data = response.data || {};
        return {
          jobs: Array.isArray(data.jobs) ? data.jobs : [],
          total: Number(data.total) || 0,
          page: Number(data.page) || 1,
          totalPages: Number(data.totalPages) || 0,
        };
      },
      providesTags: ["Jobs"],
    }),

    getMyJobs: build.query<Job[], void>({
      query: () => "/jobs",
      transformResponse: (response: { data?: Job[] }) => response.data || [],
      providesTags: ["Jobs"],
    }),

    updateJob: build.mutation<any, { id: string } & any>({
      query: ({ id, ...data }) => ({
        url: `/jobs/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Jobs"],
    }),

    deleteJob: build.mutation<any, string>({
      query: (id) => ({
        url: `/jobs/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Jobs"],
    }),
  }),
});

export const {
  useCreateJobMutation,
  useGetAllJobsQuery,
  useGetMyJobsQuery,
  useUpdateJobMutation,
  useDeleteJobMutation,
} = jobsApi;

export default jobsApi;

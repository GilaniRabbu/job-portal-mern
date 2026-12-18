import { baseApi } from "./baseApi";
import type { ApiResponse } from "./types";

export interface JobCreator {
  _id?: string;
  id?: string;
  name?: string;
}

export interface Job {
  _id: string;
  id?: string;
  title: string;
  projectType: string;
  priceRange: string;
  description: string;
  tags: string[];
  categories: string[];
  workplace: string;
  createdBy?: JobCreator | null;
  createdAt: string;
  updatedAt: string;
  __v?: number;
}

export interface JobPayload {
  title: string;
  projectType: string;
  priceRange: string;
  description: string;
  workplace: string;
  tags: string[];
  categories: string[];
}

export interface GetAllJobsResponse {
  jobs: Job[];
  total: number;
  page: number;
  totalPages: number;
}

export interface GetJobsParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  search?: string;
}

export const jobsApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createJob: build.mutation<ApiResponse<Job>, JobPayload>({
      query: (data) => ({
        url: "/jobs",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["Jobs"],
    }),

    getAllJobs: build.query<GetAllJobsResponse, GetJobsParams>({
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
      transformResponse: (
        response: ApiResponse<Partial<GetAllJobsResponse>>
      ): GetAllJobsResponse => {
        const data = response?.data ?? {};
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
      transformResponse: (response: ApiResponse<Job[]>): Job[] =>
        Array.isArray(response?.data) ? response.data : [],
      providesTags: ["Jobs"],
    }),

    updateJob: build.mutation<
      ApiResponse<Job>,
      { id: string } & Partial<JobPayload>
    >({
      query: ({ id, ...data }) => ({
        url: `/jobs/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["Jobs"],
    }),

    deleteJob: build.mutation<ApiResponse<null>, string>({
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

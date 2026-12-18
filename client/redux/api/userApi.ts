import { baseApi } from "./baseApi";
import type { ApiResponse } from "./types";
import type { User } from "../slice/authSlice";

export interface CreateUserRequest {
  name: string;
  email: string;
  password: string;
}

const userApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    createUser: build.mutation<ApiResponse<User>, CreateUserRequest>({
      query: (data) => ({
        url: "/users/create",
        method: "POST",
        body: data,
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const { useCreateUserMutation } = userApi;

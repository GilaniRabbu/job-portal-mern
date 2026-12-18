import { baseApi } from "./baseApi";
import { setCredentials } from "../slice/authSlice";
import type { ApiResponse, AuthPayload } from "./types";

export interface LoginRequest {
  email: string;
  password: string;
}

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    loginUser: build.mutation<ApiResponse<AuthPayload>, LoginRequest>({
      query: (data) => ({
        url: "/auth/login",
        method: "POST",
        body: data,
      }),
      async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const { accessToken, refreshToken, user } = data.data;
          dispatch(setCredentials({ user, accessToken, refreshToken }));
        } catch {
          // The mutation hook reports the error to the caller.
        }
      },
      invalidatesTags: ["Auth"],
    }),

    logoutUser: build.mutation<ApiResponse<null>, void>({
      query: () => ({
        url: "/auth/logout",
        method: "POST",
      }),
    }),
  }),
});

export const { useLoginUserMutation, useLogoutUserMutation } = authApi;

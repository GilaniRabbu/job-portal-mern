/* eslint-disable */

import { baseApi } from "./baseApi";
import { setCredentials } from "../slice/authSlice";
import Cookies from "js-cookie";

const authApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    loginUser: build.mutation<any, { email: string; password: string }>({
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

          localStorage.setItem("accessToken", accessToken);
          if (typeof window !== "undefined") {
            Cookies.set("accessToken", accessToken, {
              secure: true,
              sameSite: "strict",
            });
          }
        } catch (err) {
          console.error("Login failed: ", err);
        }
      },
      invalidatesTags: ["Auth"],
    }),
  }),
});

export const { useLoginUserMutation } = authApi;

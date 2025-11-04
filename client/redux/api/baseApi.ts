/* eslint-disable */

import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { RootState } from "../rootReducer";
import { removeCredentials, setCredentials } from "../slice/authSlice";
import Cookies from "js-cookie";

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BASEURL,
  credentials: "include",
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.accessToken;
    headers.set("accept", "application/json");
    if (token) {
      headers.set("authorization", `Bearer ${token}`);
    }
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401) {
    const refreshResult = await rawBaseQuery(
      {
        url: "/auth/refresh-token",
        method: "POST",
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      const data = refreshResult.data as any;
      if (data.success && data.data?.accessToken) {
        api.dispatch(
          setCredentials({
            user: data.data.user || (api.getState() as RootState).auth.user!,
            accessToken: data.data.accessToken,
            refreshToken:
              data.data.refreshToken ||
              (api.getState() as RootState).auth.refreshToken!,
          })
        );

        localStorage.setItem("accessToken", data.data.accessToken);
        Cookies.set("accessToken", data.data.accessToken, {
          secure: true,
          sameSite: "strict",
        });

        result = await rawBaseQuery(args, api, extraOptions);
      } else {
        cleanup(api);
      }
    } else {
      cleanup(api);
    }
  }

  return result;
};

function cleanup(api: any) {
  localStorage.removeItem("accessToken");
  Cookies.remove("accessToken");
  api.dispatch(removeCredentials());
  if (typeof window !== "undefined") {
    window.location.href = "/login";
  }
}

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth", "User", "Jobs"],
  endpoints: () => ({}),
});

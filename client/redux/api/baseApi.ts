import {
  createApi,
  fetchBaseQuery,
  type BaseQueryApi,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import type { UnknownAction } from "@reduxjs/toolkit";
import type { RootState } from "../rootReducer";
import { removeCredentials, setCredentials } from "../slice/authSlice";
import type { ApiResponse, AuthPayload } from "./types";

type SessionDispatch = (action: UnknownAction) => unknown;
type RawExtraOptions = Parameters<typeof rawBaseQuery>[2];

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

const REFRESH_URL = "/auth/refresh-token";

// One shared promise prevents concurrent 401 responses from calling the
// refresh endpoint more than once.
let refreshPromise: Promise<boolean> | null = null;

function isAuthRequest(url: string): boolean {
  return url.startsWith("/auth/");
}

function refreshSession(
  api: BaseQueryApi,
  extraOptions: RawExtraOptions
): Promise<boolean> {
  if (!refreshPromise) {
    refreshPromise = (async () => {
      const result = await rawBaseQuery(
        { url: REFRESH_URL, method: "POST" },
        api,
        extraOptions
      );
      const payload = result.data as ApiResponse<AuthPayload> | undefined;
      const current = (api.getState() as RootState).auth;

      if (!payload?.success || !payload.data?.accessToken) {
        return false;
      }

      const user = payload.data.user ?? current.user;
      if (!user) {
        return false;
      }

      api.dispatch(
        setCredentials({
          user,
          accessToken: payload.data.accessToken,
          refreshToken:
            payload.data.refreshToken ?? current.refreshToken ?? "",
        })
      );
      return true;
    })()
      .catch(() => false)
      .finally(() => {
        refreshPromise = null;
      });
  }

  return refreshPromise;
}

// Clear all session data and wait until redux-persist writes the empty state
// to storage. The optional redirect is used when the session expires.
export async function clearSession(
  dispatch: SessionDispatch,
  options: { redirect?: boolean } = {}
): Promise<void> {
  dispatch(removeCredentials());
  dispatch(baseApi.util.resetApiState());

  try {
    const { persistor } = await import("../store");
    await persistor.flush();
  } catch {
    // Storage can be blocked (for example in private mode).
  }

  if (
    options.redirect &&
    typeof window !== "undefined" &&
    window.location.pathname !== "/login"
  ) {
    window.location.replace("/login");
  }
}

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);
  const url = typeof args === "string" ? args : args.url;

  if (result.error?.status === 401 && !isAuthRequest(url)) {
    const refreshed = await refreshSession(api, extraOptions);

    if (refreshed) {
      result = await rawBaseQuery(args, api, extraOptions);
    } else {
      await clearSession(api.dispatch, { redirect: true });
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithReauth,
  tagTypes: ["Auth", "User", "Jobs"],
  endpoints: () => ({}),
});

import { configureStore } from "@reduxjs/toolkit";
import {
  createTransform,
  persistReducer,
  persistStore,
  type PersistConfig,
} from "redux-persist";
import storage from "redux-persist/lib/storage";
import { rootReducer, type RootState } from "./rootReducer";
import { baseApi } from "./api/baseApi";
import type { AuthState } from "./slice/authSlice";

// Tokens are kept in memory only. The refresh token lives in an HttpOnly
// cookie set by the server, so it must not be written to local storage.
const stripTokens = (state: AuthState): AuthState => ({
  ...state,
  accessToken: null,
  refreshToken: null,
});

const authPersistTransform = createTransform<AuthState, AuthState>(
  (inboundState) => stripTokens(inboundState),
  (outboundState) => stripTokens(outboundState),
  { whitelist: ["auth"] }
);

const persistConfig: PersistConfig<RootState> = {
  key: "root",
  storage,
  whitelist: ["auth"],
  transforms: [authPersistTransform],
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }).concat(baseApi.middleware),
});

// Remove values that older versions of the app wrote to browser storage.
if (typeof window !== "undefined") {
  try {
    window.localStorage.removeItem("accessToken");
    document.cookie = "accessToken=; Max-Age=0; path=/";
  } catch {
    // Storage can be blocked.
  }
}

export const persistor = persistStore(store);
export type { RootState } from "./rootReducer";
export type AppDispatch = typeof store.dispatch;

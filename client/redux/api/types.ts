import type { User } from "../slice/authSlice";

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface AuthPayload {
  accessToken: string;
  refreshToken: string;
  user: User;
}

import { request } from "./client";

export type LoginRequest = { usernameOrEmail: string; password: string };
export type RegisterRequest = { userName: string; email: string; password: string };
export type AuthResponse = { message?: string; expiresIn?: number };
export type VerifyUserRequest = { email: string; verifyCode: string };
export type RefreshTokenRequest = { refreshToken: string };
export type ForgotPasswordRequest = { email: string };
export type ResetPasswordRequest = { resetToken: string; newPassword: string };
export type ChangePasswordRequest = { currentPassword: string; newPassword: string };
export type AuthUser = {
  id: string;
  userName: string;
  email: string;
  isVerified: boolean;
  role?: "ADMIN" | "OWNER" | "USER" | string;
  isAdmin?: boolean;
};
export type ApiMessage = { message?: string };

type MessagePayload = string | ApiMessage;

function normalizeMessage(payload: MessagePayload): string {
  if (typeof payload === "string") {
    return payload;
  }
  return payload.message || "";
}

export async function login(body: LoginRequest): Promise<AuthResponse> {
  return request<AuthResponse>("/api/v1/auth/login", { method: "POST", body: JSON.stringify(body) });
}

export async function register(body: RegisterRequest): Promise<AuthUser> {
  return request<AuthUser>("/api/v1/auth/create", { method: "POST", body: JSON.stringify(body) });
}

export async function verifyUser(body: VerifyUserRequest): Promise<string> {
  const response = await request<MessagePayload>("/api/v1/auth/verify-user", { method: "POST", body: JSON.stringify(body) });
  return normalizeMessage(response);
}

export async function logout(): Promise<string> {
  const response = await request<MessagePayload>("/api/v1/auth/logout", { method: "POST" });
  return normalizeMessage(response);
}

export async function getMe(): Promise<AuthUser> {
  return request<AuthUser>("/api/v1/auth/me", { method: "GET" });
}

export async function refreshToken(body: RefreshTokenRequest): Promise<AuthResponse> {
  return request<AuthResponse>("/api/v1/auth/refresh", { method: "POST", body: JSON.stringify(body) });
}

export async function forgotPassword(body: ForgotPasswordRequest): Promise<string> {
  const response = await request<MessagePayload>("/api/v1/auth/forgot-password", { method: "POST", body: JSON.stringify(body) });
  return normalizeMessage(response);
}

export async function resetPassword(body: ResetPasswordRequest): Promise<string> {
  const response = await request<MessagePayload>("/api/v1/auth/reset-password", { method: "POST", body: JSON.stringify(body) });
  return normalizeMessage(response);
}

export async function changePassword(body: ChangePasswordRequest): Promise<string> {
  const response = await request<MessagePayload>("/api/v1/auth/change-password", { method: "POST", body: JSON.stringify(body) });
  return normalizeMessage(response);
}

const authApi = {
  login,
  register,
  logout,
  verifyUser,
  getMe,
  refreshToken,
  forgotPassword,
  resetPassword,
  changePassword,
};

export default authApi;

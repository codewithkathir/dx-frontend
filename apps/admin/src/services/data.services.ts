import api from "@shared/src/utils/axios";
import {
  LoginPayload,
  LoginResponse,
  ForgotPasswordPayload,
  ForgotPasswordResponse,
  ResetPasswordPayload,
  ResetPasswordResponse,
} from "@apps/type/admin-types";
export const login = async (
  payload:LoginPayload): Promise<LoginResponse> => {
  return api.post("auth/admin_login", payload);
};


// import api from "@shared/src/utils/axios";



export const forgotPassword = async (
  payload: ForgotPasswordPayload
): Promise<ForgotPasswordResponse> => {
  return api.post("auth/admin_forgot_password", payload);
};

/* ======================
   RESET PASSWORD
====================== */

export const resetPassword = async (
  payload: ResetPasswordPayload
): Promise<ResetPasswordResponse> => {
  return api.post("auth/admin_reset_password", payload);
};

export const getProfile = async () => {
  return api.get("profile");
};
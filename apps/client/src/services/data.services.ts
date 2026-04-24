import api from "@shared/src/utils/axios";

export interface User {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  token: string;
  role: number;
  status: number;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface LoginResponse {
  valid: boolean;
  message: string;
  data: User;
}

// Client login service
export const clientLogin = async (payload: LoginPayload): Promise<LoginResponse> => {
  return api.post('auth/client_login', payload);
};

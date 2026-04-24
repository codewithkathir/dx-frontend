export interface User {
  id: number;
  email: string;
  role: number;
}

export interface AuthState { 
  user: User | null;
}
export interface LoginPayload { 
  password: string;
  email: string;
  type: number;
}

export interface User {
  id: number;
  full_name: string;
  email: string;
  phone: string;
  token: string;
  role: number;
  status: number;
}

export interface LoginResponse {
  valid: boolean;
  message: string;
  data: User;
}


export interface ForgotPasswordPayload {
  email: string;
}

export interface ForgotPasswordResponse {
  valid: boolean;
  message: string;
}

/* ======================
   RESET PASSWORD
====================== */

export interface ResetPasswordPayload {
  token: string;
  password: string;
}

export interface ResetPasswordResponse {
  valid: boolean;
  message: string;
}

export type EmployeeStatus = 'active' | 'inactive';

export interface Employee {
  id: number;
  emp_name: string;
  company_name: string;
  dob?: string;
  home_address?: string;
  city_state?: string;
  country?: string;
  phone_no?: string;
  email?: string;
  status: EmployeeStatus;
  comments?: string;
  whatsapp_no?: string;
  emirates_id_no?: string;
  emirates_id_expiry?: string;
  visa_exp_date?: string;
  passport_no?: string;
  passport_exp_date?: string;
  driving_lic_no?: string;
  driving_lic_exp_date?: string;
  created_at?: string;
  updated_at?: string;
}

export interface EmployeeListResponse {
  items: Employee[];
  total: number;
  meta?: {
    total?: number;
    page?: number;
    pageSize?: number;
  };
}

export interface EmployeePayload extends Partial<Employee> {
  emp_name: string;
  company_name?: string;
  email?: string;
  status?: EmployeeStatus;
}

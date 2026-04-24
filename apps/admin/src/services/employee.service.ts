import api from "@shared/src/utils/axios";
import {
  Employee,
  EmployeeListResponse,
  EmployeePayload,
} from "@apps/type/employee-types";
import { PaginationParams } from "@shared/src/components/Datatable/types";

// const toEmployeeList = (raw: any): EmployeeListResponse => {
//   if (!raw) return { items: [], total: 0 };
//   if (Array.isArray(raw)) return { items: raw as Employee[], total: raw.length };
//   if (Array.isArray(raw.items))
//     return { items: raw.items as Employee[], total: raw.total ?? raw.items.length };
//   if (Array.isArray(raw.data))
//     return { items: raw.data as Employee[], total: raw.total ?? raw.data.length };
//   return { items: [], total: 0 };
// };

export const listEmployees = async (
  params: PaginationParams
): Promise<EmployeeListResponse> => {
  const query = {
    limit: params.pageSize,
    offset: (params.page - 1) * params.pageSize,
    sort_by: params.sortField || "created_at",
    order: params.sortOrder || "desc",
    // filters removed per latest requirement
  };

  const data = await api.get("employees", { params: query });
  // console.log(data,"q")
  return data.data;
};

export const getEmployee = async (id: number): Promise<Employee> => {
  return api.get(`employees/${id}`);
};

export const createEmployee = async (
  payload: EmployeePayload
): Promise<Employee> => {
  return api.post("employees", payload);
};

export const updateEmployee = async (
  id: number,
  payload: Partial<EmployeePayload>
): Promise<Employee> => {
  return api.put(`employees/${id}`, payload);
};

export const removeEmployee = async (id: number): Promise<void> => {
  await api.delete(`employees/${id}`);
};

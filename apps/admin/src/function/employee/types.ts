import { EmployeePayload } from "@apps/type/employee-types";

export type FormErrors = Partial<Record<keyof EmployeePayload, string>>;

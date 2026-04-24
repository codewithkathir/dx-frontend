import { EmployeePayload } from "@apps/type/employee-types";

export const emptyForm: EmployeePayload = {
  emp_name: "",
  company_name: "",
  email: "",
  phone_no: "",
  dob: "",
  status: "active",
  country: "",
  city_state: "",
  home_address: "",
  comments: "",
  whatsapp_no: "",
  emirates_id_no: "",
  emirates_id_expiry: "",
  visa_exp_date: "",
  passport_no: "",
  passport_exp_date: "",
  driving_lic_no: "",
  driving_lic_exp_date: "",
};

export const requiredFields: (keyof EmployeePayload)[] = [
  "emp_name",
  "company_name",
  "email",
  "phone_no",
  "dob",
  "status",
  "home_address",
  "city_state",
  "country",
  "whatsapp_no",
  "comments",
  "emirates_id_no",
  "emirates_id_expiry",
  "visa_exp_date",
  "passport_no",
  "passport_exp_date",
  "driving_lic_no",
  "driving_lic_exp_date",
];

export const PHONE_REGEX = /^\+?\d{6,15}$/;

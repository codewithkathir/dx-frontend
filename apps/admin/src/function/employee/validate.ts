import { EmployeePayload } from "@apps/type/employee-types";
import { PHONE_REGEX, requiredFields } from "./constants";
import { FormErrors } from "./types";

export const validateField = (
  key: keyof EmployeePayload,
  value: string | undefined
): string | undefined => {
  const trimmed = value?.trim() || "";
  switch (key) {
    case "emp_name":
      return trimmed ? undefined : "Name is required";
    case "company_name":
      return trimmed ? undefined : "Company is required";
    case "email":
      if (!trimmed) return "Email is required";
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)
        ? undefined
        : "Enter a valid email";
    case "phone_no":
      if (!trimmed) return "Phone is required";
      return PHONE_REGEX.test(trimmed)
        ? undefined
        : "Phone must be digits (min 6, max 15)";
    case "dob":
      return trimmed ? undefined : "Date of birth is required";
    case "status":
      return trimmed ? undefined : "Status is required";
    case "city_state":
      return trimmed ? undefined : "City / State is required";
    case "country":
      return trimmed ? undefined : "Country is required";
    case "whatsapp_no":
      if (!trimmed) return "WhatsApp is required";
      return PHONE_REGEX.test(trimmed)
        ? undefined
        : "WhatsApp must be digits (min 6, max 15)";
    case "comments":
      return trimmed ? undefined : "Comments are required";
    case "home_address":
      return trimmed ? undefined : "Home address is required";
    case "emirates_id_no":
      return trimmed ? undefined : "Emirates ID is required";
    case "emirates_id_expiry":
      return trimmed ? undefined : "Emirates ID expiry is required";
    case "visa_exp_date":
      return trimmed ? undefined : "Visa expiry is required";
    case "passport_no":
      return trimmed ? undefined : "Passport number is required";
    case "passport_exp_date":
      return trimmed ? undefined : "Passport expiry is required";
    case "driving_lic_no":
      return trimmed ? undefined : "Driving license is required";
    case "driving_lic_exp_date":
      return trimmed ? undefined : "Driving license expiry is required";
    default:
      return undefined;
  }
};

export const validateAll = (draft: EmployeePayload): FormErrors => {
  const errors: FormErrors = {};
  requiredFields.forEach((field) => {
    const err = validateField(field, (draft as any)[field]);
    if (err) errors[field] = err;
  });
  return errors;
};

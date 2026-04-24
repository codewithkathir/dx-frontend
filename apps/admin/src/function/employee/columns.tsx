import { Column } from "@shared/src/components/Datatable";
import { Employee } from "@apps/type/employee-types";
import { Badge } from "@shared/src/components/Datatable";
import { Phone, MapPin, Building2, Mail } from "lucide-react";
import { formatDate } from "./utils";

export const buildEmployeeColumns = (): Column<Employee>[] => [
  {
    key: "emp_name",
    title: "Employee",
    width: "w-64",
    sticky: "left",
    stickyOffset: 48,
    sortable: true,
    filterable: false,
    render: (emp) => (
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-white flex items-center justify-center font-semibold shadow-sm">
          {emp.emp_name?.charAt(0) ?? "?"}
        </div>
        <div>
          <div className="font-semibold text-gray-900">{emp.emp_name}</div>
          <div className="text-xs text-gray-500 flex items-center gap-1">
            <Mail className="w-3 h-3" />
            {emp.email || "—"}
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "dob",
    title: "DOB",
    width: "w-32",
    render: (emp) => formatDate(emp.dob),
  },
  {
    key: "company_name",
    title: "Company",
    width: "w-44",
    sortable: true,
    render: (emp) => (
      <div className="flex items-center gap-2">
        <Building2 className="w-4 h-4 text-gray-400" />
        <span className="text-sm text-gray-700">{emp.company_name}</span>
      </div>
    ),
  },
  {
    key: "phone_no",
    title: "Phone",
    width: "w-36",
    render: (emp) => (
      <div className="flex items-center gap-2 text-gray-700 text-sm">
        <Phone className="w-4 h-4 text-gray-400" />
        {emp.phone_no || "—"}
      </div>
    ),
  },
  {
    key: "whatsapp_no",
    title: "WhatsApp",
    width: "w-44",
    render: (emp) => emp.whatsapp_no || "—",
  },
  {
    key: "emirates_id_no",
    title: "Emirates ID",
    width: "w-44",
    render: (emp) => emp.emirates_id_no || "—",
  },
  {
    key: "emirates_id_expiry",
    title: "EID Expiry",
    width: "w-44",
    render: (emp) => formatDate(emp.emirates_id_expiry),
  },
  {
    key: "city_state",
    title: "Location",
    width: "w-44",
    render: (emp) => (
      <div className="flex items-center gap-2 text-gray-700 text-sm">
        <MapPin className="w-4 h-4 text-gray-400" />
        {emp.city_state || emp.country || "—"}
      </div>
    ),
  },
  {
    key: "visa_exp_date",
    title: "Visa Exp",
    width: "w-44",
    render: (emp) => formatDate(emp.visa_exp_date),
  },
  {
    key: "passport_no",
    title: "Passport #",
    width: "w-44",
    render: (emp) => emp.passport_no || "—",
  },
  {
    key: "passport_exp_date",
    title: "Passport Exp",
    width: "w-44",
    render: (emp) => formatDate(emp.passport_exp_date),
  },
  {
    key: "driving_lic_no",
    title: "DL #",
    width: "w-44",
    render: (emp) => emp.driving_lic_no || "—",
  },
  {
    key: "driving_lic_exp_date",
    title: "DL Exp",
    width: "w-44",
    render: (emp) => formatDate(emp.driving_lic_exp_date),
  },
  {
    key: "status",
    title: "Status",
    sortable: true,
    render: (emp) => (
      <Badge variant={emp.status === "active" ? "success" : "warning"}>
        {emp.status === "active" ? "Active" : "Inactive"}
      </Badge>
    ),
    align: "center",
  },
  {
    key: "comments",
    title: "Comments",
    render: (emp) =>
      emp.comments && emp.comments.length > 40
        ? `${emp.comments.slice(0, 40)}…`
        : emp.comments || "—",
  },
];

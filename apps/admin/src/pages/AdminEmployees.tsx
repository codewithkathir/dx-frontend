import { useCallback, useEffect, useState } from "react";
import {
  DataTable,
  Column,
  PaginationParams,
  useModal,
  useConfirm,
  Button,
} from "@shared/src/components/Datatable";
import {
  Employee,
  EmployeePayload,
  EmployeeStatus,
} from "@apps/type/employee-types";
import {
  listEmployees,
  createEmployee,
  updateEmployee,
  removeEmployee,
} from "../services/employee.service";
import { useToast } from "@shared/src/components/toast/ToastProvider";
import { ShieldCheck } from "lucide-react";
import { EmployeeForm } from "../components/EmployeeForm";
import { buildEmployeeColumns } from "../function/employee/columns";
import { emptyForm } from "../function/employee/constants";
import { formatDate } from "../function/employee/utils";
import { validateAll, validateField } from "../function/employee/validate";
import { FormErrors } from "../function/employee/types";

export default function Employees() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [pagination, setPagination] = useState({
    currentPage: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 1,
  });
  const [tableParams, setTableParams] = useState<PaginationParams>({
    page: 1,
    pageSize: 10,
    sortField: "created_at",
    sortOrder: "desc",
    filters: {},
    searchQuery: "",
  });
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [draft, setDraft] = useState<EmployeePayload>(emptyForm);
  const [formErrors, setFormErrors] = useState<FormErrors>({});
  const [editingId, setEditingId] = useState<number | null>(null);

  const formModal = useModal();
  const { confirm, modal: confirmModal } = useConfirm();
  const { showToast } = useToast();

  const validateForm = () => {
    const errors = validateAll(draft);
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const loadEmployees = useCallback(
    async (params: PaginationParams) => {
      setLoading(true);
      try {
        const res = await listEmployees(params);
        const total = res.meta?.total ?? res.total ?? res.items.length;

        setEmployees(res.items);
        setPagination({
          currentPage: params.page,
          pageSize: params.pageSize,
          totalItems: total,
          totalPages: Math.max(1, Math.ceil(total / params.pageSize)),
        });
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : "Unable to load employees";
        showToast(message, "error");
      } finally {
        setLoading(false);
      }
    },
    [showToast]
  );

  useEffect(() => {
    loadEmployees(tableParams);
  }, [loadEmployees, tableParams]);

  const handleFieldChange = useCallback(
    (key: keyof EmployeePayload, value: string) => {
      setDraft((prev) => ({ ...prev, [key]: value }));
      setFormErrors((prev) => {
        const next = { ...prev };
        const err = validateField(key, value);
        if (err) next[key] = err;
        else delete next[key];
        return next;
      });
    },
    [validateField]
  );

  const openCreate = () => {
    setDraft(emptyForm);
    setEditingId(null);
    setFormErrors({});
    formModal.open();
  };

  const openEdit = (employee: Employee) => {
    setEditingId(employee.id);
    setDraft({
      ...employee,
      emp_name: employee.emp_name ?? "",
      company_name: employee.company_name ?? "",
      email: employee.email ?? "",
      phone_no: employee.phone_no ?? "",
      dob: employee.dob ?? "",
      country: employee.country ?? "",
      city_state: employee.city_state ?? "",
      home_address: employee.home_address ?? "",
      status: (employee.status as EmployeeStatus) || "active",
      comments: employee.comments ?? "",
      whatsapp_no: employee.whatsapp_no ?? "",
      emirates_id_no: employee.emirates_id_no ?? "",
      emirates_id_expiry: employee.emirates_id_expiry ?? "",
      visa_exp_date: employee.visa_exp_date ?? "",
      passport_no: employee.passport_no ?? "",
      passport_exp_date: employee.passport_exp_date ?? "",
      driving_lic_no: employee.driving_lic_no ?? "",
      driving_lic_exp_date: employee.driving_lic_exp_date ?? "",
    });
    setFormErrors({});
    formModal.open();
  };

  const handleDelete = (employee: Employee) => {
    confirm({
      title: "Delete employee",
      message: `Are you sure you want to delete ${employee.emp_name}? This cannot be undone.`,
      variant: "danger",
      onConfirm: async () => {
        try {
          await removeEmployee(employee.id);
          showToast("Employee deleted", "success");
          setTableParams((prev) => ({ ...prev, page: 1 }));
        } catch (error: unknown) {
          const message =
            error instanceof Error ? error.message : "Delete failed";
          showToast(message, "error");
        }
      },
    });
  };

  const handleSave = async () => {
    if (!validateForm()) {
      showToast("Please fix the highlighted fields", "warning");
      return;
    }
    setSubmitting(true);
    try {
      if (editingId) {
        await updateEmployee(editingId, draft);
        showToast("Employee updated", "success");
      } else {
        await createEmployee(draft);
        showToast("Employee created", "success");
      }
      formModal.close();
      setDraft(emptyForm);
      setEditingId(null);
      setTableParams((prev) => ({
        ...prev,
        page: editingId ? pagination.currentPage : 1,
      }));
    } catch (error: unknown) {
      const message = error instanceof Error ? error.message : "Save failed";
      showToast(message, "error");
    } finally {
      setSubmitting(false);
    }
  };

  // const columns: Column<Employee>[] = [
  const columns: Column<Employee>[] = buildEmployeeColumns();
 
  return (
    <div className="space-y-6">

      <DataTable
        title="Employee Directory"
        columns={columns}
        data={employees}
        pagination={pagination}
        loading={loading}
        searchable={false}
        selectable
        refreshable
        exportable
        filtersEnabled={false}
        onRefresh={() => setTableParams((prev) => ({ ...prev }))}
        rowKey="id"
        onPaginationChange={setTableParams}
        defaultSortField="created_at"
        defaultSortOrder="desc"
        onEdit={openEdit}
        onDelete={handleDelete}
        onAdd={openCreate}
        emptyMessage="No employees yet. Start by creating one."
      />

      {formModal.isOpen && (
        <EmployeeForm
          draft={draft}
          errors={formErrors}
          onChange={handleFieldChange}
          onSave={handleSave}
          loading={submitting}
          mode={editingId ? "edit" : "create"}
          onClose={formModal.close}
        />
      )}

      {confirmModal}
    </div>
  );
}

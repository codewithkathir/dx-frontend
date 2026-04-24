import { EmployeePayload, EmployeeStatus } from "@apps/type/employee-types";
import { FormModal } from "@shared/src/components/Modals";
import MaterialInput from "@apps/shared/src/components/form/MaterialInput";
import MaterialTextarea from "@apps/shared/src/components/form/MaterialTextarea";
import {
  User,
  Building2,
  AtSign,
  Phone,
  MapPin,
  Calendar,
  Globe2,
} from "lucide-react";

type FormErrors = Partial<Record<keyof EmployeePayload, string>>;

interface EmployeeFormProps {
  draft: EmployeePayload;
  errors: FormErrors;
  loading: boolean;
  mode: "create" | "edit";
  onChange: (key: keyof EmployeePayload, value: string) => void;
  onSave: () => void;
  onClose: () => void;
}

export function EmployeeForm({
  draft,
  errors,
  loading,
  mode,
  onChange,
  onSave,
  onClose,
}: EmployeeFormProps) {
  return (
    <FormModal
      isOpen
      onClose={onClose}
      onSubmit={onSave}
      title={mode === "create" ? "Create Employee" : "Update Employee"}
      submitLabel={mode === "create" ? "Create" : "Update"}
      icon={User}
      size="xl"
      loading={loading}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MaterialInput
          id="emp_name"
          value={draft.emp_name}
          placeholder="Jane Doe"
          onChange={(e) => onChange("emp_name", e.target.value)}
          helperText="Full legal name"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.emp_name}
          forceTouch={!!errors.emp_name}
          icon={<User className="w-4 h-4" />}
        />
        <MaterialInput
          id="company_name"
          value={draft.company_name ?? ""}
          placeholder="ACME LLC"
          onChange={(e) => onChange("company_name", e.target.value)}
          helperText="Employer"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.company_name}
          forceTouch={!!errors.company_name}
          icon={<Building2 className="w-4 h-4" />}
        />

        <MaterialInput
          id="email"
          type="email"
          value={draft.email ?? ""}
          placeholder="jane@example.com"
          onChange={(e) => onChange("email", e.target.value)}
          helperText="Work email"
          validate={(v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())}
          errorMessage={errors.email}
          forceTouch={!!errors.email}
          icon={<AtSign className="w-4 h-4" />}
        />
        <MaterialInput
          id="phone_no"
          value={draft.phone_no ?? ""}
          placeholder="+971500000000"
          onChange={(e) => onChange("phone_no", e.target.value)}
          helperText="Primary contact"
          type="tel"
          inputMode="tel"
          pattern="\\+?\\d{6,15}"
          validate={(v) => /^\+?\d{6,15}$/.test(v.trim())}
          errorMessage={errors.phone_no}
          forceTouch={!!errors.phone_no}
          icon={<Phone className="w-4 h-4" />}
        />

        <MaterialInput
          id="city_state"
          value={draft.city_state ?? ""}
          placeholder="Dubai, DU"
          onChange={(e) => onChange("city_state", e.target.value)}
          helperText="City / State"
          icon={<MapPin className="w-4 h-4" />}
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.city_state}
          forceTouch={!!errors.city_state}
        />
        <MaterialInput
          id="home_address"
          value={draft.home_address ?? ""}
          placeholder="123 Main St"
          onChange={(e) => onChange("home_address", e.target.value)}
          helperText="Home address"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.home_address}
          forceTouch={!!errors.home_address}
        />
        <MaterialInput
          id="dob"
          type="date"
          value={draft.dob ?? ""}
          placeholder="DOB"
          onChange={(e) => onChange("dob", e.target.value)}
          helperText="Date of birth"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.dob}
          forceTouch={!!errors.dob}
          icon={<Calendar className="w-4 h-4" />}
        />
        <MaterialInput
          id="country"
          value={draft.country ?? ""}
          placeholder="UAE"
          onChange={(e) => onChange("country", e.target.value)}
          helperText="Country"
          icon={<Globe2 className="w-4 h-4" />}
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.country}
          forceTouch={!!errors.country}
        />

        <MaterialInput
          id="whatsapp_no"
          value={draft.whatsapp_no || ""}
          placeholder="+971500000000"
          onChange={(e) => onChange("whatsapp_no", e.target.value)}
          helperText="WhatsApp"
          icon={<Phone className="w-4 h-4" />}
          type="tel"
          inputMode="tel"
          pattern="\\+?\\d{6,15}"
          validate={(v) => /^\+?\d{6,15}$/.test(v.trim())}
          errorMessage={errors.whatsapp_no}
          forceTouch={!!errors.whatsapp_no}
        />

        <div className="space-y-1">
          <label className="text-sm font-semibold text-slate-800 flex items-center gap-1">
            Status
          </label>
          <select
            value={draft.status || "active"}
            onChange={(e) =>
              onChange("status", e.target.value as EmployeeStatus)
            }
            className="block w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          >
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
          {errors.status && (
            <p className="text-xs text-rose-600">{errors.status}</p>
          )}
        </div>

        <div className="md:col-span-2">
          <MaterialTextarea
            id="comments"
            value={draft.comments || ""}
            onChange={(e) => onChange("comments", e.target.value)}
            placeholder="Notes, visas, reminders..."
            helperText="Comments"
            validate={(v) => v.trim().length > 0}
            errorMessage={errors.comments}
            // forceTouch intentionally off to avoid red on first render
          />
        </div>

        <MaterialInput
          id="emirates_id_no"
          value={draft.emirates_id_no ?? ""}
          placeholder="784-1990-1234567-1"
          onChange={(e) => onChange("emirates_id_no", e.target.value)}
          helperText="Emirates ID number"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.emirates_id_no}
          forceTouch={!!errors.emirates_id_no}
        />
        <MaterialInput
          id="emirates_id_expiry"
          type="date"
          value={draft.emirates_id_expiry ?? ""}
          onChange={(e) => onChange("emirates_id_expiry", e.target.value)}
          helperText="Emirates ID expiry"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.emirates_id_expiry}
          forceTouch={!!errors.emirates_id_expiry}
        />

        <MaterialInput
          id="visa_exp_date"
          type="date"
          value={draft.visa_exp_date ?? ""}
          onChange={(e) => onChange("visa_exp_date", e.target.value)}
          helperText="Visa expiry"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.visa_exp_date}
          forceTouch={!!errors.visa_exp_date}
        />
        <MaterialInput
          id="passport_no"
          value={draft.passport_no ?? ""}
          placeholder="P1234567"
          onChange={(e) => onChange("passport_no", e.target.value)}
          helperText="Passport number"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.passport_no}
          forceTouch={!!errors.passport_no}
        />
        <MaterialInput
          id="passport_exp_date"
          type="date"
          value={draft.passport_exp_date ?? ""}
          onChange={(e) => onChange("passport_exp_date", e.target.value)}
          helperText="Passport expiry"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.passport_exp_date}
          forceTouch={!!errors.passport_exp_date}
        />

        <MaterialInput
          id="driving_lic_no"
          value={draft.driving_lic_no ?? ""}
          placeholder="DL-12345"
          onChange={(e) => onChange("driving_lic_no", e.target.value)}
          helperText="Driving license number"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.driving_lic_no}
          forceTouch={!!errors.driving_lic_no}
        />
        <MaterialInput
          id="driving_lic_exp_date"
          type="date"
          value={draft.driving_lic_exp_date ?? ""}
          onChange={(e) => onChange("driving_lic_exp_date", e.target.value)}
          helperText="Driving license expiry"
          validate={(v) => v.trim().length > 0}
          errorMessage={errors.driving_lic_exp_date}
          forceTouch={!!errors.driving_lic_exp_date}
        />
      </div>
    </FormModal>
  );
}

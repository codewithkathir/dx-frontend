import { memo, useState, useMemo } from "react";
// import '@shared/src/components/form/form.css'
type FieldStatus = "default" | "success" | "error";

interface MaterialCheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label?: string;
  color?: "blue" | "green" | "purple" | "red";

  /* ✅ NEW (same pattern as inputs) */
  validate?: (checked: boolean) => boolean;
  errorMessage?: string;
  helperText?: string;
}

function MaterialCheckbox({
  label,
  checked,
  onChange,
  color = "blue",
  validate,
  errorMessage,
  helperText,
}: MaterialCheckboxProps) {
  const [touched, setTouched] = useState(false);

  const status: FieldStatus = useMemo(() => {
    if (!touched) return "default";
    if (!validate) return "success"; // optional
    return validate(checked) ? "success" : "error";
  }, [checked, touched, validate]);

  const errorText =
    touched && validate && !validate(checked) ? errorMessage : "";

  return (
    <div className="w-full">
      <label
        className={`
          ios-checkbox ${color}
          inline-flex items-center gap-1 cursor-pointer
        
        `}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => {
            if (!touched) setTouched(true);
            onChange(e.target.checked);
          }}
        />

        <div className="checkbox-wrapper">
          <div className="checkbox-bg" />
          <svg
            fill="none"
            viewBox="0 0 24 24"
            className="checkbox-icon"
          >
            <path
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 12L10 18L20 6"
              className="check-path"
            />
          </svg>
        </div>

        {label && (
          <span className="text-sm select-none">
            {label}
          </span>
        )}
      </label>

      {(helperText || errorText) && (
        <div className="mt-1 flex justify-between text-xs">
          <span className="text-red-600">{errorText}</span>
          <span className="text-gray-400">{helperText}</span>
        </div>
      )}
    </div>
  );
}

export default memo(MaterialCheckbox);

import { memo, useState } from "react";

type InputStatus = "default" | "success" | "error";

interface MaterialRadioGroupProps {
  id: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  status?: InputStatus; // optional external override
  helperText?: string;
  errorText?: string;
  label?: string;
}

const STATUS_STYLES: Record<InputStatus, { border: string; bg: string; text: string }> = {
  default: {
    border: "border-gray-300",
    bg: "bg-gray-50",
    text: "text-gray-700",
  },
  success: {
    border: "border-green-500",
    bg: "bg-green-50",
    text: "text-green-700",
  },
  error: {
    border: "border-red-500",
    bg: "bg-red-50",
    text: "text-red-700",
  },
};

function MaterialRadioGroup({
  id,
  options,
  value,
  onChange,
  status,
  helperText,
  errorText,
  label,
}: MaterialRadioGroupProps) {
  const [touched, setTouched] = useState(false);

  // ✅ Internal status calculation
  const computedStatus: InputStatus =
    status ??
    (!touched
      ? "default"
      : value
      ? "success"
      : "error");

  const styles = STATUS_STYLES[computedStatus];

  const handleChange = (val: string) => {
    if (!touched) setTouched(true);
    onChange(val);
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block mb-1 text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      <div
        className={`
          flex flex-wrap gap-4 p-3 rounded-lg border
          transition-all duration-200
          ${styles.border} ${styles.bg}
        `}
      >
        {options.map((opt) => (
          <label
            key={opt}
            className={`
              flex items-center gap-2 cursor-pointer
              text-sm ${styles.text}
              transition-colors duration-200
              hover:text-black
            `}
          >
            <input
              type="radio"
              name={id}
              value={opt}
              checked={value === opt}
              onChange={() => handleChange(opt)}
              className="h-4 w-4 accent-brand focus:ring-brand"
            />
            {opt}
          </label>
        ))}
      </div>

      {/* Helper + Error */}
      {(helperText || errorText) && (
        <div className="mt-1 flex justify-between text-xs">
          <span className="text-red-600">
            {computedStatus === "error" ? errorText : ""}
          </span>
          <span className="text-gray-400">{helperText}</span>
        </div>
      )}
    </div>
  );
}

export default memo(MaterialRadioGroup);

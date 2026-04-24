import { ReactNode, memo, useState, useMemo } from "react";
import { BaseFieldProps, FieldStatus } from "./form.types";

interface MaterialInputProps extends BaseFieldProps {
  type?: string;
  icon?: ReactNode;
  forceTouch?: boolean;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  pattern?: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  disabled?:boolean
}

const STATUS_STYLES: Record<FieldStatus, string> = {
  default: "border-gray-300 bg-gray-50 focus:border-brand",
  success: "border-green-500 bg-green-50",
  error: "border-red-500 bg-red-50",
};

function MaterialInput({
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  icon,
  helperText,
  validate,
  errorMessage,
  disabled=false,
  forceTouch = false,  
  inputMode,
  pattern,
}: MaterialInputProps) {
  const [touched, setTouched] = useState(false);

  // ✅ OUR METHOD
  const isTouched = touched || forceTouch;

  const status: FieldStatus = useMemo(() => {
    if (!isTouched) return "default";
    if (!validate) return "success"; // optional field
    return validate(value) ? "success" : "error";
  }, [value, isTouched, validate]);

  const errorText =
    isTouched && validate && !validate(value) ? errorMessage : "";

  return (
    <div className="w-full">
      <div className="relative">
        {icon && (
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {icon}
          </span>
        )}

        <input
          id={id}
          type={type}
          value={value}
          onChange={onChange}
          onBlur={() => setTouched(true)}
          placeholder={placeholder}
          inputMode={inputMode}
          pattern={pattern}
          className={`
            w-full pl-10 pr-4 py-2.5 rounded-lg border text-sm
            transition-all duration-200 focus:outline-none
            placeholder:text-gray-400
            ${STATUS_STYLES[status]}
          `}
          disabled={disabled}
        />
      </div>

      {(helperText || errorText) && (
        <div className="mt-1 flex justify-between text-xs">
          <span className="text-red-600">{errorText}</span>
          <span className="text-gray-400 tracking-tight">
            {helperText}
          </span>
        </div>
      )}
    </div>
  );
}

export default memo(MaterialInput);

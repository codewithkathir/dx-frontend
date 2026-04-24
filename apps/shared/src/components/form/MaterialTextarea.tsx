import { memo, useState, useMemo } from "react";
import { BaseFieldProps, FieldStatus } from "./form.types";

interface MaterialTextareaProps extends BaseFieldProps {
  onChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

function MaterialTextarea({
  id,
  value,
  onChange,
  placeholder,
  helperText,
  validate,
  errorMessage,
}: MaterialTextareaProps) {
  const [touched, setTouched] = useState(false);

  // const status: FieldStatus = useMemo(() => {
  //   if (!validate || !touched) return "default";
  //   return validate(value) ? "success" : "error";
  // }, [value, touched, validate]);

  // const errorText =
  //   touched && validate && !validate(value) ? errorMessage : "";  
  
  const status: FieldStatus = useMemo(() => {
  if (!touched) return "default";
  if (!validate) return "success"; // ✅ OPTIONAL FIELD
  return validate(value) ? "success" : "error";
}, [value, touched, validate]);

const errorText =
  touched && validate && !validate(value) ? errorMessage : "";

  return (
    <div className="w-full">
      <textarea
        id={id}
        value={value}
        onChange={onChange}
        onBlur={() => setTouched(true)}
        placeholder={placeholder}
        rows={4}
        className={`
          w-full rounded-lg border text-sm p-3
          transition-all duration-200 focus:outline-none
          ${status === "default" && "border-gray-300 bg-gray-50"}
          ${status === "success" && "border-green-500 bg-green-50"}
          ${status === "error" && "border-red-500 bg-red-50"}
        `}
      />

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

export default memo(MaterialTextarea);

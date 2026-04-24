import { memo } from "react";
import { HiCalendar } from "react-icons/hi";
import { STATUS_STYLES } from "./statusStyles";

interface MaterialDateProps {
  id: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  status?: "default" | "success" | "error";
  helperText?: string;
  errorText?: string;
}

function MaterialDate({
  id,
  value,
  onChange,
  status = "default",
  helperText,
  errorText,
}: MaterialDateProps) {
  const styles = STATUS_STYLES[status];

  return (
    <div className="w-full">
      {/* Input */}
      <div className="relative">
        <HiCalendar
          className={`
            absolute left-3 top-1/2 -translate-y-1/2
            ${styles.icon}
          `}
        />

        <input
          id={id}
          type="date"
          value={value}
          onChange={onChange}
          className={`
            w-full pl-10 pr-4 py-2.5
            rounded-lg border text-sm
            transition-all duration-200
            focus:outline-none
            ${styles.border}
            ${styles.bg}
          `}
        />
      </div>

      {/* Helper + Error */}
      {(helperText || errorText) && (
        <div className="mt-1 flex justify-between text-xs">
          <span className="text-red-600">{errorText}</span>
          <span className="text-gray-400">{helperText}</span>
        </div>
      )}
    </div>
  );
}

export default memo(MaterialDate);

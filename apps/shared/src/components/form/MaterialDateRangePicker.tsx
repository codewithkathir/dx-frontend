import { memo, useEffect, useState } from "react";
import { DayPicker, DateRange } from "react-day-picker";
import { format } from "date-fns";
import { HiCalendar } from "react-icons/hi";
import { STATUS_STYLES } from "./statusStyles";
import "react-day-picker/dist/style.css";

interface Props {
  id: string;
  value?: DateRange;
  onChange: (range?: DateRange) => void;
  status?: "default" | "success" | "error";
  required?: boolean;
  minDate?: Date;
  maxDate?: Date;
  helperText?: string;
  errorText?: string;
}

function MaterialDateRangePicker({
  id,
  value,
  onChange,
  status = "default",
  required,
  minDate,
  maxDate,
  helperText,
  errorText,
}: Props) {
  const [open, setOpen] = useState(false);
  const styles = STATUS_STYLES[status];

  // Auto-close when range completed
  useEffect(() => {
    if (value?.from && value?.to) {
      setOpen(false);
    }
  }, [value]);

  return (
    <div className="w-full relative">
      {/* Input */}
      <button
        id={id}
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`
          relative flex w-full items-center gap-2
          rounded-lg border px-3 py-2.5 text-sm
          transition-all duration-200
          focus:outline-none
          ${styles.border}
          ${styles.bg}
        `}
      >
        <HiCalendar className={styles.icon} />
        <span className="truncate text-gray-700">
          {value?.from
            ? value.to
              ? `${format(value.from, "dd MMM")} – ${format(
                  value.to,
                  "dd MMM yyyy"
                )}`
              : format(value.from, "dd MMM yyyy")
            : "Select date range"}
        </span>
      </button>

      {/* Calendar */}
      {open && (
        <div className="
          absolute z-50 mt-1 rounded-lg border
          bg-white p-2 shadow-md
        ">
          <DayPicker
            mode="range"
            selected={value}
            onSelect={onChange}
            // disabled={{ before: minDate, after: maxDate }}
            showOutsideDays
            className="text-xs"
            classNames={{
              months: "flex",
              month: "space-y-2",
              caption: "text-xs font-medium",
              nav_button: "h-6 w-6",
              head_cell: "text-gray-400 font-normal text-[10px]",
              cell: "h-7 w-7 text-center",
              day: "rounded hover:bg-gray-100",
              day_selected: "bg-black text-white",
              day_range_middle: "bg-gray-100",
              day_today: "border border-gray-300",
            }}
          />
        </div>
      )}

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

export default memo(MaterialDateRangePicker);

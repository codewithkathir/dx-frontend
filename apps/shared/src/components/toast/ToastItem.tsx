import { FiX, FiCheckCircle, FiAlertCircle, FiInfo } from "react-icons/fi";
import { Toast } from "./Toast-types";

const styles = {
  success: "border-green-500 bg-green-50 text-green-700",
  error: "border-red-500 bg-red-50 text-red-700",
  info: "border-blue-500 bg-blue-50 text-blue-700",
  warning: "border-yellow-500 bg-yellow-50 text-yellow-700",
};

const icons = {
  success: <FiCheckCircle />,
  error: <FiAlertCircle />,
  info: <FiInfo />,
  warning: <FiAlertCircle />,
};

export default function ToastItem({
  toast,
  onRemove,
}: {
  toast: Toast;
  onRemove: (id: string) => void;
}) {
  return (
    <div
      className={`flex w-80 items-center justify-between gap-3 rounded-lg border-l-4 p-4 shadow-lg animate-slide-in ${styles[toast.type]}`}
    >
      <div className="flex items-center gap-2">
        {icons[toast.type]}
        <span className="text-sm">{toast.message}</span>
      </div>

      <button onClick={() => onRemove(toast.id)}>
        <FiX className="h-4 w-4 opacity-70 hover:opacity-100" />
      </button>
    </div>
  );
}

type InputStatus = "default" | "success" | "error";

export const STATUS_STYLES: Record<
  InputStatus,
  { border: string; bg: string; icon: string }
> = {
  default: {
    border: "border-gray-300 focus-within:border-brand",
    bg: "bg-gray-50 focus-within:bg-white",
    icon: "text-gray-400",
  },
  success: {
    border: "border-green-500",
    bg: "bg-green-50",
    icon: "text-green-600",
  },
  error: {
    border: "border-red-500",
    bg: "bg-red-50",
    icon: "text-red-600",
  },
};

import React, { useState } from "react";
import { IconType } from "react-icons";

interface ButtonProps {
  label: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  icon?: IconType;
  variant?: "primary" | "secondary" | "danger";
}

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  className = "",
  icon: Icon,
  variant = "primary",
}) => {
  const [isClicked, setIsClicked] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    if (disabled || loading) return;

    setIsClicked(true);
    onClick?.();

    setTimeout(() => setIsClicked(false), 200); // animation duration
  };

  const variantStyles = {
    primary: "bg-blue-600 text-white hover:bg-blue-700",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={type}
      onClick={handleClick}
      disabled={disabled || loading}
      className={`
        relative flex items-center justify-center gap-2 px-6 py-3
        font-semibold rounded-lg shadow-md
        transform transition-all duration-150
        ${variantStyles[variant]}
        ${isClicked ? "scale-95 opacity-80" : "hover:scale-105"}
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${className}
      `}
    >
      {loading && (
        <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      )}
      {!loading && Icon && <Icon className="w-5 h-5" />}
      <span>{label}</span>
    </button>
  );
};

export default Button;

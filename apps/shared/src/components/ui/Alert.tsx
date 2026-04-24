import { Link } from "react-router";
import React from 'react'
interface AlertProps {
  variant: "success" | "error" | "warning" | "info"; // Alert type
  title: string; // Title of the alert
  message: string; // Message of the alert
  showLink?: boolean; // Whether to show the "Learn More" link
  linkHref?: string; // Link URL
  linkText?: string; // Link text
}

const Alert: React.FC<AlertProps> = ({
  variant,
  title,
  message,
  showLink = false,
  linkHref = "#",
  linkText = "Learn more",
}) => {
  // Tailwind classes for each variant
  const variantClasses = {
    success: {
      container: "border-green-500 bg-green-50",
      icon: "text-green-500",
    },
    error: {
      container: "border-red-500 bg-red-50",
      icon: "text-red-500",
    },
    warning: {
      container: "border-yellow-500 bg-yellow-50",
      icon: "text-yellow-500",
    },
    info: {
      container: "border-sky-500 bg-sky-50",
      icon: "text-sky-500",
    },
  };

  // Icon for each variant
  const icons = {
    success: (
      <svg
        className="fill-current"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M3.70186 12C3.70186 7.41711 7.41711 3.70186 12 3.70186C16.5831 3.70186 20.2984 7.41711 20.2984 12C20.2984 16.5831 16.5831 20.2984 12 20.2984C7.41711 20.2984 3.70186 16.5831 3.70186 12ZM15.6197 10.7395C15.9712 10.388 15.9712 9.81819 15.6197 9.46672C15.2683 9.11525 14.6984 9.11525 14.347 9.46672L11.1894 12.6243L9.6533 11.0883C9.30183 10.7368 8.73198 10.7368 8.38051 11.0883C8.02904 11.4397 8.02904 12.0096 8.38051 12.3611L10.553 14.5335C10.7217 14.7023 10.9507 14.7971 11.1894 14.7971C11.428 14.7971 11.657 14.7023 11.8257 14.5335L15.6197 10.7395Z"
        />
      </svg>
    ),
    error: (
      <svg
        className="fill-current"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M20.3499 12.0004C20.3499 16.612 16.6115 20.3504 11.9999 20.3504C7.38832 20.3504 3.6499 16.612 3.6499 12.0004C3.6499 7.38881 7.38833 3.65039 11.9999 3.65039C16.6115 3.65039 20.3499 7.38881 20.3499 12.0004ZM12 15.4753C12.5523 15.4753 13 15.0276 13 14.4753C13 13.923 12.5523 13.4753 12 13.4753C11.4477 13.4753 11 13.923 11 14.4753C11 15.0276 11.4477 15.4753 12 15.4753ZM12 6.62898C12.4142 6.62898 12.75 6.96476 12.75 7.37898V13.0555C12.75 13.4697 12.4142 13.8055 12 13.8055C11.5858 13.8055 11.25 13.4697 11.25 13.0555V7.37898C11.25 6.96476 11.5858 6.62898 12 6.62898Z"
          fill="#F04438"
        />
      </svg>
    ),
    warning: (
      <svg
        className="fill-current"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 1.85C6.39441 1.85 1.85 6.39441 1.85 12C1.85 17.6058 6.39441 22.15 12 22.15C17.6058 22.15 22.15 17.6058 22.15 12C22.15 6.39441 17.6058 1.85 12 1.85ZM11 7.525C11 8.07729 11.4477 8.525 12 8.525C12.5523 8.525 13 8.07729 13 7.525C13 6.97271 12.5523 6.525 12 6.525C11.4477 6.525 11 6.97271 11 7.525ZM12 17.371C11.5858 17.371 11.25 17.0352 11.25 16.621V10.9445C11.25 10.5303 11.5858 10.1945 12 10.1945C12.4142 10.1945 12.75 10.5303 12.75 10.9445V16.621C12.75 17.0352 12.4142 17.371 12 17.371Z"
        />
      </svg>
    ),
    info: (
      <svg
        className="fill-current"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 1.84961C6.39441 1.84961 1.8501 6.39392 1.8501 11.9996C1.8501 17.6053 6.39441 22.1496 12 22.1496C17.6058 22.1496 22.1501 17.6053 22.1501 11.9996C22.1501 6.39392 17.6058 1.84961 12 1.84961ZM11 7.52468C11 8.07697 11.4477 8.52468 12 8.52468C12.5523 8.52468 13 8.07697 13 7.52468C13 6.9724 12.5523 6.52468 12 6.52468ZM12 17.371C11.5858 17.371 11.25 17.0352 11.25 16.621V10.9445C11.25 10.5303 11.5858 10.1945 12 10.1945C12.4142 10.1945 12.75 10.5303 12.75 10.9445V16.621C12.75 17.0352 12.4142 17.371 12 17.371Z"
        />
      </svg>
    ),
  };

  return (
    <div
      className={`rounded-xl absolute z-5 border p-4 ${variantClasses[variant].container}`}
    >
      <div className="flex items-start gap-3">
        <div className={`-mt-0.5 ${variantClasses[variant].icon}`}>
          {icons[variant]}
        </div>

        <div>
          <h4 className="mb-1 text-sm font-semibold text-gray-800">
            {title}
          </h4>

          <p className="text-sm text-gray-500">{message}</p>

          {showLink && (
            <Link
              to={linkHref}
              className="inline-block mt-3 text-sm font-medium text-gray-500 underline"
            >
              {linkText}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Alert;

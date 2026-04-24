import React from "react";

type TooltipPlacement = "top" | "right" | "bottom" | "left";

interface TooltipProps {
  label: string;
  placement?: TooltipPlacement;
  children: React.ReactNode;
}

const positions: Record<TooltipPlacement, string> = {
  top: "bottom-full left-1/2 mb-2 -translate-x-1/2 group-hover:-translate-y-1",
  right: "left-full top-1/2 ml-2 -translate-y-1/2 group-hover:translate-x-1",
  bottom: "top-full left-1/2 mt-2 -translate-x-1/2 group-hover:translate-y-1",
  left: "right-full top-1/2 mr-2 -translate-y-1/2 group-hover:-translate-x-1",
};

const arrowStyles: Record<TooltipPlacement, string> = {
  top: `
    absolute bottom-[-5px] left-1/2 -translate-x-1/2
    border-x-6 border-t-6
    border-x-transparent border-t-gray-900
  `,
  right: `
    absolute left-[-5px] top-1/2 -translate-y-1/2
    border-y-6 border-r-6
    border-y-transparent border-r-gray-900
  `,
  bottom: `
    absolute top-[-5px] left-1/2 -translate-x-1/2
    border-x-6 border-b-6
    border-x-transparent border-b-gray-900
  `,
  left: `
    absolute right-[-5px] top-1/2 -translate-y-1/2
    border-y-6 border-l-6
    border-y-transparent border-l-gray-900
  `,
};

const Tooltip: React.FC<TooltipProps> = ({
  label,
  placement = "right",
  children,
}) => {
  return (
    <div className="relative inline-flex group">
      {children}

      <div
        className={`
          pointer-events-none absolute z-50
          whitespace-nowrap rounded-md
          bg-gray-900 px-3 py-1.5 text-xs text-white
          opacity-0 scale-95
          transition-all duration-200 ease-out
          group-hover:opacity-100 group-hover:scale-100
          ${positions[placement]}
        `}
      >
        {label}

        {/* ARROW */}
        <span className={`h-0 w-0 ${arrowStyles[placement]}`} />
      </div>
    </div>
  );
};

export default Tooltip;

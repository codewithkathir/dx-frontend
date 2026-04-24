import { ReactNode } from "react";
import React from 'react'

// ---------- Table ----------
interface TableProps {
  children: ReactNode;
  className?: string;
}

export const Table: React.FC<TableProps> = ({ children, className = "" }) => (
  <table className={`min-w-full border border-gray-200 ${className}`}>
    {children}
  </table>
);

// ---------- Header ----------
interface TableHeaderProps {
  children: ReactNode;
  className?: string;
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  children,
  className = "",
}) => (
  <thead className={`bg-gray-50 border-b border-gray-200 ${className}`}>
    {children}
  </thead>
);

// ---------- Body ----------
interface TableBodyProps {
  children: ReactNode;
  className?: string;
}

export const TableBody: React.FC<TableBodyProps> = ({
  children,
  className = "",
}) => <tbody className={className}>{children}</tbody>;

// ---------- Row ----------
interface TableRowProps {
  children: ReactNode;
  className?: string;
}

export const TableRow: React.FC<TableRowProps> = ({
  children,
  className = "",
}) => (
  <tr className={`border-b border-gray-100 hover:bg-gray-50 ${className}`}>
    {children}
  </tr>
);

// ---------- Cell ----------
interface TableCellProps {
  children: ReactNode;
  isHeader?: boolean;
  className?: string;
}

export const TableCell: React.FC<TableCellProps> = ({
  children,
  isHeader = false,
  className = "",
}) => {
  const Cell = isHeader ? "th" : "td";

  return (
    <Cell
      className={`px-4 py-3 text-sm text-gray-700 ${
        isHeader ? "font-medium text-gray-900" : ""
      } ${className}`}
    >
      {children}
    </Cell>
  );
};

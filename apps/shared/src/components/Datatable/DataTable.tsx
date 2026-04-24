import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
  Search,
  Filter,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Download,
  RefreshCw,
  X,
  Eye,
  Pencil,
  Trash2,
  Plus,
  User,
  Mail,
  Phone,
  Globe,
  Building,
} from 'lucide-react';
import { Column, PaginationInfo, PaginationParams } from './types';
import { Button, Input, Select, Badge, Skeleton } from './Utils';

export function DataTable<T extends Record<string, any>>({
  columns,
  data,
  pagination,
  loading = false,
  selectable = false,
  searchable = true,
  searchPlaceholder = 'Search records...',
  exportable = false,
  refreshable = false,
  filtersEnabled = true,
  onRefresh,
  rowKey,
  onPaginationChange,
  onRowClick,
  onSelectionChange,
  onView,
  onEdit,
  onDelete,
  onAdd,
  emptyMessage = 'No data available',
  className = '',
  rowClassName,
  title,
  actions,
  defaultSortField,
  defaultSortOrder = 'asc',
}: {
  columns: Column<T>[];
  data: T[];
  pagination: PaginationInfo;
  loading?: boolean;
  selectable?: boolean;
  searchable?: boolean;
  /** Placeholder text for the main search box */
  searchPlaceholder?: string;
  exportable?: boolean;
  refreshable?: boolean;
  /** Toggle Filters UI */
  filtersEnabled?: boolean;
  onRefresh?: () => void;
  rowKey: keyof T | ((row: T) => string);
  onPaginationChange: (params: PaginationParams) => void;
  onRowClick?: (row: T) => void;
  onSelectionChange?: (selectedRows: T[]) => void;
  onView?: (row: T) => void;
  onEdit?: (row: T) => void;
  onDelete?: (row: T) => void;
  onAdd?: () => void;
  emptyMessage?: string;
  className?: string;
  rowClassName?: (row: T, index: number) => string;
  title?: string;
  actions?: (row: T) => React.ReactNode;
  /** Optional initial sort to sync with API defaults */
  defaultSortField?: string;
  defaultSortOrder?: 'asc' | 'desc';
}) {
  const [selectedRows, setSelectedRows] = useState<Set<string>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<Record<string, any>>({});
  const [sortField, setSortField] = useState<string | undefined>(defaultSortField);
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>(defaultSortOrder);
  const [pageSize, setPageSize] = useState(pagination.pageSize);
  const [currentPage, setCurrentPage] = useState(pagination.currentPage);
  const [showFilters, setShowFilters] = useState(false);
  const [debouncedSearch, setDebouncedSearch] = useState(searchQuery);

  const visibleColumns = columns.filter((col) => !col.hideInTable);
  const filterableColumns = columns.filter((col) => col.filterable);

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(searchQuery), 300);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    setCurrentPage(pagination.currentPage);
    setPageSize(pagination.pageSize);
  }, [pagination.currentPage, pagination.pageSize]);

  useEffect(() => {
    onPaginationChange({
      page: currentPage,
      pageSize,
      sortField,
      sortOrder,
      filters,
      searchQuery: debouncedSearch,
    });
  }, [currentPage, pageSize, sortField, sortOrder, filters, debouncedSearch, onPaginationChange]);

  const handleSort = (key: string) => {
    if (sortField === key) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(key);
      setSortOrder('asc');
    }
    setCurrentPage(1);
  };

  const handleFilterChange = (key: string, value: any) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
    setCurrentPage(1);
  };

  const clearFilters = () => {
    setFilters({});
    setSearchQuery('');
    setCurrentPage(1);
  };

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      const newSelected = new Set(data.map((row) => getRowKey(row)));
      setSelectedRows(newSelected);
      onSelectionChange?.(data);
    } else {
      setSelectedRows(new Set());
      onSelectionChange?.([]);
    }
  };

  const handleSelectRow = (row: T, checked: boolean) => {
    const key = getRowKey(row);
    const newSelected = new Set(selectedRows);
    if (checked) newSelected.add(key);
    else newSelected.delete(key);
    setSelectedRows(newSelected);
    onSelectionChange?.(data.filter((r) => newSelected.has(getRowKey(r))));
  };

  const getRowKey = (row: T): string =>
    typeof rowKey === 'function' ? rowKey(row) : String(row[rowKey]);

  const isSelected = (row: T) => selectedRows.has(getRowKey(row));

  const handleExport = () => {
    const headers = visibleColumns.map((col) => col.title).join(',');
    const rows = data
      .map((row) =>
        visibleColumns
          .map((col) => {
            const value = row[col.key];
            return typeof value === 'string' && value.includes(',')
              ? `"${value}"`
              : value;
          })
          .join(',')
      )
      .join('\n');
    const csv = `${headers}\n${rows}`;
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'export.csv';
    a.click();
  };

  const startItem = (pagination.currentPage - 1) * pagination.pageSize + 1;
  const endItem = Math.min(startItem + data.length - 1, pagination.totalItems);

  const stickyStyle = (col: Column<T>, isHeader = false) => {
    if (!col.sticky) return undefined;
    const base: React.CSSProperties = {
      position: 'sticky',
      zIndex: isHeader ? 30 : 10,
      background: isHeader ? '#f8fafc' : '#ffffff',
    };
    if (isHeader) base.top = 0;
    if (col.sticky === 'left') base.left = col.stickyOffset || 0;
    if (col.sticky === 'right') base.right = col.stickyOffset || 0;
    return base;
  };

  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    const totalPages = pagination.totalPages;
    const current = pagination.currentPage;
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else if (current <= 3) pages.push(1, 2, 3, 4, '...', totalPages);
    else if (current >= totalPages - 2)
      pages.push(
        1,
        '...',
        totalPages - 3,
        totalPages - 2,
        totalPages - 1,
        totalPages
      );
    else
      pages.push(
        1,
        '...',
        current - 1,
        current,
        current + 1,
        '...',
        totalPages
      );
    return pages;
  };

  return (
    <div
      className={`w-full bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden ${className}`}
    >
      <div className="px-6 py-4 border-b border-gray-200 bg-gradient-to-r from-gray-50 to-white">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            {title && (
              <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                <User className="w-5 h-5 text-indigo-600" />
                {title}
              </h2>
            )}
            <p className="text-sm text-gray-500 mt-1">
              Showing{' '}
              <span className="font-medium text-gray-900">
                {startItem}-{endItem}
              </span>{' '}
              of{' '}
              <span className="font-medium text-gray-900">
                {pagination.totalItems}
              </span>{' '}
              results
            </p>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {onAdd && (
              <Button onClick={onAdd} icon={Plus} variant="primary">
                Add New
              </Button>
            )}
            {refreshable && (
              <Button
                variant="ghost"
                size="sm"
                icon={RefreshCw}
                onClick={onRefresh}
              >
                Refresh
              </Button>
            )}
            {exportable && (
              <Button
                variant="secondary"
                size="sm"
                icon={Download}
                onClick={handleExport}
              >
                Export
              </Button>
            )}
            {filtersEnabled && filterableColumns.length > 0 && (
              <Button
                variant={showFilters ? 'primary' : 'secondary'}
                size="sm"
                icon={Filter}
                onClick={() => setShowFilters(!showFilters)}
              >
                Filters
              </Button>
            )}
          </div>
        </div>

        <div className="mt-4 space-y-3">
          {searchable && (
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder={searchPlaceholder}
                className="pl-10"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          )}
          {filtersEnabled && showFilters && filterableColumns.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 p-4 bg-gray-50 rounded-lg border border-gray-200">
              {filterableColumns.map((col) => {
                const inputType =
                  col.filterType === 'date'
                    ? 'date'
                    : col.filterType === 'number'
                    ? 'number'
                    : 'text';
                const placeholder = col.filterPlaceholder || `Filter ${col.title}`;

                return (
                  <div key={col.key}>
                    {col.filterType === 'select' ? (
                      <Select
                        value={filters[col.key] || ''}
                        onChange={(val: any) =>
                          handleFilterChange(col.key, val)
                        }
                        options={col.filterOptions || []}
                        placeholder={placeholder}
                        label={col.title}
                      />
                    ) : (
                      <Input
                        type={inputType}
                        value={filters[col.key] || ''}
                        onChange={(val: any) =>
                          handleFilterChange(col.key, val)
                        }
                        placeholder={placeholder}
                        label={col.title}
                      />
                    )}
                  </div>
                );
              })}
              {(Object.keys(filters).length >= 0 || searchQuery) && (
                <div className="flex items-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearFilters}
                    icon={X}
                  >
                    Clear All
                  </Button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="overflow-x-auto max-h-[70vh]">
        <table className="w-full min-w-[1600px] text-left border-collapse table-fixed">
          <thead className="sticky top-0 z-20 bg-gray-50">
            <tr className="border-b border-gray-200">
              {selectable && (
                <th className="px-4 py-3 w-12 sticky left-0 top-0 bg-gray-50 z-30 border-r border-gray-200">
                  <input
                    type="checkbox"
                    checked={
                      data.length > 0 &&
                      data.every((row) => isSelected(row))
                    }
                    onChange={(e) => handleSelectAll(e.target.checked)}
                    className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                  />
                </th>
              )}
              {visibleColumns.map((col) => (
                <th
                  key={col.key}
                  className={`px-4 py-3 text-xs font-semibold text-gray-600 uppercase tracking-wider ${
                    col.width || ''
                  } ${visibleColumns[0]?.key === col.key ? 'sticky left-0 bg-gray-50 z-20' : ''}`}
                  style={{
                    textAlign: col.align || 'left',
                    ...stickyStyle(col, true),
                  }}
                >
                  {col.sortable ? (
                    <button
                      onClick={() => handleSort(col.key)}
                      className="flex items-center gap-1 hover:text-gray-900 transition-colors group"
                    >
                      {col.title}
                      <span className="text-gray-400 group-hover:text-gray-600">
                        {sortField === col.key ? (
                          sortOrder === 'asc' ? (
                            <ArrowUp className="w-3 h-3" />
                          ) : (
                            <ArrowDown className="w-3 h-3" />
                          )
                        ) : (
                          <ArrowUpDown className="w-3 h-3 opacity-0 group-hover:opacity-100" />
                        )}
                      </span>
                    </button>
                  ) : (
                    col.title
                  )}
                </th>
              ))}
              {(onView || onEdit || onDelete || actions) && (
                <th className="px-4 py-3 w-32 text-center sticky right-0 bg-gray-50 z-30">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {loading ? (
              Array.from({ length: pageSize }).map((_, idx) => (
                <tr key={idx} className="hover:bg-gray-50">
                  {selectable && (
                    <td className="px-4 py-3 sticky left-0 bg-white z-20 border-r border-gray-200">
                      <Skeleton className="h-4 w-4" />
                    </td>
                  )}
                  {visibleColumns.map((col, colIdx) => (
                    <td
                      key={colIdx}
                      className={`px-4 py-3 ${col.width || ''}`}
                      style={stickyStyle(col, false)}
                    >
                      <Skeleton className="h-4 w-full" />
                    </td>
                  ))}
                  <td className="px-4 py-3 sticky right-0 bg-white z-20">
                    <Skeleton className="h-4 w-20" />
                  </td>
                </tr>
              ))
            ) : data.length === 0 ? (
              <tr>
                <td
                  colSpan={visibleColumns.length + (selectable ? 1 : 0) + 1}
                  className="px-4 py-12 text-center text-gray-500"
                >
                  <div className="flex flex-col items-center gap-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                      <Search className="w-8 h-8 text-gray-400" />
                    </div>
                    <p className="text-lg font-medium text-gray-900">
                      {emptyMessage}
                    </p>
                    <p className="text-sm">
                      Try adjusting your filters or search query
                    </p>
                  </div>
                </td>
              </tr>
            ) : (
              data.map((row, index) => (
                <tr
                  key={getRowKey(row)}
                  onClick={() => onRowClick?.(row)}
                  className={`transition-colors duration-150 ${
                    onRowClick ? 'cursor-pointer' : ''
                  } ${
                    isSelected(row)
                      ? 'bg-indigo-50 hover:bg-indigo-100'
                      : 'hover:bg-gray-50'
                  } ${rowClassName?.(row, index) || ''}`}
                >
                  {selectable && (
                    <td
                      className="px-4 py-3 sticky left-0 bg-white"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <input
                        type="checkbox"
                        checked={isSelected(row)}
                        onChange={(e) => handleSelectRow(row, e.target.checked)}
                        className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                      />
                    </td>
                  )}
                  {visibleColumns.map((col) => (
                    <td
                      key={col.key}
                      className={`px-4 py-3 text-sm text-gray-700 ${
                        col.className || ''
                      } ${col.width || ''} ${
                        visibleColumns[0]?.key === col.key
                          ? 'sticky left-0 bg-white z-10 border-r border-gray-200'
                          : ''
                      }`}
                      style={{
                        textAlign: col.align || 'left',
                        ...stickyStyle(col),
                      }}
                    >
                      {col.render ? col.render(row, index) : row[col.key]}
                    </td>
                  ))}
                  <td
                    className="px-4 py-3 sticky right-0 bg-white z-20"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-center gap-1">
                      {onView && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1.5 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                          onClick={() => onView(row)}
                          icon={Eye}
                        />
                      )}
                      {onEdit && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1.5 text-amber-600 hover:text-amber-700 hover:bg-amber-50"
                          onClick={() => onEdit(row)}
                          icon={Pencil}
                        />
                      )}
                      {onDelete && (
                        <Button
                          variant="ghost"
                          size="sm"
                          className="p-1.5 text-rose-600 hover:text-rose-700 hover:bg-rose-50"
                          onClick={() => onDelete(row)}
                          icon={Trash2}
                        />
                      )}
                      {actions?.(row)}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="px-6 py-4 border-t border-gray-200 bg-gray-50 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <span>Rows per page:</span>
          <select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setCurrentPage(1);
            }}
            className="rounded border-gray-300 text-sm focus:border-indigo-500 focus:ring-indigo-500"
          >
            {[5, 10, 25, 50].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronsLeft}
            onClick={() => setCurrentPage(1)}
            disabled={currentPage === 1}
          />
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronLeft}
            onClick={() => setCurrentPage((p) => p - 1)}
            disabled={currentPage === 1}
          />
          <div className="flex items-center gap-1">
            {getPageNumbers().map((page, idx) =>
              page === '...' ? (
                <span key={idx} className="px-2 text-gray-400">
                  ...
                </span>
              ) : (
                <button
                  key={idx}
                  onClick={() => setCurrentPage(page as number)}
                  className={`w-8 h-8 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPage === page
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {page}
                </button>
              )
            )}
          </div>
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronRight}
            onClick={() => setCurrentPage((p) => p + 1)}
            disabled={currentPage === pagination.totalPages}
          />
          <Button
            variant="ghost"
            size="sm"
            icon={ChevronsRight}
            onClick={() => setCurrentPage(pagination.totalPages)}
            disabled={currentPage === pagination.totalPages}
          />
        </div>
      </div>
    </div>
  );
}

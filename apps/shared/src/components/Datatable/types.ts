export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  phone: string;
  website: string;
  company: { name: string; catchPhrase: string; bs: string };
  address: {
    street: string;
    suite: string;
    city: string;
    zipcode: string;
    geo: { lat: string; lng: string };
  };
}

export interface Column<T> {
  key: string;
  title: string;
  width?: string;
  sortable?: boolean;
  filterable?: boolean;
  filterType?: 'text' | 'select' | 'date' | 'number';
  filterOptions?: { label: string; value: any }[];
  /**
   * Custom placeholder shown in the filter input/select. Defaults to `Filter ${title}`.
   */
  filterPlaceholder?: string;
  /**
   * Hide the column from the rendered table while still allowing filtering.
   */
  hideInTable?: boolean;
  render?: (row: T, index: number) => React.ReactNode;
  align?: 'left' | 'center' | 'right';
  className?: string;
  sticky?: 'left' | 'right';
  /**
   * Pixel offset for sticky columns (left/right). Defaults to 0.
   */
  stickyOffset?: number;
}

export interface PaginationParams {
  page: number;
  pageSize: number;
  sortField?: string;
  sortOrder?: 'asc' | 'desc';
  filters: Record<string, any>;
  searchQuery: string;
}

export interface PaginationInfo {
  currentPage: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

export type ModalSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ModalVariant = 'default' | 'danger' | 'warning' | 'success' | 'info';

export interface ModalContextType {
  isOpen: boolean;
  onClose: () => void;
  variant: ModalVariant;
  size: ModalSize;
  id: string;
}

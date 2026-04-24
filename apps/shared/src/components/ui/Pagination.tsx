import React from 'react'


interface PaginationProps {
  limit: number;
  offset: number;
  total: number; // total records from API
  onPageChange: (newOffset: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({
  limit,
  offset,
  total,
  onPageChange,
}) => {
  const currentPage = Math.floor(offset / limit) + 1;
  const totalPages = Math.ceil(total / limit);

  const canPrev = offset > 0;
  const canNext = offset + limit < total;

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200">
      <span className="text-sm text-gray-600">
        Page {currentPage} of {totalPages}
      </span>

      <div className="flex gap-2">
        <button
          disabled={!canPrev}
          onClick={() => onPageChange(offset - limit)}
          className="px-3 py-1.5 text-sm border rounded-lg disabled:opacity-50"
        >
          Previous
        </button>

        <button
          disabled={!canNext}
          onClick={() => onPageChange(offset + limit)}
          className="px-3 py-1.5 text-sm border rounded-lg disabled:opacity-50"
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default Pagination;

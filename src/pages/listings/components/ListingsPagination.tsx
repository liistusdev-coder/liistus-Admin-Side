import React from "react";

type ListingsPaginationProps = {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
};

/** 1 … 4 5 6 … 10, always showing the first, last and neighbouring pages. */
const pageItems = (current: number, total: number): (number | "...")[] => {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = new Set([1, total, current - 1, current, current + 1]);
  const sorted = [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
  const items: (number | "...")[] = [];
  sorted.forEach((page, i) => {
    if (i > 0 && page - sorted[i - 1] > 1) items.push("...");
    items.push(page);
  });
  return items;
};

export const ListingsPagination: React.FC<ListingsPaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
}) => {
  if (totalPages <= 1) return null;

  const canPrev = currentPage > 1;
  const canNext = currentPage < totalPages;

  return (
    <div className="mt-8 flex items-center justify-between">
      <button
        type="button"
        disabled={!canPrev}
        onClick={() => onPageChange(currentPage - 1)}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054] hover:bg-[#F9FAFB] disabled:cursor-not-allowed disabled:text-[#98A2B3]"
      >
        <span>←</span>
        Previous
      </button>

      <div className="hidden items-center gap-2 sm:flex">
        {pageItems(currentPage, totalPages).map((item, index) =>
          item === "..." ? (
            <span key={`ellipsis-${index}`} className="px-2 text-sm text-[#667085]">
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
              aria-current={currentPage === item ? "page" : undefined}
              className={[
                "flex h-10 w-10 items-center justify-center rounded-full text-sm font-medium transition-colors",
                currentPage === item
                  ? "bg-[#EEF4FF] text-[#3538CD]"
                  : "text-[#667085] hover:bg-[#F9FAFB]",
              ].join(" ")}
            >
              {item}
            </button>
          )
        )}
      </div>

      <button
        type="button"
        disabled={!canNext}
        onClick={() => onPageChange(currentPage + 1)}
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054] hover:bg-[#F9FAFB] disabled:cursor-not-allowed disabled:text-[#98A2B3]"
      >
        Next
        <span>→</span>
      </button>
    </div>
  );
};

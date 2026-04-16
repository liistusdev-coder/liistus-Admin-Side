import React from "react";

type ListingsPaginationProps = {
  currentPage: number;
  onPageChange: (page: number) => void;
};

const PAGES = [1, 2, 3, "...", 8, 9, 10] as const;

export const ListingsPagination: React.FC<ListingsPaginationProps> = ({
  currentPage,
  onPageChange,
}) => {
  return (
    <div className="mt-8 flex items-center justify-between">
      <button
        type="button"
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#667085] hover:bg-[#F9FAFB]"
      >
        <span>←</span>
        Previous
      </button>

      <div className="hidden items-center gap-2 sm:flex">
        {PAGES.map((item, index) =>
          item === "..." ? (
            <span key={`ellipsis-${index}`} className="px-2 text-sm text-[#667085]">
              ...
            </span>
          ) : (
            <button
              key={item}
              type="button"
              onClick={() => onPageChange(item)}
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
        className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054] hover:bg-[#F9FAFB]"
      >
        Next
        <span>→</span>
      </button>
    </div>
  );
};
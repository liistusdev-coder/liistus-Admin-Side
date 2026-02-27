import React, { useMemo } from "react";

type Props = {
  page: number;
  totalPages: number;
  onPrev: () => void;
  onNext: () => void;
  onGoto: (p: number) => void;
};

export const ActivityPagination = ({
  page,
  totalPages,
  onPrev,
  onNext,
  onGoto,
}: Props) => {
  const pagesToShow = useMemo(() => {
    if (totalPages <= 7) return Array.from({ length: totalPages }, (_, i) => i + 1);

    const set = new Set<number>([1, 2, 3, totalPages - 2, totalPages - 1, totalPages]);
    set.add(page);
    set.add(page - 1);
    set.add(page + 1);

    return Array.from(set)
      .filter((n) => n >= 1 && n <= totalPages)
      .sort((a, b) => a - b);
  }, [page, totalPages]);

  return (
    <div className="px-6 py-4 flex items-center justify-between">
      <button
        type="button"
        onClick={onPrev}
        disabled={page === 1}
        className="
          inline-flex items-center gap-2
          h-11 px-4 rounded-xl
          border border-gray-200 bg-white
          text-sm text-gray-700
          disabled:opacity-50 disabled:cursor-not-allowed
          hover:bg-gray-50 transition-colors
        "
      >
        <span className="text-gray-500">←</span>
        Previous
      </button>

      <div className="hidden md:flex items-center gap-2">
        {pagesToShow.map((p, idx) => {
          const prev = pagesToShow[idx - 1];
          const showEllipsis = prev !== undefined && p - prev > 1;

          return (
            <React.Fragment key={p}>
              {showEllipsis && <span className="px-2 text-gray-400">…</span>}

              <button
                type="button"
                onClick={() => onGoto(p)}
                className={[
                  "h-10 min-w-10 px-3 rounded-full text-sm font-semibold transition-colors",
                  p === page ? "bg-sky-50 text-sky-700" : "text-gray-600 hover:bg-gray-50",
                ].join(" ")}
              >
                {p}
              </button>
            </React.Fragment>
          );
        })}
      </div>

      <button
        type="button"
        onClick={onNext}
        disabled={page === totalPages}
        className="
          inline-flex items-center gap-2
          h-11 px-4 rounded-xl
          border border-gray-200 bg-white
          text-sm text-gray-700
          disabled:opacity-50 disabled:cursor-not-allowed
          hover:bg-gray-50 transition-colors
        "
      >
        Next
        <span className="text-gray-500">→</span>
      </button>
    </div>
  );
};
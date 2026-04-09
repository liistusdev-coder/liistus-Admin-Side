import React, { useMemo, useState } from "react";
import { ACTIVITY_ROWS } from "./activity.data";
import { ActivityToolbar } from "./ActivityToolbar";
import { ActivityTable } from "./ActivityTable";
import { ActivityPagination } from "./ActivityPagination";
import emptyActivityIcon from "../../../../components/icons/activity log empty.svg";
import { useDemoUiStore } from "../../../../stores/demo-ui-store";

export const ActivityLog: React.FC = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const pageSize = 7;

  const sourceRows = ACTIVITY_ROWS;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return sourceRows;

    return sourceRows.filter((r) => {
      const hay =
        `${r.title} ${r.subtitle} ${r.type} ${r.dateLabel} ${r.timeLabel}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, sourceRows]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const realDataIsEmpty = filtered.length === 0;
  const isEmpty = emptyStateMode ?? realDataIsEmpty;

  return (
    <section className="w-full">
      <div className="rounded-2xl bg-white border border-gray-200/70 overflow-hidden">
        {/* Toolbar (fixed height) */}
        <div className="shrink-0">
          <ActivityToolbar
            query={query}
            onChangeQuery={(v) => {
              setQuery(v);
              setPage(1);
            }}
          />
        </div>

        {/* Middle fills the remaining space */}
        <div>
          {isEmpty ? (
            <div>
              {/* Header row */}
              <div className="grid grid-cols-12 px-6 py-3 bg-gray-50 border-t border-b border-gray-200/70 text-xs font-semibold text-gray-600">
                <div className="col-span-12 md:col-span-5">Activity</div>
                <div className="col-span-6 md:col-span-3 mt-2 md:mt-0">Activity type</div>
                <div className="col-span-6 md:col-span-3 mt-2 md:mt-0">Date &amp; Time</div>
                <div className="col-span-12 md:col-span-1 mt-2 md:mt-0 md:text-right">
                  Action
                </div>
              </div>

              {/* Empty state */}
              <div className="flex min-h-[340px] flex-col items-center justify-center px-6 py-12">
                <img
                  src={emptyActivityIcon}
                  alt="No activity yet"
                  className="h-28 w-28 object-contain"
                />
                <p className="mt-5 text-[16px] font-medium text-[#344054]">
                  No activity has been made yet
                </p>
              </div>
            </div>
          ) : (
            <ActivityTable rows={paged} />
          )}
        </div>

        {/* Pagination pinned to bottom */}
        {!isEmpty && (
          <div className="shrink-0">
            <ActivityPagination
              page={page}
              totalPages={totalPages}
              onPrev={() => setPage((p) => Math.max(1, p - 1))}
              onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
              onGoto={(p) => setPage(p)}
            />
          </div>
        )}
      </div>
    </section>
  );
};
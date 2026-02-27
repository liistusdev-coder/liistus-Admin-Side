import React, { useMemo, useState } from "react";
import { ACTIVITY_ROWS } from "./activity.data";
import { ActivityToolbar } from "./ActivityToolbar";
import { ActivityTable } from "./ActivityTable";
import { ActivityPagination } from "./ActivityPagination";

export const ActivityLog: React.FC = () => {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const pageSize = 7;

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ACTIVITY_ROWS;

    return ACTIVITY_ROWS.filter((r) => {
      const hay =
        `${r.title} ${r.subtitle} ${r.type} ${r.dateLabel} ${r.timeLabel}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));

  const paged = useMemo(() => {
    const start = (page - 1) * pageSize;
    return filtered.slice(start, start + pageSize);
  }, [filtered, page, pageSize]);

  React.useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  return (
    <section className="w-full">
      <div
        className="rounded-2xl bg-white border border-gray-200/70 overflow-hidden"
      >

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
          <ActivityTable rows={paged} />
        </div>

        {/* Pagination pinned to bottom */}
        <div className="shrink-0">
          <ActivityPagination
            page={page}
            totalPages={totalPages}
            onPrev={() => setPage((p) => Math.max(1, p - 1))}
            onNext={() => setPage((p) => Math.min(totalPages, p + 1))}
            onGoto={(p) => setPage(p)}
          />
        </div>
      </div>
    </section>
  );
};
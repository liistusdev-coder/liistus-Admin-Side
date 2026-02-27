import type { ActivityRow } from "./activity.data";
import { ActivityBadge } from "./ActivityBadge";

type Props = {
  rows: ActivityRow[];
};

export const ActivityTable = ({ rows }: Props) => {
  return (
    <div>
      
      {/* Header row */}
      <div className="grid grid-cols-12 px-6 py-3 bg-gray-50 border-t border-b border-gray-200/70 text-xs font-semibold text-gray-600">
        <div className="col-span-12 md:col-span-5">Activity</div>
        <div className="col-span-6 md:col-span-3 mt-2 md:mt-0">Activity type</div>
        <div className="col-span-6 md:col-span-3 mt-2 md:mt-0">Date &amp; Time</div>
        <div className="col-span-12 md:col-span-1 mt-2 md:mt-0 md:text-right">Action</div>
      </div>

      {/* Body */}
      <div>
        {rows.map((r) => (
          <div
            key={r.id}
            className="grid grid-cols-12 px-6 py-5 border-b border-gray-100"
          >
            <div className="col-span-12 md:col-span-5">
              <div className="text-sm font-semibold text-gray-900">{r.title}</div>
              <div className="mt-1 text-xs text-gray-500">{r.subtitle}</div>
            </div>

            <div className="col-span-6 md:col-span-3 mt-4 md:mt-0 flex items-start">
              <ActivityBadge type={r.type} />
            </div>

            <div className="col-span-6 md:col-span-3 mt-4 md:mt-0">
              <div className="text-sm font-semibold text-gray-900">{r.dateLabel}</div>
              <div className="mt-1 text-xs text-gray-500">{r.timeLabel}</div>
            </div>

            <div className="col-span-12 md:col-span-1 mt-4 md:mt-0 md:text-right">
              <button
                type="button"
                className="text-sm font-semibold text-primary-400 hover:text-primary-500 transition-colors"
              >
                View
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
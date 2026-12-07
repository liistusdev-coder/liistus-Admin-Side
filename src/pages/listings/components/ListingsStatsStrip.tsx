import React from "react";
import totalListingsIcon from "../../../components/icons/building-07.svg";
import pendingApprovalIcon from "../../../components/icons/pending approval.svg";
import approvedIcon from "../../../components/icons/check-verified-03.svg";
import rentedIcon from "../../../components/icons/rented.svg";
import suspendedIcon from "../../../components/icons/suspended.svg";
import { TrendIndicator } from "../../../components/common/TrendIndicator";
import { useAdminListings } from "../../../Queries/listingQueries";

type ListingStatItem = {
  key: string;
  label: string;
  value: string;
  /** Trend vs. last period; hidden when unknown. */
  change?: string;
  icon: string;
};

type ListingsStatsStripProps = {
  stats?: ListingStatItem[];
};

export const ListingsStatsStrip: React.FC<ListingsStatsStripProps> = ({
  stats,
}) => {
  // statusCounts cover every listing regardless of page or filter.
  const { data } = useAdminListings({ page: 1, limit: 1 });
  const counts = data?.statusCounts;
  const show = (n: number | undefined) => (counts ? String(n ?? 0) : "–");

  const items: ListingStatItem[] = stats ?? [
    {
      key: "total",
      label: "TOTAL LISTINGS",
      value: show(
        counts &&
          counts.PENDING_REVIEW + counts.ACTIVE + counts.RENTED + counts.ARCHIVED
      ),
      icon: totalListingsIcon,
    },
    { key: "pending", label: "PENDING APPROVAL", value: show(counts?.PENDING_REVIEW), icon: pendingApprovalIcon },
    { key: "approved", label: "APPROVED", value: show(counts?.ACTIVE), icon: approvedIcon },
    { key: "rented", label: "RENTED", value: show(counts?.RENTED), icon: rentedIcon },
    { key: "suspended", label: "SUSPENDED", value: show(counts?.ARCHIVED), icon: suspendedIcon },
  ];

  return (
    <section className="w-full">
      <div className="w-full overflow-hidden rounded-3xl border border-[#EAECF0] bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5">
          {items.map((item, index) => (
            <div
              key={item.key}
              className="relative flex min-h-[142px] flex-col justify-center px-6 py-6"
            >
              {index !== 0 && (
                <div className="absolute left-0 top-1/2 hidden h-[88px] -translate-y-1/2 border-l border-[#E4E7EC] xl:block" />
              )}

              {/* Label row */}
              <div className="flex items-center gap-2 text-[#667085]">
                <img
                  src={item.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 object-contain opacity-80"
                />
                <span className="text-[11px] font-medium uppercase tracking-[0.04em]">
                  {item.label}
                </span>
              </div>

              {/* Value */}
              <div className="mt-5 text-[28px] font-semibold leading-none tracking-[-0.02em] text-[#101828]">
                {item.value}
              </div>

              {/* Trend row */}
              {item.change && (
                <div className="mt-4 flex items-center gap-2">
                  <TrendIndicator
                    value={item.change}
                    size={14}
                    className="text-[12px]"
                  />
                  <span className="text-[12px] text-[#667085]">Gain in 12 months</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
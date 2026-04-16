import React from "react";
import totalListingsIcon from "../../../components/icons/building-07.svg";
import pendingApprovalIcon from "../../../components/icons/pending approval.svg";
import approvedIcon from "../../../components/icons/check-verified-03.svg";
import rentedIcon from "../../../components/icons/rented.svg";
import suspendedIcon from "../../../components/icons/suspended.svg";
import { useDemoUiStore } from "../../../stores/demo-ui-store";
import { TrendIndicator } from "../../../components/common/TrendIndicator";

type ListingStatItem = {
  key: string;
  label: string;
  value: string;
  change: string;
  icon: string;
};

type ListingsStatsStripProps = {
  stats?: ListingStatItem[];
};

const FILLED_STATS: ListingStatItem[] = [
  {
    key: "total",
    label: "TOTAL LISTINGS",
    value: "107",
    change: "80%",
    icon: totalListingsIcon,
  },
  {
    key: "pending",
    label: "PENDING APPROVAL",
    value: "24",
    change: "80%",
    icon: pendingApprovalIcon,
  },
  {
    key: "approved",
    label: "APPROVED",
    value: "56",
    change: "80%",
    icon: approvedIcon,
  },
  {
    key: "rented",
    label: "RENTED",
    value: "24",
    change: "80%",
    icon: rentedIcon,
  },
  {
    key: "suspended",
    label: "Suspended",
    value: "8",
    change: "80%",
    icon: suspendedIcon,
  },
];

const EMPTY_STATS: ListingStatItem[] = [
  {
    key: "total",
    label: "TOTAL LISTINGS",
    value: "0",
    change: "0%",
    icon: totalListingsIcon,
  },
  {
    key: "pending",
    label: "PENDING APPROVAL",
    value: "0",
    change: "0%",
    icon: pendingApprovalIcon,
  },
  {
    key: "approved",
    label: "APPROVED",
    value: "0",
    change: "0%",
    icon: approvedIcon,
  },
  {
    key: "rented",
    label: "RENTED",
    value: "0",
    change: "0%",
    icon: rentedIcon,
  },
  {
    key: "suspended",
    label: "Suspended",
    value: "0",
    change: "0%",
    icon: suspendedIcon,
  },
];

export const ListingsStatsStrip: React.FC<ListingsStatsStripProps> = ({
  stats,
}) => {
  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const sourceItems = stats ?? FILLED_STATS;
  const realDataIsEmpty = sourceItems.every((item) => item.value === "0");
  const isEmpty = emptyStateMode ?? realDataIsEmpty;

  const items = isEmpty ? EMPTY_STATS : sourceItems;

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
              <div className="mt-4 flex items-center gap-2">
                <TrendIndicator
                  value={item.change}
                  isNegative={isEmpty}
                  size={14}
                  className="text-[12px]"
                />
                <span className="text-[12px] text-[#667085]">Gain in 12 months</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
import React from "react";
import listedIcon from "../../../components/icons/check-verified-03.svg";
import usersIcon from "../../../components/icons/users-03.svg";
import subscribersIcon from "../../../components/icons/diamond.svg";
import { useDemoUiStore } from "../../../stores/demo-ui-store";
import { TrendIndicator } from "../../../components/common/TrendIndicator";

type StatItem = {
  key: string;
  label: string;
  value: string;
  change: string;
  icon: string;
};

type StatsStripProps = {
  stats?: StatItem[];
};

const DEFAULT_STATS: StatItem[] = [
  {
    key: "listed",
    label: "LISTED PROPERTIES",
    value: "1,438",
    change: "80%",
    icon: listedIcon,
  },
  {
    key: "users",
    label: "USERS",
    value: "2,878,600",
    change: "26%",
    icon: usersIcon,
  },
  {
    key: "subscribers",
    label: "SUBSCRIBERS",
    value: "2,649",
    change: "72.3%",
    icon: subscribersIcon,
  },
];

const EMPTY_STATS: StatItem[] = [
  {
    key: "listed",
    label: "LISTED PROPERTIES",
    value: "0",
    change: "0%",
    icon: listedIcon,
  },
  {
    key: "users",
    label: "USERS",
    value: "0",
    change: "0%",
    icon: usersIcon,
  },
  {
    key: "subscribers",
    label: "SUBSCRIBERS",
    value: "0",
    change: "0%",
    icon: subscribersIcon,
  },
];

export const StatsStrip: React.FC<StatsStripProps> = ({ stats }) => {
  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const sourceItems = stats ?? DEFAULT_STATS;
  const realDataIsEmpty = sourceItems.every((item) => item.value === "0");
  const isEmpty = emptyStateMode ?? realDataIsEmpty;

  const items = isEmpty ? EMPTY_STATS : sourceItems;

  return (
    <section className="w-full">
      <div className="w-full rounded-2xl bg-white border border-gray-200/70 overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3">
          {items.map((s, idx) => (
            <div
              key={s.key}
              className="
                relative
                px-8
                h-40.5
                flex flex-col
                justify-center
              "
            >
              {idx !== 0 && (
                <div
                  className="
                    hidden md:block
                    absolute left-0 top-1/2 -translate-y-1/2
                    h-24.5
                    w-0.5
                    bg-[#E4E7EC]
                  "
                />
              )}

              {/* Label row */}
              <div className="flex items-center gap-2 text-gray-600">
                <img
                  src={s.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-5 w-5 opacity-70"
                />
                <span className="text-xs font-semibold tracking-[0.14em] uppercase">
                  {s.label}
                </span>
              </div>

              {/* Value */}
              <div className="mt-5 text-gray-900 text-[28px] leading-none font-semibold tracking-[-0.02em]">
                {s.value}
              </div>

              {/* Gain row */}
              <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">         
                <TrendIndicator
                  value={s.change}
                  isNegative={isEmpty}
                  size={16}                  
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
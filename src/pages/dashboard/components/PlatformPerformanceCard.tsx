import React, { useMemo, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import emptyPerformanceIcon from "../../../components/icons/pp empty.svg";
import { useDemoUiStore } from "../../../stores/demo-ui-store";

type RangeKey = "12m" | "30d" | "7d" | "24h" | "custom";

const RANGES: { key: RangeKey; label: string }[] = [
  { key: "12m", label: "12 months" },
  { key: "30d", label: "30 days" },
  { key: "7d", label: "7 days" },
  { key: "24h", label: "24 hours" },
  { key: "custom", label: "Custom" },
];

// Dummy data
const data12m = [
  { name: "Jan", views: 8_000_000, tx: 28_000_000 },
  { name: "Feb", views: 3_000_000, tx: 12_000_000 },
  { name: "Mar", views: 22_000_000, tx: 6_000_000 },
  { name: "Apr", views: 9_000_000, tx: 11_000_000 },
  { name: "May", views: 14_000_000, tx: 10_000_000 },
  { name: "Jun", views: 7_000_000, tx: 5_000_000 },
  { name: "Jul", views: 10_000_000, tx: 20_000_000 },
  { name: "Aug", views: 55_000_000, tx: 30_000_000 },
  { name: "Sep", views: 18_000_000, tx: 9_000_000 },
  { name: "Oct", views: 6_000_000, tx: 15_000_000 },
  { name: "Nov", views: 12_000_000, tx: 7_000_000 },
  { name: "Dec", views: 9_000_000, tx: 21_000_000 },
];

function formatCompact(n: number) {
  if (n >= 1_000_000) return `${Math.round((n / 1_000_000) * 10) / 10}M`;
  if (n >= 1_000) return `${Math.round((n / 1_000) * 10) / 10}K`;
  return `${n}`;
}

function formatTick(n: number) {
  if (n === 0) return "0";
  if (n >= 1_000_000) return `${Math.round((n / 1_000_000) * 10) / 10}M`;
  if (n >= 1_000) return `${Math.round((n / 1_000) * 10) / 10}K`;
  return `${n}`;
}

const CustomTooltip = ({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: any[];
  label?: string;
}) => {
  if (!active || !payload?.length) return null;

  const views = payload.find((p) => p.dataKey === "views")?.value ?? 0;
  const tx = payload.find((p) => p.dataKey === "tx")?.value ?? 0;

  return (
    <div className="rounded-xl border border-gray-200 bg-white px-3 py-2 shadow-lg">
      <div className="text-xs font-semibold text-gray-700">{label}</div>

      <div className="mt-1 space-y-1 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#2DB3E6]" />
          <span>Views:</span>
          <span className="font-semibold text-gray-900">
            {formatCompact(views)}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#3A2BCB]" />
          <span>Transaction:</span>
          <span className="font-semibold text-gray-900">
            {formatCompact(tx)}
          </span>
        </div>
      </div>
    </div>
  );
};

export const PlatformPerformanceCard: React.FC = () => {
  const [range, setRange] = useState<RangeKey>("12m");
  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const data = useMemo(() => {
    // Later this is where your backend data for the selected range will come from.
    return data12m;
  }, [range]);

  const realDataIsEmpty = data.length === 0;
  const isEmpty = emptyStateMode ?? realDataIsEmpty;

  const totalViews = useMemo(
    () => data.reduce((acc, d) => acc + d.views, 0),
    [data]
  );

  return (
    <section className="w-full">
      <div
        className="
          w-full
          min-h-120
          rounded-2xl
          bg-white
          border border-gray-200/70
          overflow-hidden
        "
      >
        {/* Header */}
        <div className="px-6 pt-6 flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="text-sm font-semibold text-gray-900">
              Platform Performance
            </div>

            {/* Tabs */}
            <div className="mt-3 inline-flex flex-wrap items-center rounded-lg border border-gray-200 bg-gray-50 p-1 gap-1">
              {RANGES.map((r) => {
                const active = r.key === range;
                return (
                  <button
                    key={r.key}
                    type="button"
                    onClick={() => setRange(r.key)}
                    className={[
                      "px-3 py-1.5 text-xs rounded-md transition-colors",
                      active
                        ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                        : "text-gray-600 hover:text-gray-900",
                    ].join(" ")}
                  >
                    {r.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right metric */}
          <div className="text-left lg:text-right">
            <div className="flex items-start lg:justify-end gap-3">
              <div className="text-[40px] sm:text-[44px] leading-none font-semibold text-gray-900">
                {isEmpty ? "0" : `${formatCompact(totalViews)}+`}
              </div>

              <div className="pt-2">
                <div className="flex items-center gap-1 text-xs text-emerald-600 font-semibold lg:justify-end">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                    <polyline points="17 6 23 6 23 12" />
                  </svg>
                  0%
                </div>

                <div className="text-xs text-gray-500">Views in 12 months</div>
              </div>
            </div>

            {!isEmpty && (
              <div className="mt-4 flex items-center gap-4 text-xs text-gray-600 lg:justify-end">
                <div className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#2DB3E6]" />
                  Views
                </div>
                <div className="inline-flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#3A2BCB]" />
                  Transaction
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Chart */}
        <div className="px-4 sm:px-6 mt-6 min-w-0 w-full">
          {isEmpty ? (
            <div className="flex h-[320px] flex-col items-center justify-center">
              <img
                src={emptyPerformanceIcon}
                alt="No performance yet"
                className="h-28 w-28 object-contain"
              />
              <p className="mt-4 text-[16px] font-medium text-[#344054]">
                No performance yet
              </p>
            </div>
          ) : (
            <>
              {/* Pattern defs — outside the sized div so they don't affect layout */}
              <svg width="0" height="0" style={{ position: "absolute" }}>
                <defs>
                  <pattern
                    id="stripeViews"
                    patternUnits="userSpaceOnUse"
                    width="6"
                    height="6"
                    patternTransform="rotate(45)"
                  >
                    <rect width="6" height="6" fill="#2DB3E6" />
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="6"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="2"
                    />
                  </pattern>

                  <pattern
                    id="stripeTx"
                    patternUnits="userSpaceOnUse"
                    width="6"
                    height="6"
                    patternTransform="rotate(45)"
                  >
                    <rect width="6" height="6" fill="#3A2BCB" />
                    <line
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="6"
                      stroke="rgba(255,255,255,0.28)"
                      strokeWidth="2"
                    />
                  </pattern>
                </defs>
              </svg>

              {/* Sized container — only the chart lives here */}
              <div className="w-full min-w-0">
                <ResponsiveContainer width="100%" height={320} minWidth={0}>
                  <BarChart data={data} barCategoryGap={20} barGap={0}>
                    <CartesianGrid
                      vertical={false}
                      strokeDasharray="4 6"
                      stroke="#EAECEF"
                    />

                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#667085" }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fontSize: 12, fill: "#667085" }}
                      tickFormatter={formatTick}
                      domain={[0, "dataMax"]}
                      tickCount={6}
                    />

                    <Tooltip
                      content={<CustomTooltip />}
                      cursor={{ fill: "rgba(16,24,40,0.04)" }}
                    />

                    <Bar
                      dataKey="views"
                      fill="url(#stripeViews)"
                      radius={[4, 4, 0, 0]}
                    />
                    <Bar
                      dataKey="tx"
                      fill="url(#stripeTx)"
                      radius={[4, 4, 0, 0]}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {!isEmpty && (
          <div className="px-4 sm:px-6 pb-6 pt-3 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm text-gray-700">
            <div className="flex items-center gap-2">
              <span>Today's traffic performance</span>
              <span className="px-2 py-1 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-600">
                12k+
              </span>
            </div>

            <div className="flex items-center gap-2 md:justify-end">
              <span>Today's revenue performance</span>
              <span className="px-2 py-1 rounded-lg bg-gray-50 border border-gray-200 text-xs text-gray-600">
                ₦102K+
              </span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
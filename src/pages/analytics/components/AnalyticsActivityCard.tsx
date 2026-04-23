import visitsIcon from "../../../components/icons/user-icon.svg";
import eyeIcon from "../../../components/icons/eye-icon.svg";
import clickIcon from "../../../components/icons/total-clicks.svg";
import timeIcon from "../../../components/icons/clock.svg";

const RANGE_TABS = ["12 months", "30 days", "7 days", "24 hours", "Custom"];

const CHART_DATA = [
  { month: "Jan", a: 34, b: 78, c: 56, d: 45 },
  { month: "Feb", a: 22, b: 14, c: 10, d: 18 },
  { month: "Mar", a: 10, b: 36, c: 18, d: 25 },
  { month: "Apr", a: 8, b: 16, c: 14, d: 12 },
  { month: "May", a: 14, b: 40, c: 48, d: 30 },
  { month: "Jun", a: 12, b: 28, c: 35, d: 20 },
  { month: "Jul", a: 10, b: 90, c: 62, d: 50 },
  { month: "Aug", a: 22, b: 70, c: 58, d: 40 },
  { month: "Sep", a: 14, b: 36, c: 24, d: 28 },
  { month: "Oct", a: 10, b: 74, c: 18, d: 35 },
  { month: "Nov", a: 20, b: 34, c: 36, d: 22 },
  { month: "Dec", a: 38, b: 8, c: 20, d: 15 },
];

const STATS = [
  { label: "Visits", value: "24", icon: visitsIcon },
  { label: "Page Views", value: "9", icon: eyeIcon },
  { label: "Total Clicks", value: "1024", icon: clickIcon },
  { label: "Avg time", value: "1hr", icon: timeIcon },
];

const Y_AXIS_LABELS = ["100M", "10M", "1M", "0.1M", "0.01M", "0"];

export const AnalyticsActivityCard = () => {
  const maxValue = Math.max(
    ...CHART_DATA.flatMap((item) => [item.a, item.b, item.c, item.d])
  );

  return (
    <section className="rounded-[24px] border border-[#EAECF0] bg-white p-4 sm:p-6">
      <div className="flex flex-col gap-4 border-b border-[#EAECF0] pb-4 -mx-4 px-4 sm:-mx-6 sm:px-6 lg:flex-row lg:items-start lg:justify-between">
        <h2 className="text-[18px] font-medium text-[#101828]">Activity</h2>

        <div className="inline-flex w-fit items-center overflow-hidden rounded-xl border border-[#D0D5DD] bg-white">
          {RANGE_TABS.map((tab, index) => (
            <button
              key={tab}
              type="button"
              className={`h-8 px-3 text-xs font-medium text-[#475467] ${
                index !== RANGE_TABS.length - 1
                  ? "border-r border-[#D0D5DD]"
                  : ""
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid grid-cols-2 sm:grid-cols-4">
        {STATS.map((stat, index) => (
          <div
            key={stat.label}
            className={`flex min-w-0 flex-col py-2 pl-6 sm:pl-10 ${
              index !== STATS.length - 1
                ? "border-b border-[#EAECF0] sm:border-b-0"
                : ""
            } ${index > 0 ? "sm:pl-8" : ""} ${
              index % 2 !== 0 ? "pl-6 sm:pl-8" : ""
            } ${index >= 2 ? "pt-6 sm:pt-2" : ""}`}
          >
            <div className="inline-flex items-center gap-1.5 text-xs text-[#667085]">
              <span>{stat.label}</span>
              <img
                src={stat.icon}
                alt=""
                aria-hidden="true"
                className="h-3.5 w-3.5 object-contain"
              />
            </div>

            <p className="mt-2 text-[18px] font-medium leading-none text-[#101828]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-10 w-full">
        <div className="grid grid-cols-[40px_minmax(0,1fr)] gap-2 sm:grid-cols-[52px_minmax(0,1fr)] sm:gap-3">
          <div className="flex h-[300px] flex-col justify-between pb-8 text-[10px] text-[#667085] sm:text-[11px]">
            {Y_AXIS_LABELS.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </div>

          <div className="min-w-0">
            <div className="relative h-[300px] border-b border-[#EAECF0]">
              <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
                {Array.from({ length: 5 }).map((_, index) => (
                  <div
                    key={index}
                    className="border-t border-dashed border-[#EAECF0]"
                  />
                ))}
              </div>

              {/* <div className="relative z-10 flex h-full w-full items-end gap-6 sm:gap-8"> */}
              <div className="relative z-10 flex h-full w-full items-end gap-2 sm:gap-3 pl-4 sm:pl-6">

                {CHART_DATA.map((item) => (
                  <div
                    key={item.month}
                    className="flex h-full flex-1 items-end justify-center"
                  >
                    <div className="flex w-full items-end justify-center gap-0">
                      <div
                        className="min-w-0 flex-1 rounded-t-full bg-[#DE8378]"
                        style={{ height: `${(item.a / maxValue) * 260}px` }}
                      />
                      <div
                        className="min-w-0 flex-1 rounded-t-full bg-[#EAB0A9]"
                        style={{ height: `${(item.b / maxValue) * 260}px` }}
                      />
                      <div
                        className="min-w-0 flex-1 rounded-t-full bg-[#F4D6D2]"
                        style={{ height: `${(item.c / maxValue) * 260}px` }}
                      />
                      <div
                        className="min-w-0 flex-1 rounded-t-full bg-[#C54130]"
                        style={{ height: `${(item.d / maxValue) * 260}px` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 flex w-full">
              {CHART_DATA.map((item) => (
                <div
                  key={item.month}
                  className="flex flex-1 justify-center text-[12px] text-[#667085]"
                >
                  {item.month}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
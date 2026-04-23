type BreakdownItem = {
  label: string;
  value: string;
  color: string;
};

type BreakdownColumn = {
  title: string;
  count: string;
  total: string;
  items: BreakdownItem[];
};

const BREAKDOWN_DATA: BreakdownColumn[] = [
  {
    title: "States",
    count: "18",
    total: "2.8M",
    items: [
      { label: "Lagos", value: "43%", color: "#0F4C68" },
      { label: "Abuja", value: "20%", color: "#2D9CDB" },
      { label: "Ibadan", value: "20%", color: "#2F80ED" },
      { label: "Ogun", value: "37%", color: "#9BD0F5" },
      { label: "Other states", value: "37%", color: "#D6EEFB" },
    ],
  },
  {
    title: "Devices",
    count: "4",
    total: "2.8M",
    items: [
      { label: "Android", value: "43%", color: "#0F4C68" },
      { label: "Iphone", value: "20%", color: "#2D9CDB" },
      { label: "Windows PC", value: "37%", color: "#BDE3F8" },
      { label: "Macbook", value: "37%", color: "#CDEBFA" },
      { label: "Others", value: "37%", color: "#DDF3FD" },
    ],
  },
  {
    title: "Browsers",
    count: "24",
    total: "2.8M",
    items: [
      { label: "Google Chrome", value: "43%", color: "#0F4C68" },
      { label: "Safari", value: "20%", color: "#2D9CDB" },
      { label: "Opera mini", value: "37%", color: "#BDE3F8" },
      { label: "Arc", value: "37%", color: "#CDEBFA" },
      { label: "Other Browsers", value: "37%", color: "#DDF3FD" },
    ],
  },
];

const DonutChart = ({
  segments,
  total,
}: {
  segments: BreakdownItem[];
  total: string;
}) => {
  const values = segments.map((item) => Number.parseInt(item.value, 10));
  const sum = values.reduce((acc, value) => acc + value, 0);

  let cumulative = 0;
  const gradientStops = segments
    .map((segment, index) => {
      const start = (cumulative / sum) * 100;
      cumulative += values[index];
      const end = (cumulative / sum) * 100;
      return `${segment.color} ${start}% ${end}%`;
    })
    .join(", ");

  return (
    <div className="flex items-center justify-center">
      <div
        className="relative h-[184px] w-[184px] rounded-full"
        style={{
          background: `conic-gradient(${gradientStops})`,
        }}
      >
        <div className="absolute inset-[36px] flex flex-col items-center justify-center rounded-full bg-white">
          <span className="text-[11px] font-medium text-[#667085]">Total</span>
          <span className="mt-1 text-[20px] font-semibold leading-none text-[#101828]">
            {total}
          </span>
        </div>
      </div>
    </div>
  );
};

const BreakdownLegend = ({ items }: { items: BreakdownItem[] }) => {
  return (
    <div className="mt-8 space-y-4">
      {items.map((item) => (
        <div key={item.label} className="flex items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            <span className="text-[15px] font-medium text-[#475467]">
              {item.label}
            </span>
          </div>

          <span className="text-[15px] font-semibold text-[#101828]">
            {item.value}
          </span>
        </div>
      ))}
    </div>
  );
};

const BreakdownColumnCard = ({ column }: { column: BreakdownColumn }) => {
  return (
    <div className="flex min-h-[438px] flex-col">
      <div className="flex items-center justify-between border-b border-[#EAECF0] px-6 py-5">
        <h3 className="text-[14px] font-medium text-[#475467]">{column.title}</h3>
        <span className="text-[18px] font-medium leading-none text-[#101828]">
          {column.count}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-6 py-6">
        <DonutChart segments={column.items.slice(0, 4)} total={column.total} />
        <BreakdownLegend items={column.items} />
      </div>
    </div>
  );
};

export const AnalyticsBreakdownCard = () => {
  return (
    <section className="overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white">
      <div className="grid grid-cols-1 xl:grid-cols-3">
        {BREAKDOWN_DATA.map((column, index) => (
          <div
            key={column.title}
            className={index !== BREAKDOWN_DATA.length - 1 ? "xl:border-r xl:border-[#EAECF0]" : ""}
          >
            <BreakdownColumnCard column={column} />
          </div>
        ))}
      </div>
    </section>
  );
};
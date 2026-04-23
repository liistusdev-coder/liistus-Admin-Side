import arrowIcon from "../../../components/icons/corner-down-right.svg";

const SOURCES = [
  {
    label: "Direct",
    description: "Typed URL, Bookmarks etc",
    value: "5.1M",
  },
  {
    label: "Search",
    description: "Yahoo, Google, Bing etc",
    value: "28K",
  },
  {
    label: "Social",
    description: "Instagram, Tiktok, Twitter/X, etc",
    value: "7,890",
  },
  {
    label: "Email",
    description: "Campaign, Affiliate links, Paid ads etc",
    value: "146",
  },
  {
    label: "Others",
    description: "Articles, blogs and referral links",
    value: "328K",
  },
];

export const AnalyticsSourcesCard = () => {
  return (
    <aside className="rounded-[24px] border border-[#EAECF0] bg-white p-4 sm:p-5">
      <div className="flex items-start justify-between">
        <h2 className="text-sm font-medium text-[#344054]">Sources</h2>
        <span className="text-[30px] font-medium leading-none text-[#101828]">0</span>
      </div>

      <div className="mt-6 space-y-6">
        {SOURCES.map((source) => (
          <div key={source.label} className="flex items-start justify-between gap-3">
            <div>
              <p className="text-[16px] font-medium leading-[28px] text-[#101828]">
                {source.label}
              </p>

              <div className="mt-1 inline-flex items-start gap-1.5 text-xs text-[#667085]">
                <img
                  src={arrowIcon}
                  alt=""
                  aria-hidden="true"
                  className="mt-0.5 h-3.5 w-3.5 object-contain"
                />
                <span>{source.description}</span>
              </div>
            </div>

            <span className="inline-flex h-8 shrink-0 items-center rounded-full border border-[#D0D5DD] bg-white px-3 text-[12px] font-medium leading-none text-[#344054]">
              {source.value}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
};
import type { ActivityType } from "./activity.data";
import transactionIcon from "../../../../components/icons/credit-card.svg";
import listingIcon from "../../../../components/icons/building 01.svg";
import supportIcon from "../../../../components/icons/support.svg";
import userIcon from "../../../../components/icons/user.svg";

const badgeStyles: Record<ActivityType, { wrap: string; icon: string }> = {
  Transaction: { wrap: "bg-lime-50 text-lime-700", icon: "text-lime-700" },
  Listing: { wrap: "bg-amber-50 text-amber-700", icon: "text-amber-700" },
  Support: { wrap: "bg-rose-50 text-rose-700", icon: "text-rose-700" },
  User: { wrap: "bg-sky-50 text-sky-700", icon: "text-sky-700" },
};

const iconMap: Record<ActivityType, string> = {
  Transaction: transactionIcon,
  Listing: listingIcon,
  Support: supportIcon,
  User: userIcon,
};

export const ActivityBadge = ({ type }: { type: ActivityType }) => {
  const s = badgeStyles[type];

  return (
    <span
      className={[
        "inline-flex items-center gap-1.5",
        "px-3 py-1 rounded-full",
        "text-xs font-medium",
        s.wrap,
      ].join(" ")}
    >
      <img
        src={iconMap[type]}
        alt=""
        aria-hidden="true"
        className="h-3.5 w-3.5 opacity-80"
      />
      {type}
    </span>
  );
};
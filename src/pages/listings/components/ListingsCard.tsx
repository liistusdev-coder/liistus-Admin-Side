import React from "react";
import { useNavigate } from "react-router-dom";
import locationIcon from "../../../components/icons/location.svg";
import approvedIcon from "../../../components/icons/check-verified-03.svg";
import pendingIcon from "../../../components/icons/pending approval.svg";
import rentedIcon from "../../../components/icons/rented.svg";
import suspendedIcon from "../../../components/icons/suspended.svg";

import type { ListingStatus } from "../../../utils/listing";

export type { ListingStatus };
type ListingUnitType = "Entire Unit" | "Shared Unit";

export type ListingItem = {
  id: string;
  title: string;
  location: string;
  price: string;
  billingCycle: string;
  status: ListingStatus;
  unitType: ListingUnitType;
  image: string | null;
};

type ListingCardProps = {
  item: ListingItem;
};

const STATUS_STYLES: Record<ListingStatus, string> = {
  approved: "bg-[#ECFDF3] text-[#039855]",
  pending: "bg-[#FFFAEB] text-[#B54708]",
  rented: "bg-[#EEF4FF] text-[#3538CD]",
  suspended: "bg-[#FEF3F2] text-[#D92D20]",
  draft: "bg-[#F2F4F7] text-[#344054]",
};

const STATUS_LABELS: Record<ListingStatus, string> = {
  approved: "Approved",
  pending: "Awaiting approval",
  rented: "Rented",
  suspended: "Suspended",
  draft: "Draft",
};

const STATUS_ICONS: Record<ListingStatus, string> = {
  approved: approvedIcon,
  pending: pendingIcon,
  rented: rentedIcon,
  suspended: suspendedIcon,
  draft: pendingIcon,
};

export const ListingCard: React.FC<ListingCardProps> = ({ item }) => {
  const navigate = useNavigate();

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => navigate(`/admin/listings/${item.id}`)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          navigate(`/admin/listings/${item.id}`);
        }
      }}
      className="cursor-pointer overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white transition-shadow hover:shadow-md"
    >
      <div className="relative h-[220px] w-full overflow-hidden rounded-t-[24px]">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="h-full w-full bg-[#F2F4F7]" aria-hidden="true" />
        )}

        <div className="absolute left-4 top-4">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${STATUS_STYLES[item.status]}`}
          >
            <img
              src={STATUS_ICONS[item.status]}
              alt=""
              aria-hidden="true"
              className="h-3.5 w-3.5 object-contain"
            />
            {STATUS_LABELS[item.status]}
          </span>
        </div>
      </div>

      <div className="px-4 pb-5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-[18px] font-medium leading-[28px] text-[#101828]">
            {item.title}
          </h3>

          <span className="inline-flex shrink-0 rounded-full bg-[#F2F4F7] px-3 py-1 text-[11px] font-medium text-[#667085]">
            {item.unitType}
          </span>
        </div>

        <div className="mt-2 flex items-center gap-2 text-sm text-[#475467]">
          <img
            src={locationIcon}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 object-contain"
          />
          <span>{item.location}</span>
        </div>

        <div className="mt-3 flex items-baseline gap-1">
          <span className="text-[18px] font-semibold text-[#101828]">
            {item.price}
          </span>
          <span className="text-sm text-[#667085]">/ {item.billingCycle}</span>
        </div>
      </div>
    </article>
  );
};
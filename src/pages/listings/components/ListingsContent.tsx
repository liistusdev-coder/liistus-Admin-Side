import React, { useMemo, useState } from "react";
import searchIcon from "../../../components/icons/search-sm.svg";
import allIcon from "../../../components/icons/building-07.svg";
import pendingIcon from "../../../components/icons/pending approval.svg";
import approvedIcon from "../../../components/icons/check-verified-03.svg";
import rentedIcon from "../../../components/icons/rented.svg";
import suspendedIcon from "../../../components/icons/suspended.svg";
import emptyStateIcon from "../../../components/icons/listings-es.svg";
import { ListingCard } from "./ListingsCard";
import { ListingsPagination } from "./ListingsPagination";
import { useDemoUiStore } from "../../../stores/demo-ui-store";
import { LISTINGS } from "../listingsdata";

type ListingStatusFilter = "all" | "pending" | "approved" | "rented" | "suspended";

const STATUS_TABS: {
  key: ListingStatusFilter;
  label: string;
  icon: string;
}[] = [
  { key: "all", label: "All", icon: allIcon },
  { key: "pending", label: "Pending Approval", icon: pendingIcon },
  { key: "approved", label: "Approved", icon: approvedIcon },
  { key: "rented", label: "Rented", icon: rentedIcon },
  { key: "suspended", label: "Suspended", icon: suspendedIcon },
];

export const ListingsContent: React.FC = () => {
  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const [activeTab, setActiveTab] = useState<ListingStatusFilter>("all");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const sourceListings = useMemo(() => {
    const forceEmpty = emptyStateMode === true;
    const forceFilled = emptyStateMode === false;

    if (forceEmpty) return [];
    if (forceFilled) return LISTINGS;
    return LISTINGS;
  }, [emptyStateMode]);

  const filteredListings = useMemo(() => {
    const q = search.trim().toLowerCase();

    return sourceListings.filter((item) => {
      const matchesTab = activeTab === "all" ? true : item.status === activeTab;
      const matchesSearch = q
        ? `${item.title} ${item.location}`.toLowerCase().includes(q)
        : true;

      return matchesTab && matchesSearch;
    });
  }, [activeTab, search, sourceListings]);

  const isEmpty = filteredListings.length === 0;

  return (
    <section className="w-full">
      <div className="overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white">
        <div className="flex gap-6 overflow-x-auto border-b border-[#EAECF0] px-5 pt-4">
          {STATUS_TABS.map((tab) => {
            const active = tab.key === activeTab;

            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={[
                  "inline-flex items-center gap-2 border-b-2 pb-3 text-sm font-medium whitespace-nowrap transition-colors",
                  active
                    ? "border-[#4F46E5] text-[#4F46E5]"
                    : "border-transparent text-[#475467] hover:text-[#344054]",
                ].join(" ")}
              >
                <img
                  src={tab.icon}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 object-contain"
                />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col gap-3 border-b border-[#EAECF0] px-5 py-4 xl:flex-row xl:items-center">
          <div className="relative w-full xl:max-w-[340px]">
            <img
              src={searchIcon}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 object-contain"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or PID"
              className="h-12 w-full rounded-[14px] border border-[#D0D5DD] bg-white pl-11 pr-4 text-sm text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#BDB4FE]"
            />
          </div>

          <select className="h-12 rounded-[14px] border border-[#D0D5DD] bg-white px-4 text-sm text-[#667085] outline-none xl:min-w-[230px]">
            <option>Type</option>
          </select>

          <select className="h-12 rounded-[14px] border border-[#D0D5DD] bg-white px-4 text-sm text-[#667085] outline-none xl:min-w-[230px]">
            <option>Price range</option>
          </select>

          <select className="h-12 rounded-[14px] border border-[#D0D5DD] bg-white px-4 text-sm text-[#667085] outline-none xl:min-w-[230px]">
            <option>Bed count</option>
          </select>

          <button
            type="button"
            className="inline-flex h-12 items-center justify-center rounded-[14px] bg-[#98A2B3] px-4 text-sm font-semibold text-white hover:opacity-90"
          >
            Filter
          </button>
        </div>

        {isEmpty ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center px-6 py-14">
            <img
              src={emptyStateIcon}
              alt="No listing uploaded yet"
              className="h-28 w-36 object-contain"
            />
            <p className="mt-5 text-base font-medium text-[#344054]">
              No listing uploaded yet
            </p>
          </div>
        ) : (
          <div className="px-5 py-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {filteredListings.map((item) => (
                <ListingCard key={item.id} item={item} />
              ))}
            </div>

            <ListingsPagination
              currentPage={currentPage}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>
    </section>
  );
};
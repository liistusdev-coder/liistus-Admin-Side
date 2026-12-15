import React, { useEffect, useState } from "react";
import searchIcon from "../../../components/icons/search-sm.svg";
import allIcon from "../../../components/icons/building-07.svg";
import pendingIcon from "../../../components/icons/pending approval.svg";
import approvedIcon from "../../../components/icons/check-verified-03.svg";
import rentedIcon from "../../../components/icons/rented.svg";
import suspendedIcon from "../../../components/icons/suspended.svg";
import emptyStateIcon from "../../../components/icons/listings-es.svg";
import { ListingCard, type ListingItem } from "./ListingsCard";
import { ListingsPagination } from "./ListingsPagination";
import { Select } from "../../../components/common/Select";
import { useAdminListings } from "../../../Queries/listingQueries";
import type { Listing } from "../../../types";
import {
  headlinePrice,
  listingLocation,
  listingThumbnail,
  toBackendStatus,
  toUiStatus,
  unitTypeLabel,
} from "../../../utils/listing";

type ListingStatusFilter = "all" | "pending" | "approved" | "rented" | "suspended";

const PAGE_SIZE = 12;

const TYPE_OPTIONS = [
  { label: "All types", value: "all" },
  { label: "Entire Unit", value: "ENTIRE" },
  { label: "Shared Unit", value: "SHARED" },
];

const PRICE_OPTIONS = [
  { label: "Any price", value: "any" },
  { label: "Under ₦500,000", value: "under-500k" },
  { label: "₦500,000 - ₦1,000,000", value: "500k-1m" },
  { label: "Above ₦1,000,000", value: "above-1m" },
];

const BED_OPTIONS = [
  { label: "Any", value: "any" },
  { label: "1", value: "1" },
  { label: "2", value: "2" },
  { label: "3", value: "3" },
  { label: "4+", value: "4+" },
];

const toListingItem = (listing: Listing): ListingItem => {
  const { price, cycle } = headlinePrice(listing);
  return {
    id: listing.id,
    title: listing.title,
    location: listingLocation(listing),
    price,
    billingCycle: cycle,
    status: toUiStatus(listing.status),
    unitType: unitTypeLabel(listing.unitType),
    image: listingThumbnail(listing),
  };
};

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
  const [activeTab, setActiveTab] = useState<ListingStatusFilter>("all");
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [priceFilter, setPriceFilter] = useState("");
  const [bedFilter, setBedFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebouncedSearch(search.trim());
      setCurrentPage(1);
    }, 350);
    return () => clearTimeout(id);
  }, [search]);

  const { data, isLoading, isError, refetch } = useAdminListings({
    page: currentPage,
    limit: PAGE_SIZE,
    search: debouncedSearch,
    status: activeTab === "all" ? undefined : toBackendStatus[activeTab],
  });

  const listings = (data?.items ?? []).map(toListingItem);
  const isEmpty = !isLoading && !isError && listings.length === 0;
  const isFiltered = activeTab !== "all" || !!debouncedSearch;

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
                onClick={() => {
                  setActiveTab(tab.key);
                  setCurrentPage(1);
                }}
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

        <div className="grid grid-cols-1 gap-3 border-b border-[#EAECF0] px-4 py-4 sm:grid-cols-2 sm:px-5 xl:flex xl:flex-row xl:items-center">
          <div className="relative w-full sm:col-span-2 xl:max-w-[340px] xl:flex-1">
            <img
              src={searchIcon}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 object-contain"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by title or location"
              className="h-12 w-full rounded-[14px] border border-[#D0D5DD] bg-white pl-11 pr-4 text-sm text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#BDB4FE]"
            />
          </div>

          <Select
            aria-label="Filter by type"
            placeholder="Type"
            value={typeFilter}
            onChange={setTypeFilter}
            options={TYPE_OPTIONS}
            containerClassName="w-full xl:w-[230px] xl:shrink-0"
          />

          <Select
            aria-label="Filter by price range"
            placeholder="Price range"
            value={priceFilter}
            onChange={setPriceFilter}
            options={PRICE_OPTIONS}
            containerClassName="w-full xl:w-[230px] xl:shrink-0"
          />

          <Select
            aria-label="Filter by bed count"
            placeholder="Bed count"
            value={bedFilter}
            onChange={setBedFilter}
            options={BED_OPTIONS}
            containerClassName="w-full xl:w-[230px] xl:shrink-0"
          />

          <button
            type="button"
            className="inline-flex h-12 w-full items-center justify-center rounded-[14px] bg-[#98A2B3] px-4 text-sm font-semibold text-white hover:opacity-90 xl:w-auto"
          >
            Filter
          </button>
        </div>

        {isLoading ? (
          <div className="flex min-h-[300px] items-center justify-center text-sm text-[#667085]">
            Loading listings…
          </div>
        ) : isError ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 text-sm text-[#667085]">
            Couldn't load listings.
            <button
              type="button"
              onClick={() => refetch()}
              className="h-10 rounded-xl border border-[#D0D5DD] px-4 font-semibold text-[#344054] hover:bg-[#F9FAFB]"
            >
              Try again
            </button>
          </div>
        ) : isEmpty ? (
          <div className="flex min-h-[300px] flex-col items-center justify-center px-6 py-14">
            <img
              src={emptyStateIcon}
              alt="No listing uploaded yet"
              className="h-28 w-36 object-contain"
            />
            <p className="mt-5 text-base font-medium text-[#344054]">
              {isFiltered ? "No listings match this filter" : "No listing uploaded yet"}
            </p>
          </div>
        ) : (
          <div className="px-5 py-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 2xl:grid-cols-3">
              {listings.map((item) => (
                <ListingCard key={item.id} item={item} />
              ))}
            </div>

            <ListingsPagination
              currentPage={currentPage}
              totalPages={data?.pagination.totalPages ?? 1}
              onPageChange={setCurrentPage}
            />
          </div>
        )}
      </div>
    </section>
  );
};
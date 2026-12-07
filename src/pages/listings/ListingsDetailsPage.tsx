import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import breadcrumbIcon from "../../components/icons/home.svg";
import pendingStatusIcon from "../../components/icons/pending approval.svg";
import approvedStatusIcon from "../../components/icons/check-verified-03.svg";
import suspendedStatusIcon from "../../components/icons/suspended.svg";
import rentedStatusIcon from "../../components/icons/rented.svg";
import subscribedIcon from "../../components/icons/diamond.svg";
import openIcon from "../../components/icons/expand.svg";
import mapIcon from "../../components/icons/map.svg";
import infoIcon from "../../components/icons/info.svg";
import featureIcon from "../../components/icons/check-verified-03.svg";
import waterIcon from "../../components/icons/drop.svg";
import workIcon from "../../components/icons/briefcase.svg";
import ruleIcon from "../../components/icons/info.svg";
import moreIcon from "../../components/icons/dotted-icon.svg";
import { ListingActionModal } from "./components/ListingsActionModal";
import locationIcon from "../../components/icons/location.svg";
import { useAdminListing, useUpdateListingStatus } from "../../Queries/listingQueries";
import { useToast } from "../../components/common/useToast";
import type { Listing } from "../../types";
import {
  formatDate,
  formatNaira,
  formatTime,
  fullAddress,
  fullName,
  headlinePrice,
  listingLocation,
  listingThumbnail,
  pricedPeriods,
  toUiStatus,
  unitTypeLabel,
  type ListingStatus,
} from "../../utils/listing";

function getActionConfig(status: ListingStatus) {
  switch (status) {
    case "pending":
      return {
        label: "Approve listing",
        nextStatus: "approved" as ListingStatus,
        className: "bg-[#4F46E5] text-white hover:opacity-90",
      };
    case "approved":
      return {
        label: "Suspend listing",
        nextStatus: "suspended" as ListingStatus,
        className: "bg-[#D92D20] text-white hover:opacity-90",
      };
    case "suspended":
      return {
        label: "Reinstate listing",
        nextStatus: "approved" as ListingStatus,
        className: "bg-[#039855] text-white hover:opacity-90",
      };
    default:
      return null;
  }
}

const STATUS_TEXT: Record<ListingStatus, string> = {
  draft: "Draft",
  pending: "Awaiting approval",
  approved: "Approved",
  rented: "Rented",
  suspended: "Suspended",
};

const STATUS_STYLE: Record<ListingStatus, string> = {
  draft: "bg-[#F2F4F7] text-[#344054]",
  pending: "bg-[#FFFAEB] text-[#B54708]",
  approved: "bg-[#ECFDF3] text-[#039855]",
  rented: "bg-[#EEF4FF] text-[#3538CD]",
  suspended: "bg-[#FEF3F2] text-[#D92D20]",
};

const DAY_ABBR: Record<string, string> = {
  Sunday: "Sun",
  Monday: "Mon",
  Tuesday: "Tue",
  Wednesday: "Wed",
  Thursday: "Thu",
  Friday: "Fri",
  Saturday: "Sat",
};

const yesNo = (value: boolean) => (value ? "Yes" : "No");
const listOrDash = (values: string[]) => (values.length ? values.join(", ") : "--");

const PageMessage = ({ children }: { children: React.ReactNode }) => (
  <div className="px-4 py-8 sm:px-8 lg:px-14">
    <div className="rounded-2xl border border-[#EAECF0] bg-white p-6">
      <p className="text-sm text-[#667085]">{children}</p>
    </div>
  </div>
);

export const ListingDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { data: listing, isLoading, error } = useAdminListing(id);

  if (isLoading) return <PageMessage>Loading listing…</PageMessage>;
  if (!listing) {
    return (
      <PageMessage>
        {error && error.statusCode !== 404 && error.statusCode !== 400
          ? "Couldn't load this listing. Please try again."
          : "Listing not found."}
      </PageMessage>
    );
  }

  return <ListingDetailsView key={listing.id} listing={listing} />;
};

const ListingDetailsView: React.FC<{ listing: Listing }> = ({ listing }) => {
  const toast = useToast();
  const updateStatus = useUpdateListingStatus(listing.id);
  const status = toUiStatus(listing.status);

  const galleryImages = listing.images.map((image) => image.url);
  const thumbnail = listingThumbnail(listing);
  const periods = pricedPeriods(listing);
  const { price: headline, cycle: headlineCycle } = headlinePrice(listing);

  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [activePaymentTab, setActivePaymentTab] = useState(periods[0]?.label);
  const payment = periods.find((p) => p.label === activePaymentTab) ?? periods[0];

  const [activeModal, setActiveModal] = useState<
    "approve" | "suspend" | "reinstate" | null
  >(null);
  const [suspendReason, setSuspendReason] = useState("");
  const [reinstateReason, setReinstateReason] = useState("");

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setActiveModal(null);
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    if (activeModal) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [activeModal]);

  const action = getActionConfig(status);
  const isApproved = status === "approved";
  const isSuspended = status === "suspended";
  const isRented = status === "rented";
  const hasApprovalHistory = isApproved || isRented;
  const isSubscribed = isApproved || isSuspended || isRented;

  const statusIcon =
    status === "approved"
      ? approvedStatusIcon
      : status === "suspended"
      ? suspendedStatusIcon
      : status === "rented"
      ? rentedStatusIcon
      : pendingStatusIcon;

  // reviewedAt/By record the latest approval or suspension.
  const hasReview = !!listing.reviewedAt;
  const approvedDateLabel = hasApprovalHistory && hasReview ? formatDate(listing.reviewedAt) : "--";
  const approvedTimeLabel = hasApprovalHistory && hasReview ? formatTime(listing.reviewedAt) : "";
  const approvedByLabel =
    hasApprovalHistory && listing.reviewedBy ? fullName(listing.reviewedBy) : "--";

  const suspendedDateLabel = isSuspended && hasReview ? formatDate(listing.reviewedAt) : "--";
  const suspendedTimeLabel = isSuspended && hasReview ? formatTime(listing.reviewedAt) : "";
  const suspendedByLabel = isSuspended && listing.reviewedBy ? fullName(listing.reviewedBy) : "--";
  const savedSuspendReason = isSuspended ? listing.reviewNote ?? "--" : "";

  // Tenancy details are not tracked on listings yet.
  const rentedByLabel = "--";
  const rentedDateLabel = "--";

  const subscriptionLabel = isSubscribed ? "Subscribed" : "Not subscribed";
  const subscriptionBgClass = isSubscribed ? "bg-[#F4F3FF]" : "bg-[#F2F4F7]";
  const subscriptionTextClass = isSubscribed ? "text-[#4F46E5]" : "text-[#344054]";

  const handlePrimaryAction = () => {
    if (!action) return;

    if (status === "pending") {
      setActiveModal("approve");
      return;
    }

    if (status === "approved") {
      setActiveModal("suspend");
      return;
    }

    if (status === "suspended") {
      setActiveModal("reinstate");
      return;
    }
  };

  const handleCloseModal = () => {
    setActiveModal(null);
    setSuspendReason("");
    setReinstateReason("");
  };

  const changeStatus = (
    nextStatus: "ACTIVE" | "ARCHIVED",
    successTitle: string,
    reason?: string
  ) => {
    if (updateStatus.isPending) return;
    updateStatus.mutate(
      { status: nextStatus, reason: reason?.trim() || undefined },
      {
        onSuccess: () => {
          toast.success(successTitle, listing.title);
          handleCloseModal();
        },
      }
    );
  };

  const handleProceedToApprove = () => changeStatus("ACTIVE", "Listing approved");

  const handleProceedToSuspend = () => {
    if (!suspendReason.trim()) return;
    changeStatus("ARCHIVED", "Listing suspended", suspendReason);
  };

  const handleProceedToReinstate = () => {
    if (!reinstateReason.trim()) return;
    changeStatus("ACTIVE", "Listing reinstated", reinstateReason);
  };

  return (
    <>
      <div className="w-full">
        <div className="px-4 py-6 sm:px-8 lg:px-14">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h1 className="text-[28px] font-medium leading-[36px] text-[#101828]">
                Listing details
              </h1>

              <div className="mt-3 flex items-center gap-2.5 text-sm text-[#667085]">
                <img
                  src={breadcrumbIcon}
                  alt=""
                  aria-hidden="true"
                  className="h-4 w-4 object-contain"
                />
                <Link to="/admin/listings" className="hover:text-[#344054]">
                  Listings
                </Link>
                <span className="text-[#4F46E5]">›</span>
                <span className="text-[#344054]">Listing details</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                className="inline-flex h-11 items-center justify-center rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-semibold text-[#344054] hover:bg-[#F9FAFB]"
              >
                View realtor profile
              </button>

              {isRented ? (
                <button
                  type="button"
                  disabled
                  className="inline-flex h-11 items-center justify-center rounded-xl border border-[#D0D5DD] bg-[#F2F4F7] px-4 text-sm font-semibold text-[#98A2B3] cursor-not-allowed"
                >
                  Approve listing
                </button>
              ) : (
                action && (
                  <button
                    type="button"
                    onClick={handlePrimaryAction}
                    className={`inline-flex h-11 items-center justify-center rounded-xl px-4 text-sm font-semibold ${action.className}`}
                  >
                    {action.label}
                  </button>
                )
              )}

              <button
                type="button"
                aria-label="More actions"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#D0D5DD] bg-white hover:bg-[#F9FAFB]"
                >
                <img
                    src={moreIcon}
                    alt=""
                    aria-hidden="true"
                    className="h-5 w-5 object-contain"
                />
                </button>

            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
            <aside className="overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white">
              <div className="border-b border-[#EAECF0] px-6 py-6">
                <h2 className="text-sm font-medium uppercase tracking-[0.04em] text-[#344054]">
                  LISTING STATUS
                </h2>
              </div>

              <div className="px-6 py-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-base text-[#667085]">Listing status</span>

                    <span
                      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${STATUS_STYLE[status]}`}
                    >
                      <img
                        src={statusIcon}
                        alt=""
                        aria-hidden="true"
                        className="h-3.5 w-3.5 object-contain"
                      />
                      {STATUS_TEXT[status]}
                    </span>
                  </div>

                  {isSuspended ? (
                    <>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-base text-[#667085]">Date suspended</span>
                        <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap">
                          <span className="text-base font-medium text-[#101828]">
                            {suspendedDateLabel}
                          </span>
                          <span className="text-xs text-[#98A2B3]">
                            • {suspendedTimeLabel}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <span className="text-base text-[#667085]">Suspended by</span>
                        <span className="shrink-0 text-base font-medium text-[#101828]">
                          {suspendedByLabel}
                        </span>
                      </div>

                      <div className="flex flex-col gap-2">
                        <span className="text-base text-[#667085]">
                          Reason for suspension
                        </span>
                        <div className="rounded-2xl border border-[#D0D5DD] bg-[#F9FAFB] px-5 py-5">
                          <p className="text-base leading-7 text-[#101828] whitespace-pre-wrap break-words">
                            {savedSuspendReason}
                          </p>
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-base text-[#667085]">Date approved</span>
                        <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap">
                          <span className="text-base font-medium text-[#101828]">
                            {approvedDateLabel}
                          </span>
                          {approvedTimeLabel && (
                            <span className="text-xs text-[#98A2B3]">
                              • {approvedTimeLabel}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <span className="text-base text-[#667085]">Approved by</span>
                        <span className="shrink-0 text-base font-medium text-[#101828]">
                          {approvedByLabel}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                <div className="my-6 h-px w-full bg-[#EAECF0]" />

                <div className="space-y-6">
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-base text-[#667085]">Posted by</span>
                    <span className="shrink-0 whitespace-nowrap text-base font-medium text-[#101828]">
                      {fullName(listing.landlord)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-base text-[#667085]">Date submitted</span>

                    <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap">
                      <span className="text-base font-medium text-[#101828]">
                        {formatDate(listing.createdAt)}
                      </span>
                      <span className="text-xs text-[#98A2B3]">
                        • {formatTime(listing.createdAt)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-base text-[#667085]">Subscription</span>

                    <span
                      className={`inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium ${subscriptionBgClass} ${subscriptionTextClass}`}
                    >
                      {isSubscribed && (
                        <img
                          src={subscribedIcon}
                          alt=""
                          aria-hidden="true"
                          className="h-3.5 w-3.5 object-contain"
                        />
                      )}
                      {subscriptionLabel}
                    </span>
                  </div>
                </div>

                {isRented && (
                  <>
                    <div className="my-6 h-px w-full bg-[#EAECF0]" />

                    <div className="space-y-6">
                      <div className="flex items-center justify-between gap-4">
                        <span className="text-base text-[#667085]">Rented by</span>
                        <span className="shrink-0 text-base font-medium text-[#101828]">
                          {rentedByLabel}
                        </span>
                      </div>

                      <div className="flex items-center justify-between gap-4">
                        <span className="text-base text-[#667085]">Date rented</span>
                        <span className="shrink-0 text-base font-medium text-[#101828]">
                          {rentedDateLabel}
                        </span>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </aside>

            <section className="rounded-[24px] border border-[#EAECF0] bg-white p-6">
              <div className="flex flex-col gap-6">
                <div className="flex flex-col gap-6 lg:flex-row lg:items-center">
                  <div className="relative h-[250px] w-full max-w-[380px] overflow-hidden rounded-[24px]">
                    {thumbnail ? (
                      <img
                        src={thumbnail}
                        alt="Listing thumbnail"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="h-full w-full bg-[#F2F4F7]" />
                    )}

                    <button
                      type="button"
                      disabled={!thumbnail}
                      onClick={() => setActiveImage(thumbnail)}
                      className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-[18px] bg-[#3F3A3A]/80 px-5 py-3 text-[15px] font-medium text-white shadow-sm backdrop-blur-[6px]"
                    >
                      Click to view
                      <img
                        src={openIcon}
                        alt=""
                        aria-hidden="true"
                        className="h-5 w-5 object-contain"
                      />
                    </button>
                  </div>

                  <p className="text-[20px] font-normal text-[#101828]">
                    Listing thumbnail
                  </p>
                </div>

                <div className="overflow-hidden rounded-[20px]">
                  {activeImage ?? galleryImages[0] ? (
                    <img
                      src={activeImage ?? galleryImages[0]}
                      alt={listing.title}
                      className="h-[380px] w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-[380px] w-full items-center justify-center bg-[#F2F4F7] text-sm text-[#667085]">
                      No images uploaded
                    </div>
                  )}
                </div>

                <div className="w-full">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
                    {galleryImages.map((image, index) => {
                      const isActive = activeImage === image;
                      const isHovered = hoveredImage === image;

                      return (
                        <button
                          key={`${image}-${index}`}
                          type="button"
                          onClick={() => setActiveImage(image)}
                          onMouseEnter={() => setHoveredImage(image)}
                          onMouseLeave={() => setHoveredImage(null)}
                          className={`overflow-hidden rounded-[16px] border-[3px] transition-colors duration-150 ${
                            isActive || isHovered
                              ? "border-[#4F46E5]"
                              : "border-transparent"
                          }`}
                        >
                          <img
                            src={image}
                            alt={`Gallery ${index + 1}`}
                            className="h-[108px] w-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>

                  <div className="hidden w-full overflow-hidden lg:block">
                    <div className="flex w-max gap-3">
                      {galleryImages.map((image, index) => {
                        const isActive = activeImage === image;
                        const isHovered = hoveredImage === image;
                        const isLast = index === galleryImages.length - 1;

                        return (
                          <button
                            key={`${image}-${index}`}
                            type="button"
                            onClick={() => setActiveImage(image)}
                            onMouseEnter={() => setHoveredImage(image)}
                            onMouseLeave={() => setHoveredImage(null)}
                            className={`shrink-0 overflow-hidden rounded-[16px] border-[3px] transition-colors duration-150 ${
                              isActive || isHovered
                                ? "border-[#4F46E5]"
                                : "border-transparent"
                            }`}
                          >
                            <img
                              src={image}
                              alt={`Gallery ${index + 1}`}
                              className={`h-[108px] object-cover ${
                                isLast ? "w-[170px]" : "w-[206px]"
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_330px]">
                  <div>
                    <div>
                      <p className="text-base text-[#667085]">Title</p>
                      <h3 className="mt-2 text-[20px] font-medium text-[#101828]">
                        {listing.title}
                      </h3>
                    </div>

                    <div className="mt-10">
                      <p className="text-base text-[#667085]">Description</p>
                      <p className="mt-3 max-w-[560px] text-[16px] leading-8 text-[#101828]">
                        {listing.description || "--"}
                      </p>
                    </div>

                    <div className="mt-10">
                      <p className="text-base text-[#667085]">Location</p>
                      <p className="mt-3 text-[16px] font-medium text-[#101828]">
                        {fullAddress(listing)}
                      </p>

                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress(listing))}`}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#4F46E5]"
                      >
                        <img
                          src={mapIcon}
                          alt=""
                          aria-hidden="true"
                          className="h-4 w-4 object-contain"
                        />
                        View on map
                      </a>
                    </div>

                    <div className="mt-10">
                      <p className="text-base text-[#667085]">Landmark</p>
                      <p className="mt-3 text-[16px] font-medium text-[#101828]">
                        {listing.landmark || "--"}
                      </p>
                    </div>

                    <div className="mt-10 grid grid-cols-3 gap-6">
                      <div>
                        <p className="text-base text-[#667085]">Locality</p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          {listing.locality || "--"}
                        </p>
                      </div>

                      <div>
                        <p className="text-base text-[#667085]">Area</p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          {listing.area || "--"}
                        </p>
                      </div>

                      <div>
                        <p className="text-base text-[#667085]">State</p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          {listing.state || "--"}
                        </p>
                      </div>
                    </div>

                    <div className="mt-10 h-px w-full bg-[#EAECF0]" />

                    <div className="mt-10">
                      <h4 className="text-[20px] font-medium text-[#101828]">
                        Details
                      </h4>

                      <div className="mt-10 grid grid-cols-2 gap-y-10">
                        <div>
                          <p className="text-base text-[#667085]">Furnishing</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {listing.furnishingStatus || "--"}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Listing Type</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {unitTypeLabel(listing.unitType)}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Bedrooms</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {listing.bedrooms}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Toilets</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {listing.bathrooms}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 h-px w-full bg-[#EAECF0]" />

                    <div className="mt-10">
                      <h4 className="text-[20px] font-medium text-[#101828]">
                        Facilities
                      </h4>

                      <div className="mt-10 space-y-10">
                        <div>
                          <p className="text-base text-[#667085]">
                            Minimum hours of electricity per day
                          </p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {listing.electricityHours ? `${listing.electricityHours}Hrs` : "--"}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Water available</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {yesNo(listing.waterAvailable)}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Source of water</p>
                          <div className="mt-3 flex flex-wrap gap-6">
                            {listing.waterSources.length === 0 && (
                              <span className="text-[16px] font-medium text-[#101828]">--</span>
                            )}
                            {listing.waterSources.map((item) => (
                              <span
                                key={item}
                                className="inline-flex items-center gap-2 text-[16px] font-medium text-[#101828]"
                              >
                                <img
                                  src={waterIcon}
                                  alt=""
                                  aria-hidden="true"
                                  className="h-4 w-4 object-contain"
                                />
                                {item}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Security</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {yesNo(listing.security)}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">POP</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {yesNo(listing.pop)}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Other Features</p>
                          <div className="mt-3 space-y-3">
                            {listing.customFeatures.length === 0 && (
                              <p className="text-[16px] font-medium text-[#101828]">--</p>
                            )}
                            {listing.customFeatures.map((feature) => (
                              <div
                                key={feature}
                                className="flex items-center gap-2 text-[16px] font-medium text-[#101828]"
                              >
                                <img
                                  src={featureIcon}
                                  alt=""
                                  aria-hidden="true"
                                  className="h-4 w-4 object-contain"
                                />
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-10 h-px w-full bg-[#EAECF0]" />

                    <div className="mt-10">
                      <h4 className="text-[20px] font-medium text-[#101828]">
                        Listing rules & preferences
                      </h4>

                      <div className="mt-10 grid grid-cols-2 gap-y-10">
                        <div>
                          <p className="text-base text-[#667085]">Marital Preference</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {listOrDash(listing.maritalPreference)}
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Age Preference</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {listOrDash(listing.agePreference)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-10">
                        <p className="text-base text-[#667085]">Employment Preference</p>
                        <div className="mt-3 flex flex-wrap gap-6">
                          {listing.employmentPreference.length === 0 && (
                            <span className="text-[16px] font-medium text-[#101828]">--</span>
                          )}
                          {listing.employmentPreference.map((item) => (
                            <span
                              key={item}
                              className="inline-flex items-center gap-2 text-[16px] font-medium text-[#101828]"
                            >
                              <img
                                src={workIcon}
                                alt=""
                                aria-hidden="true"
                                className="h-4 w-4 object-contain"
                              />
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-10">
                        <p className="text-base text-[#667085]">Rules</p>
                        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-4">
                          {[...listing.otherRules, ...listing.customRules].length === 0 && (
                            <span className="text-[16px] font-medium text-[#101828]">--</span>
                          )}
                          {[...listing.otherRules, ...listing.customRules].map((rule) => (
                            <span
                              key={rule}
                              className="inline-flex items-center gap-2 text-[16px] font-medium text-[#101828]"
                            >
                              <img
                                src={ruleIcon}
                                alt=""
                                aria-hidden="true"
                                className="h-4 w-4 object-contain"
                              />
                              {rule}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  <aside className="h-fit overflow-hidden rounded-[24px] border border-[#D0D5DD] bg-[#F9FAFB]">
                    <div className="border-b border-[#EAECF0] p-4">
                      <div
                        className="grid overflow-hidden rounded-xl border border-[#D0D5DD] bg-white"
                        style={{ gridTemplateColumns: `repeat(${Math.max(periods.length, 1)}, minmax(0, 1fr))` }}
                      >
                        {periods.length === 0 && (
                          <span className="flex h-11 items-center justify-center text-sm text-[#667085]">
                            No pricing set
                          </span>
                        )}
                        {periods.map((period, index) => {
                          const isActive = payment?.label === period.label;

                          return (
                            <button
                              key={period.label}
                              type="button"
                              onClick={() => setActivePaymentTab(period.label)}
                              className={`h-11 text-sm font-medium ${
                                isActive
                                  ? "bg-[#F2F4F7] text-[#344054]"
                                  : "text-[#344054]"
                              } ${index !== periods.length - 1 ? "border-r border-[#D0D5DD]" : ""}`}
                            >
                              {period.label}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="p-4">
                      <h4 className="text-[18px] font-medium text-[#101828]">
                        Payment
                      </h4>

                      <div className="mt-6 space-y-5">
                        <div className="flex items-center justify-between gap-4">
                          <span className="text-base text-[#667085]">Rent</span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            {formatNaira(payment ? listing[payment.rent] : 0)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="text-base text-[#667085]">Service Charge</span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            {formatNaira(payment ? listing[payment.service] : 0)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="text-base text-[#667085]">Security Fee</span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            {formatNaira(payment ? listing[payment.deposit] : 0)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex items-center gap-1.5 text-base text-[#667085]">
                            Legal Fee
                            <img
                              src={infoIcon}
                              alt=""
                              aria-hidden="true"
                              className="h-4 w-4 object-contain"
                            />
                          </span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            {formatNaira(listing.legalFee)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex items-center gap-1.5 text-base text-[#667085]">
                            Agency Fee
                            <img
                              src={infoIcon}
                              alt=""
                              aria-hidden="true"
                              className="h-4 w-4 object-contain"
                            />
                          </span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            {formatNaira(listing.agencyFee)}
                          </span>
                        </div>
                      </div>

                      <div className="my-6 h-px w-full bg-[#EAECF0]" />

                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[18px] font-medium text-[#344054]">
                          Total
                        </span>
                        <span className="text-[18px] font-semibold text-[#101828]">
                          {formatNaira(
                            (payment
                              ? listing[payment.rent] +
                                listing[payment.service] +
                                listing[payment.deposit]
                              : 0) +
                              listing.legalFee +
                              listing.agencyFee
                          )}
                        </span>
                      </div>

                      <div className="my-6 h-px w-full bg-[#EAECF0]" />

                      <div>
                        <p className="text-base text-[#667085]">
                          Period Rent Starts after Payment
                        </p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          {listing.rentStartDays != null
                            ? `${listing.rentStartDays} day${listing.rentStartDays === 1 ? "" : "s"}`
                            : "--"}
                        </p>
                      </div>

                      <div className="my-6 h-px w-full bg-[#EAECF0]" />

                      <div>
                        <h4 className="text-[18px] font-medium text-[#101828]">
                          Availability
                        </h4>

                        <div className="mt-6">
                          <p className="text-base text-[#667085]">
                            Listing Start Availability
                          </p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            {listing.availableFrom
                              ? new Date(listing.availableFrom).toLocaleDateString("en-GB", { timeZone: "UTC" })
                              : "--"}
                          </p>
                        </div>

                        <div className="mt-6">
                          <p className="text-base text-[#667085]">
                            Days Available for Viewing
                          </p>

                          <div className="mt-4 grid grid-cols-6 gap-2">
                            {listing.viewingDays.length === 0 && (
                              <span className="col-span-6 text-sm text-[#667085]">--</span>
                            )}
                            {listing.viewingDays.map((day) => (
                              <span
                                key={day}
                                className="inline-flex h-9 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white text-sm font-medium text-[#344054]"
                              >
                                {DAY_ABBR[day] ?? day}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </aside>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <ListingActionModal
        open={activeModal === "approve"}
        title="Approve listing"
        description="You are about approving this listing, do you wish to proceed?"
        confirmText={updateStatus.isPending ? "Approving…" : "Proceed to approve"}
        confirmDisabled={updateStatus.isPending}
        onClose={handleCloseModal}
        onConfirm={handleProceedToApprove}
        confirmButtonClassName="bg-[#4F46E5] text-white hover:opacity-90"
        icon={infoIcon}
        iconAlt="Approve listing"
      />

      <ListingActionModal
        open={activeModal === "suspend"}
        title="Suspend listing"
        description="Please proceed to state the reason for the suspension of property"
        confirmText={updateStatus.isPending ? "Suspending…" : "Suspend listing"}
        onClose={handleCloseModal}
        onConfirm={handleProceedToSuspend}
        confirmButtonClassName="bg-[#4F46E5] text-white hover:opacity-90"
        showListingSummary
        listingTitle={listing.title}
        listingLocation={listingLocation(listing)}
        listingPrice={headline}
        listingBillingCycle={headlineCycle}
        listingUnitType={unitTypeLabel(listing.unitType)}
        locationIcon={locationIcon}
        showTextarea
        textareaLabel="Reason for suspending listing"
        textareaPlaceholder=""
        textareaValue={suspendReason}
        onTextareaChange={setSuspendReason}
        textareaRequired
        confirmDisabled={!suspendReason.trim() || updateStatus.isPending}
        contentWrapperClassName="border-t border-[#EAECF0] bg-[#F9FAFB] px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-4"
        summaryCardClassName="rounded-[20px] bg-white p-5"
        textareaClassName="mt-3 h-[180px] w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-[#F2F4F7] px-5 py-5 text-[16px] leading-10 text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#BDB4FE]"
      />

      <ListingActionModal
        open={activeModal === "reinstate"}
        title="Reinstate listing"
        description="Please input a reinstate message then proceed to click the proceed to reinstate button to confirm action."
        confirmText={updateStatus.isPending ? "Reinstating…" : "Proceed to reinstate"}
        onClose={handleCloseModal}
        onConfirm={handleProceedToReinstate}
        confirmButtonClassName="bg-[#4F46E5] text-white hover:opacity-90"
        showTextarea
        textareaLabel="Reason for reinstating listing"
        textareaPlaceholder=""
        textareaValue={reinstateReason}
        onTextareaChange={setReinstateReason}
        textareaRequired
        confirmDisabled={!reinstateReason.trim() || updateStatus.isPending}
        contentWrapperClassName="border-t border-[#EAECF0] bg-[#F9FAFB] px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-4"
        summaryCardClassName="rounded-[20px] bg-white p-5"
        textareaClassName="mt-3 h-[180px] w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-[#F2F4F7] px-5 py-5 text-[16px] leading-10 text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#BDB4FE]"
      />
    </>
  );
};

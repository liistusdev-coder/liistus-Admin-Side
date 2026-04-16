import React, { useEffect, useMemo, useState } from "react";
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
import thumbnailHouse from "../../assets/images/thumbnail-house.jpg";
import mainHouse from "../../assets/images/house-2.jpg";
import galleryOne from "../../assets/images/img-2.jpg";
import galleryTwo from "../../assets/images/img-3.jpg";
import galleryThree from "../../assets/images/img-4.jpg";
import galleryFour from "../../assets/images/img-5.jpg";
import { LISTINGS } from "./listingsdata";
import type { ListingStatus } from "./components/ListingsCard";
import { ListingActionModal } from "./components/ListingsActionModal";
import locationIcon from "../../components/icons/location.svg";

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
  pending: "Awaiting approval",
  approved: "Approved",
  rented: "Rented",
  suspended: "Suspended",
};

const STATUS_STYLE: Record<ListingStatus, string> = {
  pending: "bg-[#FFFAEB] text-[#B54708]",
  approved: "bg-[#ECFDF3] text-[#039855]",
  rented: "bg-[#EEF4FF] text-[#3538CD]",
  suspended: "bg-[#FEF3F2] text-[#D92D20]",
};

const GALLERY_IMAGES = [
  mainHouse,
  galleryOne,
  galleryTwo,
  galleryThree,
  galleryFour,
];

const PAYMENT_TABS = ["Annually", "Bi-annually", "Monthly"] as const;
const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Sat"];
const WATER_SOURCES = ["Well water", "Borehole", "Compound Tap"];
const EMPLOYMENT_PREFERENCES = ["9 to 5 workers", "Business owner"];
const RULES = [
  "No smoking",
  "No pets",
  "No parties or events",
  "No loud music after 10pm",
  "No illegal activities",
  "Must be home before 10pm",
  "Replacement charge if you lose access key",
  "No structural changes without landlord's permission",
];

export const ListingDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();

  const listingFromData = useMemo(
    () => LISTINGS.find((item) => item.id === id),
    [id]
  );

  const [status, setStatus] = useState<ListingStatus>(
    listingFromData?.status ?? "pending"
  );
  const [activeImage, setActiveImage] = useState<string | null>(null);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);
  const [activePaymentTab, setActivePaymentTab] =
    useState<(typeof PAYMENT_TABS)[number]>("Bi-annually");

  const [activeModal, setActiveModal] = useState<
    "approve" | "suspend" | "reinstate" | null
  >(null);
  const [suspendReason, setSuspendReason] = useState("");
  const [savedSuspendReason, setSavedSuspendReason] = useState("");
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

  if (!listingFromData) {
    return (
      <div className="px-4 py-8 sm:px-8 lg:px-14">
        <div className="rounded-2xl border border-[#EAECF0] bg-white p-6">
          <p className="text-sm text-[#667085]">Listing not found.</p>
        </div>
      </div>
    );
  }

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

  const approvedDateLabel = hasApprovalHistory ? "03 July, 2025" : "--";
  const approvedTimeLabel = hasApprovalHistory ? "09:20am" : "";
  const approvedByLabel = hasApprovalHistory ? "Gbenga Johnson" : "--";

  const suspendedDateLabel = isSuspended ? "03 July, 2025" : "--";
  const suspendedTimeLabel = isSuspended ? "09:20am" : "";
  const suspendedByLabel = isSuspended ? "Gbenga Johnson" : "--";

  const rentedByLabel = isRented ? "Bagne Johnson" : "--";
  const rentedDateLabel = isRented ? "03 July, 2025" : "--";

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

  const handleProceedToApprove = () => {
    setStatus("approved");
    setActiveModal(null);
  };

  const handleProceedToSuspend = () => {
    if (!suspendReason.trim()) return;

    setSavedSuspendReason(suspendReason);
    setStatus("suspended");
    setActiveModal(null);
    setSuspendReason("");
  };

  const handleProceedToReinstate = () => {
    if (!reinstateReason.trim()) return;

    setStatus("approved");
    setActiveModal(null);
    setReinstateReason("");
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
                      Rukayya Danjuma
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <span className="text-base text-[#667085]">Date submitted</span>

                    <div className="flex shrink-0 items-baseline gap-1 whitespace-nowrap">
                      <span className="text-base font-medium text-[#101828]">
                        03 July, 2025
                      </span>
                      <span className="text-xs text-[#98A2B3]">• 09:20am</span>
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
                    <img
                      src={thumbnailHouse}
                      alt="Listing thumbnail"
                      className="h-full w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => setActiveImage(thumbnailHouse)}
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
                  <img
                    src={activeImage ?? GALLERY_IMAGES[0]}
                    alt={listingFromData.title}
                    className="h-[380px] w-full object-cover"
                  />
                </div>

                <div className="w-full">
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:hidden">
                    {GALLERY_IMAGES.map((image, index) => {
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
                      {GALLERY_IMAGES.map((image, index) => {
                        const isActive = activeImage === image;
                        const isHovered = hoveredImage === image;
                        const isLast = index === GALLERY_IMAGES.length - 1;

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
                        Sayo's Villa
                      </h3>
                    </div>

                    <div className="mt-10">
                      <p className="text-base text-[#667085]">Description</p>
                      <p className="mt-3 max-w-[560px] text-[16px] leading-8 text-[#101828]">
                        A cushy, unfurnished entire 2 bedroom apartment with
                        friendly neighbourhood and close proximity to the road.
                      </p>
                    </div>

                    <div className="mt-10">
                      <p className="text-base text-[#667085]">Location</p>
                      <p className="mt-3 text-[16px] font-medium text-[#101828]">
                        12 Salvation Rd, Opebi, Ikeja, Lagos State
                      </p>

                      <button
                        type="button"
                        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-[#4F46E5]"
                      >
                        <img
                          src={mapIcon}
                          alt=""
                          aria-hidden="true"
                          className="h-4 w-4 object-contain"
                        />
                        View on map
                      </button>
                    </div>

                    <div className="mt-10">
                      <p className="text-base text-[#667085]">Landmark</p>
                      <p className="mt-3 text-[16px] font-medium text-[#101828]">
                        Spar
                      </p>
                    </div>

                    <div className="mt-10 grid grid-cols-3 gap-6">
                      <div>
                        <p className="text-base text-[#667085]">Locality</p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          Opebi
                        </p>
                      </div>

                      <div>
                        <p className="text-base text-[#667085]">Area</p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          Ikeja
                        </p>
                      </div>

                      <div>
                        <p className="text-base text-[#667085]">State</p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          Lagos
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
                          <p className="text-base text-[#667085]">Listing Status</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            Unfurnished
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Listing Type</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            Entire Unit
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Bedrooms</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            2
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Toilets</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            5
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
                            20Hrs
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Water treatment</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            Yes
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Source of water</p>
                          <div className="mt-3 flex flex-wrap gap-6">
                            {WATER_SOURCES.map((item) => (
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
                            Yes
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">POP</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            Yes
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Other Features</p>
                          <div className="mt-3 space-y-3">
                            <div className="inline-flex items-center gap-2 text-[16px] font-medium text-[#101828]">
                              <img
                                src={featureIcon}
                                alt=""
                                aria-hidden="true"
                                className="h-4 w-4 object-contain"
                              />
                              Swimming pool
                            </div>
                            <div className="block" />
                            <div className="inline-flex items-center gap-2 text-[16px] font-medium text-[#101828]">
                              <img
                                src={featureIcon}
                                alt=""
                                aria-hidden="true"
                                className="h-4 w-4 object-contain"
                              />
                              Serene environment
                            </div>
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
                            Engaged & Married
                          </p>
                        </div>

                        <div>
                          <p className="text-base text-[#667085]">Age Preference</p>
                          <p className="mt-3 text-[16px] font-medium text-[#101828]">
                            25 to 64
                          </p>
                        </div>
                      </div>

                      <div className="mt-10">
                        <p className="text-base text-[#667085]">Employment Preference</p>
                        <div className="mt-3 flex flex-wrap gap-6">
                          {EMPLOYMENT_PREFERENCES.map((item) => (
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
                          {RULES.map((rule) => (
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
                      <div className="grid grid-cols-3 overflow-hidden rounded-xl border border-[#D0D5DD] bg-white">
                        {PAYMENT_TABS.map((tab) => {
                          const isActive = activePaymentTab === tab;

                          return (
                            <button
                              key={tab}
                              type="button"
                              onClick={() => setActivePaymentTab(tab)}
                              className={`h-11 text-sm font-medium ${
                                isActive
                                  ? "bg-[#F2F4F7] text-[#344054]"
                                  : "text-[#344054]"
                              } ${tab !== PAYMENT_TABS[2] ? "border-r border-[#D0D5DD]" : ""}`}
                            >
                              {tab}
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
                            ₦1,200,000
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="text-base text-[#667085]">Rent Charge</span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            ₦0
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="text-base text-[#667085]">Security Fee</span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            ₦180,000
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          <span className="inline-flex items-center gap-1.5 text-base text-[#667085]">
                            Agent/Legal Fee
                            <img
                              src={infoIcon}
                              alt=""
                              aria-hidden="true"
                              className="h-4 w-4 object-contain"
                            />
                          </span>
                          <span className="text-[16px] font-semibold text-[#101828]">
                            ₦150,000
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
                            ₦100,000
                          </span>
                        </div>
                      </div>

                      <div className="my-6 h-px w-full bg-[#EAECF0]" />

                      <div className="flex items-center justify-between gap-4">
                        <span className="text-[18px] font-medium text-[#344054]">
                          Total
                        </span>
                        <span className="text-[18px] font-semibold text-[#101828]">
                          ₦1,630,000
                        </span>
                      </div>

                      <div className="my-6 h-px w-full bg-[#EAECF0]" />

                      <div>
                        <p className="text-base text-[#667085]">
                          Period Rent Starts after Payment
                        </p>
                        <p className="mt-3 text-[16px] font-medium text-[#101828]">
                          2 days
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
                            09/11/2025
                          </p>
                        </div>

                        <div className="mt-6">
                          <p className="text-base text-[#667085]">
                            Days Available for Viewing
                          </p>

                          <div className="mt-4 grid grid-cols-6 gap-2">
                            {DAYS.map((day) => (
                              <span
                                key={day}
                                className="inline-flex h-9 items-center justify-center rounded-lg border border-[#D0D5DD] bg-white text-sm font-medium text-[#344054]"
                              >
                                {day}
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
        confirmText="Proceed to approve"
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
        confirmText="Suspend listing"
        onClose={handleCloseModal}
        onConfirm={handleProceedToSuspend}
        confirmButtonClassName="bg-[#4F46E5] text-white hover:opacity-90"
        showListingSummary
        listingTitle={listingFromData.title}
        listingLocation={listingFromData.location}
        listingPrice={listingFromData.price}
        listingBillingCycle={listingFromData.billingCycle}
        listingUnitType={listingFromData.unitType}
        locationIcon={locationIcon}
        showTextarea
        textareaLabel="Reason for suspending listing"
        textareaPlaceholder=""
        textareaValue={suspendReason}
        onTextareaChange={setSuspendReason}
        textareaRequired
        confirmDisabled={!suspendReason.trim()}
        contentWrapperClassName="border-t border-[#EAECF0] bg-[#F9FAFB] px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-4"
        summaryCardClassName="rounded-[20px] bg-white p-5"
        textareaClassName="mt-3 h-[180px] w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-[#F2F4F7] px-5 py-5 text-[16px] leading-10 text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#BDB4FE]"
      />

      <ListingActionModal
        open={activeModal === "reinstate"}
        title="Reinstate listing"
        description="Please input a reinstate message then proceed to click the proceed to reinstate button to confirm action."
        confirmText="Proceed to reinstate"
        onClose={handleCloseModal}
        onConfirm={handleProceedToReinstate}
        confirmButtonClassName="bg-[#4F46E5] text-white hover:opacity-90"
        showTextarea
        textareaLabel="Reason for reinstating listing"
        textareaPlaceholder=""
        textareaValue={reinstateReason}
        onTextareaChange={setReinstateReason}
        textareaRequired
        confirmDisabled={!reinstateReason.trim()}
        contentWrapperClassName="border-t border-[#EAECF0] bg-[#F9FAFB] px-4 pb-4 pt-4 sm:px-5 sm:pb-5 sm:pt-4"
        summaryCardClassName="rounded-[20px] bg-white p-5"
        textareaClassName="mt-3 h-[180px] w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-[#F2F4F7] px-5 py-5 text-[16px] leading-10 text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#BDB4FE]"
      />
    </>
  );
};

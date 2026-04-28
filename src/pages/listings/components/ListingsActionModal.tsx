import React from "react";

type ListingActionModalProps = {
  open: boolean;
  title: string;
  description: string;
  confirmText: string;
  onClose: () => void;
  onConfirm: () => void;
  confirmButtonClassName?: string;

  icon?: string;
  iconAlt?: string;

  showListingSummary?: boolean;
  listingTitle?: string;
  listingLocation?: string;
  listingPrice?: string;
  listingBillingCycle?: string;
  listingUnitType?: string;
  locationIcon?: string;

  showTextarea?: boolean;
  textareaLabel?: string;
  textareaPlaceholder?: string;
  textareaValue?: string;
  onTextareaChange?: (value: string) => void;
  textareaRequired?: boolean;
  confirmDisabled?: boolean;

  contentWrapperClassName?: string;
  summaryCardClassName?: string;
  textareaClassName?: string;
};

export const ListingActionModal: React.FC<ListingActionModalProps> = ({
  open,
  title,
  description,
  confirmText,
  onClose,
  onConfirm,
  confirmButtonClassName = "bg-[#4F46E5] text-white hover:opacity-90",
  icon,
  iconAlt = "",
  showListingSummary = false,
  listingTitle,
  listingLocation,
  listingPrice,
  listingBillingCycle,
  listingUnitType,
  locationIcon,
  showTextarea = false,
  textareaLabel,
  textareaPlaceholder = "Enter reason",
  textareaValue = "",
  onTextareaChange,
  textareaRequired = false,
  confirmDisabled = false,
  contentWrapperClassName = "px-6 pb-7 pt-2 sm:px-7 sm:pb-8 sm:pt-2",
  summaryCardClassName = "rounded-[20px]-[#EAECF0] bg-white p-5",
  textareaClassName = "mt-3 h-[180px] w-full resize-none rounded-[16px] border border-[#D0D5DD] bg-[#F9FAFB] px-4 py-4 text-[16px] text-[#101828] outline-none placeholder:text-[#98A2B3] focus:border-[#BDB4FE]",
}) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/45 px-4 backdrop-blur-[2px]">
      <div className="w-full max-w-[640px] rounded-[24px] bg-white shadow-[0_24px_64px_rgba(16,24,40,0.18)] overflow-hidden">
        <div className="px-6 pt-7 pb-4 sm:px-7 sm:pt-8 sm:pb-5">
          {icon && (
            <div className="mb-6 flex items-center justify-start">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F2F4F7]">
                <img src={icon} alt={iconAlt} className="h-7 w-7" />
              </div>
            </div>
          )}

          <h2 className="text-[32px] font-medium leading-[40px] tracking-[-0.02em] text-[#101828]">
            {title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#667085]">
            {description}
          </p>
        </div>

        <div className={contentWrapperClassName}>
          <div className={summaryCardClassName}>
            {showListingSummary && (
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-[20px] font-medium text-[#101828]">
                    {listingTitle}
                  </h3>

                  <div className="mt-2 inline-flex items-center gap-2 text-sm text-[#4F46E5]">
                    {locationIcon && (
                      <img
                        src={locationIcon}
                        alt=""
                        aria-hidden="true"
                        className="h-4 w-4 object-contain"
                      />
                    )}
                    <span>{listingLocation}</span>
                  </div>

                  <div className="mt-2 text-[16px] font-semibold text-[#101828]">
                    {listingPrice}
                    <span className="ml-1 text-sm font-normal text-[#667085]">
                      / {listingBillingCycle}
                    </span>
                  </div>
                </div>

                {listingUnitType && (
                  <span className="inline-flex shrink-0 rounded-full bg-[#F2F4F7] px-3 py-1 text-xs font-medium text-[#667085]">
                    {listingUnitType}
                  </span>
                )}
              </div>
            )}

            {showTextarea && (
              <div className={showListingSummary ? "mt-8" : ""}>
                <label className="text-base text-[#344054]">
                  {textareaLabel}{" "}
                  {textareaRequired && <span className="text-[#F04438]">*</span>}
                </label>

                <textarea
                  value={textareaValue}
                  onChange={(e) => onTextareaChange?.(e.target.value)}
                  placeholder={textareaPlaceholder}
                  className={textareaClassName}
                />
              </div>
            )}

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={onClose}
                className="h-12 rounded-[12px] border border-[#D0D5DD] bg-white px-4 text-sm font-semibold text-[#344054] transition-colors hover:bg-gray-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={onConfirm}
                disabled={confirmDisabled}
                className={`h-12 rounded-[12px] px-4 text-sm font-semibold transition-opacity disabled:cursor-not-allowed disabled:opacity-50 ${confirmButtonClassName}`}
              >
                {confirmText}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
import React, { useState } from "react";
import calendarIcon from "../../../components/icons/calendar.svg";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { createPortal } from "react-dom";
import { useAnchoredPanel } from "../../../components/common/useAnchoredPanel";

type RangeKey = "12m" | "30d" | "7d" | "24h";

type ListingsTopControlsProps = {
  onRangeChange?: (range: RangeKey) => void;
  onSelectDate?: (date: Date | undefined) => void;
  defaultRange?: RangeKey;
};

const RANGES: { key: RangeKey; label: string }[] = [
  { key: "12m", label: "12 months" },
  { key: "30d", label: "30 days" },
  { key: "7d", label: "7 days" },
  { key: "24h", label: "24 hours" },
];

export const ListingsTopControls: React.FC<ListingsTopControlsProps> = ({
  onRangeChange,
  onSelectDate,
  defaultRange = "12m",
}) => {
  const [activeRange, setActiveRange] = useState<RangeKey>(defaultRange);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [showCalendar, setShowCalendar] = useState(false);

  const handleRangeClick = (range: RangeKey) => {
    setActiveRange(range);
    onRangeChange?.(range);
  };

  const handleDateChange = (date: Date | undefined) => {
    setSelectedDate(date);
    onSelectDate?.(date);
    setShowCalendar(false);
  };

  const formatDate = (date: Date | undefined) => {
    if (!date) return "Select date";
    return date.toLocaleDateString("en-NG", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  const { triggerRef, panelRef, position } = useAnchoredPanel({
    open: showCalendar,
    onDismiss: () => setShowCalendar(false),
    desiredHeight: 380,
    maxHeight: 380,
    minWidth: 320,
  });

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="grid w-full grid-cols-2 overflow-hidden rounded-xl border border-[#D0D5DD] bg-white sm:inline-flex sm:w-fit sm:flex-wrap">
        {RANGES.map((item, index) => {
          const isActive = item.key === activeRange;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleRangeClick(item.key)}
              className={[
                "h-11 px-3 text-sm font-medium transition-colors sm:px-4",
                index % 2 === 1 ? "border-l border-[#D0D5DD]" : "",
                index !== 0 ? "sm:border-l sm:border-[#D0D5DD]" : "",
                index >= 2 ? "border-t border-[#D0D5DD] sm:border-t-0" : "",
                isActive
                  ? "bg-[#F9FAFB] text-[#344054]"
                  : "bg-white text-[#667085] hover:bg-[#F9FAFB] hover:text-[#344054]",
              ].join(" ")}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <button
        ref={triggerRef}
        type="button"
        onClick={() => setShowCalendar((v) => !v)}
        className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F9FAFB] sm:w-auto sm:self-auto"
      >
        <img
          src={calendarIcon}
          alt=""
          aria-hidden="true"
          className="h-4 w-4 object-contain"
        />
        {formatDate(selectedDate)}
      </button>

      {showCalendar &&
        position &&
        createPortal(
          <div
            ref={panelRef}
            className="admin-calendar fixed z-[9999] overflow-y-auto overscroll-contain rounded-2xl border border-[#EAECF0] bg-white p-2 shadow-lg sm:p-3"
            style={{
              top: position.top,
              bottom: position.bottom,
              left: position.left,
              width: position.width,
              maxHeight: position.maxHeight,
            }}
          >
            <DayPicker
              mode="single"
              selected={selectedDate}
              onSelect={handleDateChange}
              disabled={{ after: new Date() }}
            />
          </div>,
          document.body
        )}
    </div>
  );
};

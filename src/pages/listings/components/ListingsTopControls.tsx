import React, { useRef, useState, useEffect } from "react";
import calendarIcon from "../../../components/icons/calendar.svg";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { createPortal } from "react-dom";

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
  const [calendarPos, setCalendarPos] = useState<{ top: number; left?: number; right?: number }>({ top: 0, right: 0 });
  const buttonRef = useRef<HTMLButtonElement>(null);
  const calendarPortalRef = useRef<HTMLDivElement>(null);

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

  const updateCalendarPos = () => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const calendarWidth = 350;
      const isMobile = window.innerWidth < 1280;
      if (isMobile) {
        const centeredLeft = rect.left + rect.width / 2 - calendarWidth / 2;
        const clampedLeft = Math.max(8, Math.min(centeredLeft + 110, window.innerWidth - calendarWidth - 8));
        setCalendarPos({ top: rect.bottom + 8, left: clampedLeft, right: undefined });
      } else {
        setCalendarPos({ top: rect.bottom + 8, right: window.innerWidth - rect.right, left: undefined });
      }
    }
  };

  // Recalculate position on open, scroll and resize
  useEffect(() => {
    if (showCalendar) {
      updateCalendarPos();
      window.addEventListener("scroll", updateCalendarPos, true);
      window.addEventListener("resize", updateCalendarPos);
    }
    return () => {
      window.removeEventListener("scroll", updateCalendarPos, true);
      window.removeEventListener("resize", updateCalendarPos);
    };
  }, [showCalendar]);

  // Close calendar when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      const target = event.target as Node;
      const clickedButton = buttonRef.current?.contains(target);
      const clickedPortal = calendarPortalRef.current?.contains(target);
      if (!clickedButton && !clickedPortal) {
        setShowCalendar(false);
      }
    }
    if (showCalendar) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showCalendar]);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="inline-flex w-fit flex-wrap items-center overflow-hidden rounded-xl border border-[#D0D5DD] bg-white">
        {RANGES.map((item, index) => {
          const isActive = item.key === activeRange;

          return (
            <button
              key={item.key}
              type="button"
              onClick={() => handleRangeClick(item.key)}
              className={[
                "h-11 px-4 text-sm font-medium transition-colors",
                index !== 0 ? "border-l border-[#D0D5DD]" : "",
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
        ref={buttonRef}
        type="button"
        onClick={() => setShowCalendar((v) => !v)}
        className="inline-flex h-11 items-center gap-2 self-start rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F9FAFB]"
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
        createPortal(
          <div
            ref={calendarPortalRef}
            className="fixed z-[9999] rounded-2xl border border-[#EAECF0] bg-white shadow-lg p-3"
            style={{
              top: calendarPos.top,
              ...(calendarPos.left !== undefined ? { left: calendarPos.left } : { right: calendarPos.right }),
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
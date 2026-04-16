import React, { useRef, useState } from "react";
import { CalendarDays } from "lucide-react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

type RangeKey = "12m" | "30d" | "7d" | "24h";

type ListingsTopControlsProps = {
  onRangeChange?: (range: RangeKey) => void;
  onSelectDate?: (date: Date | null) => void;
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
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isPickerOpen, setIsPickerOpen] = useState(false);
  const pickerRef = useRef<DatePicker | null>(null);

  const handleRangeClick = (range: RangeKey) => {
    setActiveRange(range);
    onRangeChange?.(range);
  };

  const handleDateChange = (date: Date | null) => {
    setSelectedDate(date);
    onSelectDate?.(date);
    setIsPickerOpen(false);
  };

  const formatDate = (date: Date | null) => {
    if (!date) return "Select date";
    return date.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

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

      <div className="relative">
        <button
          type="button"
          onClick={() => setIsPickerOpen((prev) => !prev)}
          className="inline-flex h-11 items-center gap-2 self-start rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054] transition-colors hover:bg-[#F9FAFB]"
        >
          <CalendarDays className="h-4 w-4 text-[#667085]" />
          {formatDate(selectedDate)}
        </button>

        {isPickerOpen && (
          <div className="absolute right-0 z-50 mt-2">
            <DatePicker
              ref={pickerRef}
              selected={selectedDate}
              onChange={handleDateChange}
              inline
              maxDate={new Date()}
            />
          </div>
        )}
      </div>
    </div>
  );
};
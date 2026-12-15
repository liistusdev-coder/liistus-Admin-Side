import { useMemo, useState } from "react";
import eyeIcon from "../../../components/icons/eye.svg";
import walletIcon from "../../../components/icons/wallet-02.svg";
import calendarIcon from "../../../components/icons/calendar.svg";
import { useDemoUiStore } from "../../../stores/demo-ui-store";
import { TrendIndicator } from "../../../components/common/TrendIndicator";
import { Button } from "../../../components/common/Button";
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";
import { createPortal } from "react-dom";
import { useAnchoredPanel } from "../../../components/common/useAnchoredPanel";

type TransactionsSummaryCardProps = {
  label?: string;
  amount?: number;
  decimals?: number;
  changePercent?: number;
  onSelectDate?: (date: Date | undefined) => void;
};

function formatNairaInt(n: number) {
  return Math.floor(n).toLocaleString("en-NG");
}

export const TransactionsSummaryCard: React.FC<TransactionsSummaryCardProps> = ({
  label = "TOTAL AMOUNT GENERATED",
  amount = 984_894_234,
  decimals = 2,
  changePercent = 65.7,
  onSelectDate,
}) => {
  const [hidden, setHidden] = useState(false);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const realDataIsEmpty = amount <= 0;
  const isEmpty = emptyStateMode ?? realDataIsEmpty;

  const displayAmount = isEmpty ? 0 : amount;
  const displayDecimals = isEmpty ? 0 : decimals;
  const displayChangePercent = isEmpty ? 0 : changePercent;

  const main = useMemo(() => formatNairaInt(displayAmount), [displayAmount]);
  const dec = String(displayDecimals).padStart(2, "0");

  const { triggerRef, panelRef, position } = useAnchoredPanel({
    open: showCalendar,
    onDismiss: () => setShowCalendar(false),
    desiredHeight: 380,
    maxHeight: 380,
    minWidth: 320,
  });

  const topoPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='160'%3E%3Cpath d='M-50,120 C50,100 100,140 200,110 C300,80 350,130 450,100 C550,70 600,120 700,90 C800,60 850,110 950,80' fill='none' stroke='%23ffffff08' stroke-width='18'/%3E%3Cpath d='M-50,100 C30,75 120,115 220,85 C320,55 370,105 470,75 C570,45 620,95 720,65 C820,35 870,85 970,55' fill='none' stroke='%23ffffff07' stroke-width='16'/%3E%3Cpath d='M-50,80 C40,55 110,90 210,65 C310,40 380,85 480,55 C580,25 630,75 730,45 C830,15 880,60 980,30' fill='none' stroke='%23ffffff09' stroke-width='14'/%3E%3Cpath d='M-50,140 C70,120 130,155 230,130 C330,105 390,145 490,120 C590,95 650,135 750,110 C850,85 900,125 1000,100' fill='none' stroke='%23ffffff06' stroke-width='20'/%3E%3Cpath d='M-50,60 C60,40 140,70 240,45 C340,20 400,65 500,35 C600,5 660,55 760,25 C860,-5 910,40 1010,10' fill='none' stroke='%23ffffff08' stroke-width='12'/%3E%3Cpath d='M-50,155 C80,138 150,165 250,145 C350,125 410,158 510,138 C610,118 670,150 770,130 C870,110 920,142 1020,122' fill='none' stroke='%23ffffff05' stroke-width='22'/%3E%3Cpath d='M-50,35 C70,18 150,48 250,22 C350,-4 410,42 510,12 C610,-18 670,32 770,2 C870,-28 920,18 1020,-12' fill='none' stroke='%23ffffff07' stroke-width='10'/%3E%3Cpath d='M100,160 C150,130 180,155 250,125 C320,95 360,140 440,108 C520,76 570,125 660,95 C750,65 800,110 900,80' fill='none' stroke='%23ffffff06' stroke-width='15'/%3E%3C/svg%3E")`;

  return (
    <div
      className="relative flex min-h-[134px] w-full items-center overflow-hidden rounded-3xl border border-white/10"
      style={{ backgroundColor: "#0D0B35" }}
    >
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: topoPattern }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(80,60,180,0.14) 0%, transparent 70%)",
        }}
      />
      <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-black/10 via-transparent to-black/20" />

      <div className="relative z-10 flex w-full flex-col gap-6 px-6 py-6 sm:px-7 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-2 text-xs  uppercase tracking-[0.06em] text-white">
            <img
              src={walletIcon}
              alt=""
              aria-hidden="true"
              className="h-3.5 w-3.5 object-contain"
            />
            {label}
          </div>

          <div className="mb-3 flex items-center gap-3">
            <div className="flex items-end leading-none">
              <span className="text-3xl font-bold tracking-tight text-white">
                {hidden ? "₦•••,•••,•••" : `₦${main}`}
              </span>
              <span className="ml-1 text-xl font-normal text-white/50 pb-0.5">
                .{hidden ? "••" : dec}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setHidden((v) => !v)}
              className="text-white/40 transition-colors hover:text-white/80"
              aria-label={hidden ? "Show amount" : "Hide amount"}
            >
              <img
                src={eyeIcon}
                alt=""
                aria-hidden="true"
                className="h-4.5 w-4.5"
              />
            </button>
          </div>

          <div className="text-xs">
            <TrendIndicator
              value={`${displayChangePercent}%`}
              isNegative={isEmpty}
              size={13}
              className={isEmpty ? "text-[#F04438]" : "text-green-400"}
            />
          </div>
        </div>

        <div className="lg:pt-3">
          <Button
            ref={triggerRef}
            type="button"
            onClick={() => setShowCalendar((v) => !v)}
            color="tertiary"
            size="lg"
            leftIcon={
              <img
                src={calendarIcon}
                alt=""
                aria-hidden="true"
                className="h-4 w-4 object-contain"
              />
            }
            className="w-full justify-center border-none bg-white px-5 text-sm font-semibold text-[#344054] hover:bg-[#F9FAFB] lg:w-auto"
          >
            {selectedDate
              ? selectedDate.toLocaleDateString("en-NG", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })
              : "Select date"}
          </Button>
        </div>
      </div>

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
              onSelect={(date) => {
                setSelectedDate(date);
                setShowCalendar(false);
                onSelectDate?.(date);
              }}
              disabled={{ after: new Date() }}
            />
          </div>,
          document.body
        )}
    </div>
  );
};
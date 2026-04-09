import { useMemo, useState } from "react";
import eyeIcon from "../../../components/icons/eye.svg";
import walletIcon from "../../../components/icons/wallet-02.svg";
import { useDemoUiStore } from "../../../stores/demo-ui-store";

type WalletCardProps = {
  label?: string;
  amount?: number;
  decimals?: number;
  changePercent?: number;
};

function formatNairaInt(n: number) {
  return Math.floor(n).toLocaleString("en-NG");
}

export const WalletCard: React.FC<WalletCardProps> = ({
  label = "WALLET",
  amount = 198_567_320,
  decimals = 40,
  changePercent = 69.7,
}) => {
  const [hidden, setHidden] = useState(false);
  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const realDataIsEmpty = amount <= 0;
  const isEmpty = emptyStateMode ?? realDataIsEmpty;

  const displayAmount = isEmpty ? 0 : amount;
  const displayDecimals = isEmpty ? 0 : decimals;
  const displayChangePercent = isEmpty ? 0 : changePercent;

  const main = useMemo(() => formatNairaInt(displayAmount), [displayAmount]);
  const dec = String(displayDecimals).padStart(2, "0");

  const topoPattern = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='160'%3E%3Cpath d='M-50,120 C50,100 100,140 200,110 C300,80 350,130 450,100 C550,70 600,120 700,90 C800,60 850,110 950,80' fill='none' stroke='%23ffffff08' stroke-width='18'/%3E%3Cpath d='M-50,100 C30,75 120,115 220,85 C320,55 370,105 470,75 C570,45 620,95 720,65 C820,35 870,85 970,55' fill='none' stroke='%23ffffff07' stroke-width='16'/%3E%3Cpath d='M-50,80 C40,55 110,90 210,65 C310,40 380,85 480,55 C580,25 630,75 730,45 C830,15 880,60 980,30' fill='none' stroke='%23ffffff09' stroke-width='14'/%3E%3Cpath d='M-50,140 C70,120 130,155 230,130 C330,105 390,145 490,120 C590,95 650,135 750,110 C850,85 900,125 1000,100' fill='none' stroke='%23ffffff06' stroke-width='20'/%3E%3Cpath d='M-50,60 C60,40 140,70 240,45 C340,20 400,65 500,35 C600,5 660,55 760,25 C860,-5 910,40 1010,10' fill='none' stroke='%23ffffff08' stroke-width='12'/%3E%3Cpath d='M-50,155 C80,138 150,165 250,145 C350,125 410,158 510,138 C610,118 670,150 770,130 C870,110 920,142 1020,122' fill='none' stroke='%23ffffff05' stroke-width='22'/%3E%3Cpath d='M-50,35 C70,18 150,48 250,22 C350,-4 410,42 510,12 C610,-18 670,32 770,2 C870,-28 920,18 1020,-12' fill='none' stroke='%23ffffff07' stroke-width='10'/%3E%3Cpath d='M100,160 C150,130 180,155 250,125 C320,95 360,140 440,108 C520,76 570,125 660,95 C750,65 800,110 900,80' fill='none' stroke='%23ffffff06' stroke-width='15'/%3E%3C/svg%3E")`;

  return (
    <div
      className="relative w-full h-43.5 rounded-2xl overflow-hidden border border-white/10 flex items-center"
      style={{ backgroundColor: "#0D0B35" }}
    >
      {/* Topographic pattern */}
      <div
        className="absolute inset-0 pointer-events-none bg-cover bg-center"
        style={{ backgroundImage: topoPattern }}
      />

      {/* Radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 80% 50%, rgba(80,60,180,0.15) 0%, transparent 70%)",
        }}
      />

      {/* Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-linear-to-r from-black/10 via-transparent to-black/20" />

      {/* Content */}
      <div className="relative z-10 px-10 py-6">
        {/* Label */}
        <div className="flex items-center gap-2 text-white text-xs font-semibold uppercase tracking-[0.18em] mb-3">
          <img
            src={walletIcon}
            alt=""
            aria-hidden="true"
            className="h-3.5 w-3.5 object-contain"
          />
          {label}
        </div>

        {/* Amount + Eye */}
        <div className="flex items-center gap-3 mb-3">
          <div className="flex items-end leading-none">
            <span className="text-white text-3xl font-bold tracking-tight">
              {hidden ? "₦•••,•••,•••" : `₦${main}`}
            </span>
            <span className="ml-1 text-xl font-normal text-white/50 pb-0.5">
              .{hidden ? "••" : dec}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setHidden((v) => !v)}
            className="text-white/40 hover:text-white/80 transition-colors"
            aria-label={hidden ? "Show balance" : "Hide balance"}
          >
            <img src={eyeIcon} alt="" aria-hidden="true" className="h-4.5 w-4.5" />
          </button>
        </div>

        {/* Percent badge */}
        <div className="flex items-center gap-1 text-green-400 text-xs font-semibold">
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
          {displayChangePercent}%
        </div>
      </div>
    </div>
  );
};
import React from "react";
import backIcon from "../../../components/icons/left.svg";
import userIcon from "../../../components/icons/user-02.svg";
import copyIcon from "../../../components/icons/copy.svg";
import successfulIcon from "../../../components/icons/check-circle.svg";
import reversedIcon from "../../../components/icons/reversed.svg";
import type { TransactionRow } from "./TransactionsHistoryCard";

type TransactionDetailsPanelProps = {
  transaction: TransactionRow | null;
  onClose: () => void;
};

const statusClasses = {
  Successful: "bg-[#ECFDF3] text-[#16A34A]",
  Reversed: "bg-[#FFFAEB] text-[#A16207]",
};

const statusIcons = {
  Successful: successfulIcon,
  Reversed: reversedIcon,
};

export const TransactionDetailsPanel: React.FC<TransactionDetailsPanelProps> = ({
  transaction,
  onClose,
}) => {
  if (!transaction) return null;

  const amountParts = transaction.amount.replace("₦", "").split(".");
  const mainAmount = amountParts[0];
  const decimalAmount = amountParts[1] ?? "00";

  return (
    <div className="fixed inset-0 z-[70] flex justify-end bg-black/35 backdrop-blur-[2px]">
      <div style={{ height: "100vh", width: "100%", maxWidth: "520px", display: "flex", flexDirection: "column", background: "#F9FAFB", boxShadow: "-12px 0 32px rgba(16,24,40,0.12)" }}>

        {/* Header — never scrolls */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-b border-[#EAECF0] bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 text-[16px] font-medium text-[#101828]"
          >
            <img
              src={backIcon}
              alt=""
              aria-hidden="true"
              className="h-5 w-5 object-contain"
            />
            Transaction Details
          </button>

          <button
            type="button"
            className="inline-flex h-9 items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054] hover:bg-[#F9FAFB]"
          >
            <img
              src={userIcon}
              alt=""
              aria-hidden="true"
              className="h-4 w-4 object-contain"
            />
            View profile
          </button>
        </div>

        {/* Content — only this scrolls */}
        <div style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
          <div className="space-y-4">

            {/* Amount card */}
            <div className="overflow-hidden rounded-[20px] bg-[#171145] px-5 py-5">
              <p className="text-sm text-white/90">Transaction type</p>
              <div className="mt-2 flex items-end justify-between gap-4">
                <h2 className="text-[22px] font-medium text-white">
                  {transaction.type}
                </h2>
                <div className="flex items-end leading-none">
                  <span className="text-[32px] font-bold text-white">
                    ₦{mainAmount}
                  </span>
                  <span className="pb-0.5 text-[20px] text-white/50">
                    .{decimalAmount}
                  </span>
                </div>
              </div>
            </div>

            {/* Details card */}
            <div className="rounded-[20px] bg-white px-6 py-5">
              <div className="divide-y divide-[#EAECF0]">

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Recipient Name</span>
                  <span className="text-right text-[15px] font-medium text-[#101828]">
                    {transaction.name}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Recipient Email</span>
                  <span className="break-all text-right text-[15px] font-medium text-[#101828]">
                    {transaction.email}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Payment ID</span>
                  <span className="inline-flex items-center gap-2 text-[15px] font-medium text-[#101828]">
                    #10001
                    <img src={copyIcon} alt="" aria-hidden="true" className="h-4 w-4 object-contain" />
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Status</span>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusClasses[transaction.status]}`}>
                    <img src={statusIcons[transaction.status]} alt="" aria-hidden="true" className="h-3 w-3 object-contain" />
                    {transaction.status}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Transaction Date</span>
                  <span className="text-[15px] font-medium text-[#101828]">
                    {transaction.date}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Transaction Time</span>
                  <span className="text-[15px] font-medium text-[#101828]">
                    12:00:58 AM
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Fee</span>
                  <span className="text-[15px] font-medium text-[#101828]">
                    - ₦1,000.20
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Transaction Reference</span>
                  <span className="inline-flex items-center gap-2 text-[15px] font-medium text-[#101828]">
                    CWOI7584JHFHEDY283
                    <img src={copyIcon} alt="" aria-hidden="true" className="h-4 w-4 object-contain" />
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 py-3">
                  <span className="text-[15px] text-[#667085]">Payment Method</span>
                  <span className="text-[15px] font-medium text-[#101828]">
                    Paystack
                  </span>
                </div>

              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
import { useState, useMemo } from "react";
import searchIcon from "../../../components/icons/search-lg.svg";
import sortIcon from "../../../components/icons/sort.svg";
import filterIcon from "../../../components/icons/filter.svg";
import depositArrowIcon from "../../../components/icons/arrow-down-left.svg";
import withdrawalArrowIcon from "../../../components/icons/arrow-up-right.svg";
import successfulIcon from "../../../components/icons/check-circle.svg";
import reversedIcon from "../../../components/icons/reversed.svg";


type TransactionStatus = "Successful" | "Reversed";
type TransactionType = "Deposit" | "Withdrawal";

export type TransactionRow = {
  id: string;
  amount: string;
  plan: string;
  name: string;
  email: string;
  status: TransactionStatus;
  date: string;
  time: string;
  type: TransactionType;
};

type TransactionsHistoryCardProps = {
  onViewTransaction?: (transaction: TransactionRow) => void;
};

export const TRANSACTIONS: TransactionRow[] = [
  {
    id: "1",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Simisola Jegede",
    email: "simisolajegede@gmail.com",
    status: "Successful",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
  {
    id: "2",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Yusuf Idris",
    email: "yusufidris@icloud.com",
    status: "Reversed",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
  {
    id: "3",
    amount: "₦12,800.00",
    plan: "Platform",
    name: "Chijioke Nwanze",
    email: "chijiokenwanze@icloud.com",
    status: "Successful",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Withdrawal",
  },
  {
    id: "4",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Yusuf Idris",
    email: "yusufidris@gmail.com",
    status: "Successful",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
  {
    id: "5",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Kamson Bolu",
    email: "kamsonbolu@protonmail.com",
    status: "Reversed",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
  {
    id: "6",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Ikechukwu Nwabueze",
    email: "ikechukwunwabueze@aol.com",
    status: "Successful",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
  {
    id: "7",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Damiete Otokini",
    email: "damieteotokini@icloud.com",
    status: "Reversed",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
  {
    id: "8",
    amount: "₦12,800.00",
    plan: "Platform",
    name: "Ugochukwu Agbasi",
    email: "ugochukwuagbasi@aol.com",
    status: "Successful",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Withdrawal",
  },
  {
    id: "9",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Gborogbosi Weridide",
    email: "gborogbosiweridide@yandex.com",
    status: "Successful",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
  {
    id: "10",
    amount: "₦12,800.00",
    plan: "Pro plan",
    name: "Perebuowei Opuene",
    email: "perebuoweiopuene@hotmail.com",
    status: "Successful",
    date: "24 Aug, 2025",
    time: "12:00 AM",
    type: "Deposit",
  },
];

const statusClasses: Record<TransactionStatus, string> = {
  Successful: "bg-[#ECFDF3] text-[#16A34A]",
  Reversed: "bg-[#FFFAEB] text-[#A16207]",
};

const statusIcons: Record<TransactionStatus, string> = {
  Successful: successfulIcon,
  Reversed: reversedIcon,
};

const typeClasses: Record<TransactionType, string> = {
  Deposit: "border border-[#16A34A] text-[#16A34A]",
  Withdrawal: "border border-[#F04438] text-[#F04438]",
};

const typeIcons: Record<TransactionType, string> = {
  Deposit: depositArrowIcon,
  Withdrawal: withdrawalArrowIcon,
};

export const TransactionsHistoryCard: React.FC<TransactionsHistoryCardProps> = ({
  onViewTransaction,
}) => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query.trim()) return TRANSACTIONS;
    const q = query.toLowerCase();
    return TRANSACTIONS.filter(
      (row) =>
        row.name.toLowerCase().includes(q) ||
        row.amount.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <section className="overflow-hidden rounded-[24px] border border-[#EAECF0] bg-white">
      <div className="flex flex-col gap-4 border-b border-[#EAECF0] px-5 py-5 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <h2 className="text-[20px] font-medium leading-[32px] text-[#101828]">
            Transaction History
          </h2>
          <p className="mt-1 text-sm text-[#667085]">
            This table shows the total transaction made on the platform.
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative">
            <img
              src={searchIcon}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 object-contain"
            />
            <input
              type="text"
              placeholder="Search by name, amount.."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-11 w-full rounded-xl border border-[#D0D5DD] bg-white pl-11 pr-4 text-sm text-[#101828] outline-none placeholder:text-[#667085] sm:w-[248px]"
            />
          </div>

          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054]"
          >
            <img
              src={sortIcon}
              alt=""
              aria-hidden="true"
              className="h-4 w-4 object-contain"
            />
            Sort
          </button>

          <button
            type="button"
            className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-medium text-[#344054]"
          >
            <img
              src={filterIcon}
              alt=""
              aria-hidden="true"
              className="h-4 w-4 object-contain"
            />
            Filter
          </button>
        </div>
      </div>

      <div className="divide-y divide-[#EAECF0] lg:hidden">
        {filtered.length > 0 ? (
          filtered.map((row) => (
            <div key={row.id} className="flex flex-col gap-2 px-5 py-4">
              <div className="flex items-center justify-between">
                <p className="text-[16px] font-medium text-[#101828]">
                  {row.amount}
                </p>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusClasses[row.status]}`}
                >
                  <img
                    src={statusIcons[row.status]}
                    alt=""
                    aria-hidden="true"
                    className="h-3 w-3 object-contain"
                  />
                  {row.status}
                </span>
              </div>

              <p className="text-sm text-[#667085]">{row.plan}</p>
              <p className="text-sm font-medium text-[#101828]">{row.name}</p>
              <p className="text-xs text-[#667085]">{row.email}</p>

              <div className="mt-1 flex items-center justify-between">
                <span
                  className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${typeClasses[row.type]}`}
                >
                  <img
                    src={typeIcons[row.type]}
                    alt=""
                    aria-hidden="true"
                    className="h-3 w-3 object-contain"
                  />
                  {row.type}
                </span>

                <p className="text-xs text-[#667085]">
                  {row.date} · {row.time}
                </p>

                <button
                  type="button"
                  onClick={() => onViewTransaction?.(row)}
                  className="text-sm font-semibold text-[#3D33D5] hover:text-[#342CC2]"
                >
                  View
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="px-5 py-12 text-center text-sm text-[#667085]">
            No transactions match your search.
          </div>
        )}
      </div>

      <div className="hidden overflow-x-auto lg:block">
        <div className="min-w-[980px]">
          <div className="grid grid-cols-12 border-b border-[#EAECF0] bg-[#F9FAFB] px-5 py-4 text-sm font-medium text-[#475467]">
            <div className="col-span-2">Amount</div>
            <div className="col-span-3">User</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-2">Date &amp; time</div>
            <div className="col-span-2">Type</div>
            <div className="col-span-1 text-right">Action</div>
          </div>

          {filtered.length > 0 ? (
            filtered.map((row) => (
              <div
                key={row.id}
                className="grid grid-cols-12 items-center border-b border-[#EAECF0] px-5 py-4"
              >
                <div className="col-span-2">
                  <p className="text-[16px] font-medium text-[#101828]">
                    {row.amount}
                  </p>
                  <p className="mt-1 text-sm text-[#667085]">{row.plan}</p>
                </div>

                <div className="col-span-3">
                  <p className="text-[16px] font-medium text-[#101828]">
                    {row.name}
                  </p>
                  <p className="mt-1 break-all text-sm text-[#667085]">
                    {row.email}
                  </p>
                </div>

                <div className="col-span-2">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${statusClasses[row.status]}`}
                  >
                    <img
                      src={statusIcons[row.status]}
                      alt=""
                      aria-hidden="true"
                      className="h-3 w-3 object-contain"
                    />
                    {row.status}
                  </span>
                </div>

                <div className="col-span-2">
                  <p className="text-[16px] font-medium text-[#101828]">
                    {row.date}
                  </p>
                  <p className="mt-1 text-sm text-[#667085]">{row.time}</p>
                </div>

                <div className="col-span-2">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium ${typeClasses[row.type]}`}
                  >
                    <img
                      src={typeIcons[row.type]}
                      alt=""
                      aria-hidden="true"
                      className="h-3 w-3 object-contain"
                    />
                    {row.type}
                  </span>
                </div>

                <div className="col-span-1 text-right">
                  <button
                    type="button"
                    onClick={() => onViewTransaction?.(row)}
                    className="text-sm font-semibold text-[#3D33D5] hover:text-[#342CC2]"
                  >
                    View
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="px-5 py-12 text-center text-sm text-[#667085]">
              No transactions match your search.
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-col gap-4 border-t border-[#EAECF0] px-5 py-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          className="inline-flex h-11 w-fit items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-semibold text-[#98A2B3]"
        >
          ← Previous
        </button>

        <div className="flex items-center justify-center gap-2 text-sm font-medium text-[#475467]">
          <button
            type="button"
            className="flex h-8 w-8 items-center justify-center rounded-full bg-[#D9ECFB] text-[#1570EF]"
          >
            1
          </button>
          <button type="button" className="h-8 w-8">
            2
          </button>
          <button type="button" className="h-8 w-8">
            3
          </button>
          <span className="px-1">...</span>
          <button type="button" className="h-8 w-8">
            8
          </button>
          <button type="button" className="h-8 w-8">
            9
          </button>
          <button type="button" className="h-8 w-8">
            10
          </button>
        </div>

        <button
          type="button"
          className="inline-flex h-11 w-fit items-center gap-2 rounded-xl border border-[#D0D5DD] bg-white px-4 text-sm font-semibold text-[#344054]"
        >
          Next →
        </button>
      </div>
    </section>
  );
};
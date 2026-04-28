import emptyTransactionIcon from "../../../components/icons/credit-card empty.svg";

export const TransactionsEmptyState = () => {
  return (
    <section className="rounded-[24px] border border-[#EAECF0] bg-white">
      <div className="flex min-h-[300px] flex-col items-center justify-center px-6 py-12">
        <img
          src={emptyTransactionIcon}
          alt="No transaction made yet"
          className="h-28 w-28 object-contain"
        />
        <p className="mt-5 text-[16px] font-medium text-[#344054]">
          No transaction made yet
        </p>
      </div>
    </section>
  );
};
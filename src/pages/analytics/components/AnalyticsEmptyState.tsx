import emptyAnalyticsIcon from "../../../components/icons/visual data.svg";

export const AnalyticsEmptyState = () => {
  return (
    <section className="rounded-[24px] border border-[#EAECF0] bg-white">
      <div className="flex min-h-[540px] flex-col items-center justify-center px-6 py-12">
        <img
          src={emptyAnalyticsIcon}
          alt="No analytics yet"
          className="h-24 w-24 object-contain"
        />
        <p className="mt-4 text-[16px] font-medium text-[#344054]">
          No analytics yet
        </p>
      </div>
    </section>
  );
};
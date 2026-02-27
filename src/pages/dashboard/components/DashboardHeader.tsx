import React from "react";
import { Upload } from "lucide-react";

type DashboardHeaderProps = {
  title?: string;
  subtitle?: string;
  onExport?: () => void;
};

export const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  title = "Admin dashboard!",
  subtitle = "Gain valuable insights into the performance of the platform.",
  onExport,
}) => {
  return (
    <section
      className="
        relative w-screen left-1/2 -ml-[50vw]
        bg-white border-b border-gray-100
      "
    >
      <div className="px-4 sm:px-8 lg:px-14 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-3xl sm:text-[28px] sm:leading-8.5 font-medium text-gray-900">
            {title} <span>😎</span>
          </h1>
          <p className="mt-2 text-sm sm:text-base text-gray-500">{subtitle}</p>

          <button
            type="button"
            onClick={onExport}
            className="mt-3 sm:hidden h-10 px-5 rounded-xl flex items-center gap-2
                       text-white text-sm font-semibold
                       bg-[#3D33D5] hover:bg-[#342CC2] transition-colors"
          >
            <Upload className="h-4 w-4" />
            Export
          </button>
        </div>

        <button
          type="button"
          onClick={onExport}
          className="hidden sm:flex h-11 px-6 rounded-xl items-center gap-2
                     text-white text-sm font-semibold shrink-0
                     bg-[#3D33D5] hover:bg-[#342CC2] transition-colors"
        >
          <Upload className="h-4 w-4" />
          Export
        </button>
      </div>
    </section>
  );
};
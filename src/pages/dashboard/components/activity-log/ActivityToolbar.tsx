import searchIcon from "../../../../components/icons/search-lg.svg"; 
import sortIcon from "../../../../components/icons/sort.svg"; 
import filterIcon from "../../../../components/icons/filter.svg"; 

type Props = {
  query: string;
  onChangeQuery: (v: string) => void;
};

export const ActivityToolbar = ({ query, onChangeQuery }: Props) => {
  return (
    <div className="px-4 sm:px-6 py-5 flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
      <div>
        <div className="text-sm font-semibold text-gray-900">Activity Log</div>
        <div className="mt-1 text-xs text-gray-500">
          This table shows the activities going on the platform.
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-2 sm:items-center">
        
        {/* Search */}
        <div className="relative w-full sm:w-[320px]">
          <img
            src={searchIcon}
            alt=""
            aria-hidden="true"
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 opacity-60"
          />
          <input
            id="activity-search"
            name="activity-search"
            value={query}
            onChange={(e) => onChangeQuery(e.target.value)}
            placeholder="Search by name, date, activity..."
            className="
              w-full h-10 pl-10 pr-3
              rounded-xl border border-gray-200 bg-white
              text-sm text-gray-700 placeholder:text-gray-400
              focus:outline-none focus:ring-2 focus:ring-primary-100
            "
          />
        </div>

        {/* Sort */}
        <button
          type="button"
          className="
            inline-flex items-center gap-2
            h-10 px-4 rounded-xl
            border border-gray-200 bg-white
            text-sm text-gray-700 hover:bg-gray-50 transition-colors
          "
        >
          <img src={sortIcon} alt="" aria-hidden="true" className="h-4 w-4 opacity-70" />
          Sort
        </button>

        {/* Filter */}
        <button
          type="button"
          className="
            inline-flex items-center gap-2
            h-10 px-4 rounded-xl
            border border-gray-200 bg-white
            text-sm text-gray-700 hover:bg-gray-50 transition-colors
          "
        >
          <img
            src={filterIcon}
            alt=""
            aria-hidden="true"
            className="h-4 w-4 opacity-70"
          />
          Filter
        </button>
      </div>
    </div>
  );
};
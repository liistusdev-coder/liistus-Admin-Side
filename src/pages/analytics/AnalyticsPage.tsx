import { AnalyticsHeader } from "./components/AnalyticsHeader";
import { AnalyticsActivityCard } from "./components/AnalyticsActivityCard";
import { AnalyticsSourcesCard } from "./components/AnalyticsSourcesCard";
import { AnalyticsBreakdownCard } from "./components/AnalyticsBreakdownCard";
import { AnalyticsEmptyState } from "./components/AnalyticsEmptyState";
import { useDemoUiStore } from "../../stores/demo-ui-store";

export const AnalyticsPage = () => {
  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);

  const showEmptyState = emptyStateMode === true;

  return (
    <div className="w-full">
      <div className="px-4 sm:px-8 lg:px-14">
        <AnalyticsHeader
          onExport={() => {
            console.log("Export clicked");
          }}
        />

        <div className="py-6">
          {showEmptyState ? (
            <AnalyticsEmptyState />
          ) : (
            <>
              <div className="grid grid-cols-1 gap-4 xl:grid-cols-[minmax(0,1fr)_290px]">
                <AnalyticsActivityCard />
                <AnalyticsSourcesCard />
              </div>

              <div className="mt-6">
                <AnalyticsBreakdownCard />
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
import { ListingsHeader } from "./components/ListingsHeader";
import { ListingsTopControls } from "./components/ListingsTopControls";
import { ListingsStatsStrip } from "./components/ListingsStatsStrip";
import { ListingsContent } from "./components/ListingsContent";

export const ListingsPage = () => {
  return (
    <div className="w-full">
      <div className="px-4 sm:px-8 lg:px-14">
        <ListingsHeader
          onExport={() => {
            console.log("Export clicked");
          }}
        />

        <div className="py-6 space-y-6">
          <ListingsTopControls
              onRangeChange={(range) => {
                console.log("Selected range:", range);
              }}
              onSelectDate={(date) => {
                console.log("Selected date:", date);
              }}
            />

          <ListingsStatsStrip />
          <ListingsContent />
        </div>
      </div>
    </div>
  );
};
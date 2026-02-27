import { DashboardHeader } from "./components/DashboardHeader";
import { WalletCard } from "./components/WalletCard";
import { StatsStrip } from "./components/StatsStrip";
import { PlatformPerformanceCard } from "./components/PlatformPerformanceCard";
import { ActivityLog } from "./components/activity-log/ActivityLog";

export const LandlordDashboard = () => {
  return (
    <div className="w-full">
      
      {/* Shared page padding: matches Topbar */}
      <div className="px-4 sm:px-8 lg:px-14">
        <DashboardHeader
          onExport={() => {
            console.log("Export clicked");
          }}
        />

        <div className="py-6 space-y-6">
          <WalletCard />
          <StatsStrip />
          <PlatformPerformanceCard />
          <ActivityLog />
        </div>
      </div>
    </div>
  );
};
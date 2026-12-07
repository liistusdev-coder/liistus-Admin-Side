import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Topbar } from "./Topbar";
import { SubNav } from "./SubNav";
import { useDemoUiStore } from "../../stores/demo-ui-store";
import { useAuthStore } from "../../stores/authStore";
import { logoutAdmin } from "../../Queries/authQueries";
import { fullName } from "../../utils/listing";

export const DashboardLayout = () => {
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const emptyStateMode = useDemoUiStore((state) => state.emptyStateMode);
  const cycleEmptyStateMode = useDemoUiStore((state) => state.cycleEmptyStateMode);
  const admin = useAuthStore((state) => state.user);

  return (
    <div className="min-h-screen bg-gray-50 overflow-x-hidden">
      <Topbar
        user={
          admin
            ? {
                name: fullName(admin),
                role: "Administrator",
                initials: `${admin.firstName[0] ?? ""}${admin.lastName[0] ?? ""}`.toUpperCase(),
              }
            : undefined
        }
        onSignOut={logoutAdmin}
        mobileNavOpen={mobileNavOpen}
        onToggleMobileNav={() => setMobileNavOpen((v) => !v)}
      />
      <SubNav
        mobileNavOpen={mobileNavOpen}
        onClose={() => setMobileNavOpen(false)}
      />

      <main className="w-full">
        <Outlet />
      </main>

      <div className="fixed bottom-6 right-6 z-50">
        <button
          type="button"
          onClick={cycleEmptyStateMode}
          className="h-11 rounded-xl border border-gray-200 bg-white px-4 text-sm font-semibold text-gray-700 shadow-lg transition-colors hover:bg-gray-50"
        >
          {emptyStateMode === true
            ? "Show filled state"
            : emptyStateMode === false
            ? "Use real data state"
            : "Show empty state"}
        </button>
      </div>
    </div>
  );
};
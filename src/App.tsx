import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { LandlordDashboard } from './pages/dashboard/LandlordDashboard';
import { ListingsPage } from './pages/listings/ListingsPage';
import { ListingDetailsPage } from './pages/listings/ListingsDetailsPage';
import { AnalyticsPage } from './pages/analytics/AnalyticsPage';
import { TransactionsPage } from './pages/transactions/TransactionsPage';
import { AdminLogin } from './pages/auth/AdminLogin';
import { RequireAdmin } from './components/auth/RequireAdmin';

const Page = ({ title }: { title: string }) => (
  <div className="px-14 py-6 text-lg font-semibold">{title}</div>
);
//
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<AdminLogin />} />

        {/* Admin layout (admins only) */}
        <Route element={<RequireAdmin />}>
          <Route path="/admin" element={<DashboardLayout />}>
            {/* Default /admin */}
            <Route index element={<LandlordDashboard />} />

            {/* Subnav pages */}
            <Route path="listings" element={<ListingsPage />} />
            <Route path="listings/:id" element={<ListingDetailsPage />} />
            <Route path="analytics" element={<AnalyticsPage />} />
            <Route path="transactions" element={<TransactionsPage />} />
            <Route path="users" element={<Page title="User Management" />} />
            <Route path="support" element={<Page title="Support" />} />
            <Route
              path="announcement"
              element={<Page title="Announcement" />}
            />
          </Route>
        </Route>

        {/* Redirect root */}
        <Route path="/" element={<Navigate to="/admin" replace />} />

        {/* Redirect unknown routes */}
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";

import PublicLayout from "./layouts/PublicLayout";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";

import DonorLayout from "./pages/donor/DonorLayout";
import DonorOverview from "./pages/donor/DonorOverview";
import DonorProfilePage from "./pages/donor/DonorProfilePage";
import DonorRequestsPage from "./pages/donor/DonorRequestsPage";
import DonorHistoryPage from "./pages/donor/DonorHistoryPage";

import HospitalLayout from "./pages/hospital/HospitalLayout";
import HospitalOverview from "./pages/hospital/HospitalOverview";
import HospitalProfilePage from "./pages/hospital/HospitalProfilePage";
import HospitalRequestsPage from "./pages/hospital/HospitalRequestsPage";
import HospitalInventoryPage from "./pages/hospital/HospitalInventoryPage";
import HospitalRecordDonationPage from "./pages/hospital/HospitalRecordDonationPage";

import AdminLayout from "./pages/admin/AdminLayout";
import AdminOverview from "./pages/admin/AdminOverview";
import AdminUsersPage from "./pages/admin/AdminUsersPage";
import AdminDonorsPage from "./pages/admin/AdminDonorsPage";
import AdminHospitalsPage from "./pages/admin/AdminHospitalsPage";
import AdminRequestsPage from "./pages/admin/AdminRequestsPage";
import AdminLookupsPage from "./pages/admin/AdminLookupsPage";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* Public site */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/not-found" element={<NotFoundPage />} />
        </Route>

        {/* Donor dashboard */}
        <Route
          path="/donor"
          element={
            <ProtectedRoute roles={["ROLE_DONOR"]}>
              <DonorLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DonorOverview />} />
          <Route path="profile" element={<DonorProfilePage />} />
          <Route path="requests" element={<DonorRequestsPage />} />
          <Route path="history" element={<DonorHistoryPage />} />
        </Route>

        {/* Hospital dashboard */}
        <Route
          path="/hospital"
          element={
            <ProtectedRoute roles={["ROLE_HOSPITAL"]}>
              <HospitalLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<HospitalOverview />} />
          <Route path="profile" element={<HospitalProfilePage />} />
          <Route path="requests" element={<HospitalRequestsPage />} />
          <Route path="inventory" element={<HospitalInventoryPage />} />
          <Route path="donations" element={<HospitalRecordDonationPage />} />
        </Route>

        {/* Admin dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute roles={["ROLE_ADMIN"]}>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<AdminOverview />} />
          <Route path="users" element={<AdminUsersPage />} />
          <Route path="donors" element={<AdminDonorsPage />} />
          <Route path="hospitals" element={<AdminHospitalsPage />} />
          <Route path="requests" element={<AdminRequestsPage />} />
          <Route path="lookups" element={<AdminLookupsPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </AuthProvider>
  );
}

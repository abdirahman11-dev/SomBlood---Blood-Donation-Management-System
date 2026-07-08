import { Outlet } from "react-router-dom";
import { LayoutDashboard, Siren, History, UserCircle } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { DonorProfileProvider } from "./DonorProfileContext";

const items = [
  { to: "/donor", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/donor/requests", label: "Blood requests", icon: Siren },
  { to: "/donor/history", label: "Donation history", icon: History },
  { to: "/donor/profile", label: "My profile", icon: UserCircle },
];

export default function DonorLayout() {
  return (
    <DonorProfileProvider>
      <DashboardLayout items={items}>
        <Outlet />
      </DashboardLayout>
    </DonorProfileProvider>
  );
}

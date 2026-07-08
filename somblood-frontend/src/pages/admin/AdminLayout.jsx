import { Outlet } from "react-router-dom";
import { LayoutDashboard, Users, Droplet, Hospital, Siren, MapPin } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";

const items = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/admin/users", label: "Users & approvals", icon: Users },
  { to: "/admin/donors", label: "Donors", icon: Droplet },
  { to: "/admin/hospitals", label: "Hospitals", icon: Hospital },
  { to: "/admin/requests", label: "Blood requests", icon: Siren },
  { to: "/admin/lookups", label: "Cities & blood types", icon: MapPin },
];

export default function AdminLayout() {
  return (
    <DashboardLayout items={items}>
      <Outlet />
    </DashboardLayout>
  );
}

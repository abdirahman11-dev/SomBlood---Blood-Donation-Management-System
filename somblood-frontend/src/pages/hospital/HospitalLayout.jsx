import { Outlet } from "react-router-dom";
import { LayoutDashboard, Siren, Boxes, UserCircle, Droplets } from "lucide-react";
import DashboardLayout from "../../layouts/DashboardLayout";
import { HospitalProfileProvider } from "./HospitalProfileContext";

const items = [
  { to: "/hospital", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/hospital/requests", label: "Blood requests", icon: Siren },
  { to: "/hospital/inventory", label: "Inventory", icon: Boxes },
  { to: "/hospital/donations", label: "Record donation", icon: Droplets },
  { to: "/hospital/profile", label: "Hospital profile", icon: UserCircle },
];

export default function HospitalLayout() {
  return (
    <HospitalProfileProvider>
      <DashboardLayout items={items}>
        <Outlet />
      </DashboardLayout>
    </HospitalProfileProvider>
  );
}

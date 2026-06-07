"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Briefcase,
  Clock,
  CalendarOff,
  Target,
  DollarSign,
  BarChart3,
  Bell,
  Settings,
  ShieldCheck,
  LogOut,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Employees", href: "/dashboard/employees", icon: Users },
  { label: "Recruitment", href: "/dashboard/recruitment", icon: Briefcase },
  { label: "Attendance", href: "/dashboard/attendance", icon: Clock },
  { label: "Leave Management", href: "/dashboard/leave", icon: CalendarOff },
  { label: "Goals / KPIs", href: "/dashboard/goals", icon: Target },
  { label: "Compensation", href: "/dashboard/compensation", icon: DollarSign },
  { label: "Reports & Analytics", href: "/dashboard/reports", icon: BarChart3 },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell },
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
  { label: "Access Control", href: "/dashboard/access", icon: ShieldCheck },
];

export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-[260px] min-h-screen bg-white border-r border-gray-100 flex flex-col py-6 px-4">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 rounded-lg bg-[#4F3CC9] flex items-center justify-center text-white font-bold text-sm">
          HR
        </div>
        <span className="text-xl font-bold text-gray-900">Pulse</span>
      </div>
      <nav className="flex-1 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            pathname === href ||
            (href !== "/dashboard" && pathname.startsWith(href));
          return (
            <Link
              key={href}
              href={href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${
                isActive
                  ? "bg-[#EDE9FF] text-[#4F3CC9] font-semibold"
                  : "text-[#4A4A6A] hover:bg-[#F5F3FF]"
              }`}
            >
              <Icon size={18} />
              {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-gray-100 pt-4 mt-4">
        <div className="flex items-center gap-3 px-3 py-2">
          <div className="w-8 h-8 rounded-full bg-[#EDE9FF] flex items-center justify-center text-[#4F3CC9] font-semibold text-xs">
            HA
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">HR Admin</p>
            <p className="text-xs text-gray-400">Super Admin</p>
          </div>
          <Link href="/" title="Logout">
            <LogOut size={16} className="text-gray-400 hover:text-red-500" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

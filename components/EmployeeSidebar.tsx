"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Clock, Calendar, Target, User,
  CalendarDays, Bell, DollarSign, HelpCircle, LogOut,
} from "lucide-react";

const navItems = [
  { label: "Dashboard",    href: "/employee/dashboard",              icon: LayoutDashboard },
  { label: "Attendance",   href: "/employee/dashboard/attendance",   icon: Clock           },
  { label: "Leaves",       href: "/employee/dashboard/leave",        icon: Calendar        },
  { label: "Goals",        href: "/employee/dashboard/goals",        icon: Target          },
  { label: "Profile",      href: "/employee/dashboard/profile",      icon: User            },
  { label: "Calendar",     href: "/employee/dashboard/calendar",     icon: CalendarDays    },
  { label: "Notifications",href: "/employee/dashboard/notifications",icon: Bell            },
  { label: "Compensation", href: "/employee/dashboard/compensation", icon: DollarSign      },
  { label: "Help & Support",href: "/employee/dashboard/help",        icon: HelpCircle      },
];

export default function EmployeeSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-[260px] min-h-screen bg-white border-r border-gray-100 flex flex-col py-6 px-4">
      <div className="flex items-center gap-3 mb-8 px-2">
        <div className="w-10 h-10 rounded-lg bg-[#4F3CC9] flex items-center justify-center text-white font-bold text-sm">
          HR
        </div>
        <div>
          <span className="text-xl font-bold text-gray-900">Pulse</span>
          <p className="text-xs text-gray-400">Employee Portal</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map(({ label, href, icon: Icon }) => {
          const isActive =
            pathname === href ||
            (href !== "/employee/dashboard" && pathname.startsWith(href));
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
            AS
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-900">Arjun Sharma</p>
            <p className="text-xs text-gray-400">EMP001</p>
          </div>
          <Link href="/" title="Logout">
            <LogOut size={16} className="text-gray-400 hover:text-red-500" />
          </Link>
        </div>
      </div>
    </aside>
  );
}

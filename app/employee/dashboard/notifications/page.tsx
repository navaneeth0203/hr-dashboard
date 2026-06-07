"use client";
import { useState } from "react";
import {
  Bell,
  Calendar,
  Clock,
  Megaphone,
  CreditCard,
  CheckCheck,
  CheckCircle,
} from "lucide-react";

type NotifType = "payroll" | "leave" | "attendance" | "announcement";

interface Notification {
  id: number;
  title: string;
  message: string;
  time: string;
  type: NotifType;
  read: boolean;
}

const initialNotifications: Notification[] = [
  {
    id: 1,
    title: "Payroll Processed",
    message: "Your salary for May 2026 has been processed. Net pay: ₹25,000",
    time: "2 hours ago",
    type: "payroll",
    read: false,
  },
  {
    id: 2,
    title: "Leave Approved",
    message:
      "Your Casual Leave from May 20–21 has been approved by Jane Doe.",
    time: "1 day ago",
    type: "leave",
    read: true,
  },
  {
    id: 3,
    title: "Attendance Reminder",
    message:
      "You were marked late on May 15. Please ensure on-time check-in.",
    time: "2 days ago",
    type: "attendance",
    read: false,
  },
  {
    id: 4,
    title: "Company Announcement",
    message: "Q2 All-Hands meeting scheduled for June 1, 2026 at 3:00 PM IST.",
    time: "3 days ago",
    type: "announcement",
    read: true,
  },
  {
    id: 5,
    title: "Incentive Credited",
    message:
      "An incentive of ₹8,000 has been credited for May 2026 performance.",
    time: "3 days ago",
    type: "payroll",
    read: false,
  },
  {
    id: 6,
    title: "Leave Request Pending",
    message: "Your Casual Leave for May 30 is awaiting manager approval.",
    time: "4 days ago",
    type: "leave",
    read: true,
  },
  {
    id: 7,
    title: "Holiday Notice",
    message: "August 15 is declared a company holiday for Independence Day.",
    time: "5 days ago",
    type: "announcement",
    read: true,
  },
  {
    id: 8,
    title: "Attendance Regularization",
    message: "Your attendance for May 8 has been regularized as Absent.",
    time: "6 days ago",
    type: "attendance",
    read: true,
  },
];

const typeConfig: Record<
  NotifType,
  { icon: React.ElementType; iconClass: string; bgClass: string }
> = {
  payroll: {
    icon: CreditCard,
    iconClass: "text-green-600",
    bgClass: "bg-green-100",
  },
  leave: {
    icon: Calendar,
    iconClass: "text-purple-600",
    bgClass: "bg-purple-100",
  },
  attendance: {
    icon: Clock,
    iconClass: "text-blue-600",
    bgClass: "bg-blue-100",
  },
  announcement: {
    icon: Megaphone,
    iconClass: "text-orange-600",
    bgClass: "bg-orange-100",
  },
};

type FilterTab = "All" | "Unread" | "Leave" | "Payroll" | "Attendance" | "Announcements";

const tabs: FilterTab[] = [
  "All",
  "Unread",
  "Leave",
  "Payroll",
  "Attendance",
  "Announcements",
];

export default function NotificationsPage() {
  const [notifications, setNotifications] =
    useState<Notification[]>(initialNotifications);
  const [activeTab, setActiveTab] = useState<FilterTab>("All");

  const markAsRead = (id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const filtered = notifications.filter((n) => {
    if (activeTab === "All") return true;
    if (activeTab === "Unread") return !n.read;
    if (activeTab === "Leave") return n.type === "leave";
    if (activeTab === "Payroll") return n.type === "payroll";
    if (activeTab === "Attendance") return n.type === "attendance";
    if (activeTab === "Announcements") return n.type === "announcement";
    return true;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500 text-sm mt-1">
            Stay updated with company announcements and updates.
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-2 text-sm text-[#4F3CC9] font-medium hover:underline"
          >
            <CheckCheck size={16} /> Mark all as read
          </button>
        )}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1 bg-white rounded-2xl border border-gray-100 shadow-sm p-1.5 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium transition-all whitespace-nowrap ${
              activeTab === tab
                ? "bg-[#EDE9FF] text-[#4F3CC9]"
                : "text-gray-500 hover:text-gray-700 hover:bg-gray-50"
            }`}
          >
            {tab}
            {tab === "Unread" && unreadCount > 0 && (
              <span className="w-5 h-5 rounded-full bg-[#4F3CC9] text-white text-xs flex items-center justify-center font-bold">
                {unreadCount}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filtered.length === 0 && (
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-12 text-center">
            <Bell size={36} className="text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">
              No notifications in this category.
            </p>
          </div>
        )}
        {filtered.map((notif) => {
          const config = typeConfig[notif.type];
          const Icon = config.icon;
          return (
            <div
              key={notif.id}
              className={`rounded-2xl border shadow-sm p-5 flex items-start gap-4 transition-all ${
                !notif.read
                  ? "bg-white border-l-4 border-l-[#4F3CC9] border-gray-100"
                  : "bg-gray-50 border-gray-100"
              }`}
            >
              <div
                className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${config.bgClass}`}
              >
                <Icon size={19} className={config.iconClass} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="text-sm font-bold text-gray-900">
                    {notif.title}
                  </p>
                  {!notif.read && (
                    <span className="w-2 h-2 rounded-full bg-[#4F3CC9] flex-shrink-0" />
                  )}
                </div>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {notif.message}
                </p>
                <p className="text-xs text-gray-400 mt-1.5">{notif.time}</p>
              </div>
              {!notif.read ? (
                <button
                  onClick={() => markAsRead(notif.id)}
                  className="flex-shrink-0 text-xs text-[#4F3CC9] font-medium border border-[#4F3CC9] px-3 py-1.5 rounded-full hover:bg-[#EDE9FF] transition-colors whitespace-nowrap"
                >
                  Mark as Read
                </button>
              ) : (
                <span className="flex-shrink-0 flex items-center gap-1 text-xs text-gray-400">
                  <CheckCircle size={13} className="text-green-400" /> Read
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect, useCallback } from "react";
import {
  Clock, CheckCircle, CalendarDays, Bell, Megaphone, AlertCircle,
} from "lucide-react";

const CLOCK_API = "/api/clock";
const EMP_ID    = "EMP001";

interface ClockRecord {
  empId: string;
  date: string;
  clockInTs: number;
  clockInStr: string;
  clockOutTs?: number;
  clockOutStr?: string;
  totalSeconds?: number;
  status: "clocked-in" | "clocked-out";
  isLate: boolean;
}

const notifications = [
  { id: 1, type: "announcement", icon: Megaphone, iconClass: "text-orange-500 bg-orange-50",
    title: "Company All-Hands Meeting", message: "Q2 All-Hands scheduled for June 1, 2026 at 3:00 PM IST.", time: "2 hours ago" },
  { id: 2, type: "leave", icon: CalendarDays, iconClass: "text-purple-500 bg-purple-50",
    title: "Leave Request Approved", message: "Your Casual Leave for May 30 has been approved by Jane Doe.", time: "Yesterday" },
  { id: 3, type: "hr", icon: Bell, iconClass: "text-blue-500 bg-blue-50",
    title: "HR Notification: Policy Update", message: "Updated Work From Home policy effective June 1, 2026.", time: "3 days ago" },
];

function fmtDuration(s: number): string {
  if (s <= 0) return "0h 0m 0s";
  return `${Math.floor(s / 3600)}h ${Math.floor((s % 3600) / 60)}m ${s % 60}s`;
}

export default function DashboardPage() {
  const [currentTime, setCurrentTime]   = useState("");
  const [currentDate, setCurrentDate]   = useState("");
  const [clockRec, setClockRec]         = useState<ClockRecord | null>(null);
  const [workingSeconds, setWorkingSeconds] = useState(0);

  // Load today's clock record from API (polls every 15s so main dashboard stays in sync)
  const loadClock = useCallback(() => {
    fetch(`${CLOCK_API}/${EMP_ID}`)
      .then((r) => r.json())
      .then((rec: ClockRecord | null) => {
        const today = new Date().toISOString().slice(0, 10);
        if (rec && rec.date === today) setClockRec(rec);
        else setClockRec(null);
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadClock();
    const poll = setInterval(loadClock, 15000);
    return () => clearInterval(poll);
  }, [loadClock]);

  // Live clock + working-hours ticker
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }));
      setCurrentDate(now.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));

      if (clockRec?.status === "clocked-in" && clockRec.clockInTs) {
        setWorkingSeconds(Math.floor((now.getTime() - clockRec.clockInTs) / 1000));
      } else if (clockRec?.status === "clocked-out" && clockRec.totalSeconds != null) {
        setWorkingSeconds(clockRec.totalSeconds);
      } else {
        setWorkingSeconds(0);
      }
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, [clockRec]);

  const isClockedIn  = clockRec?.status === "clocked-in";
  const isClockedOut = clockRec?.status === "clocked-out";
  const clockInStr   = clockRec?.clockInStr ?? null;
  const clockOutStr  = clockRec?.clockOutStr ?? null;

  const todayStatus = isClockedIn ? "Present" : isClockedOut ? "Clocked Out" : "Not Started";
  const statusColor = isClockedIn ? "bg-green-100 text-green-700" : isClockedOut ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-500";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Welcome back, Arjun!</h1>
          <p className="text-gray-500 text-sm mt-1">{currentDate}</p>
        </div>
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm px-5 py-3 text-right">
          <p className="text-xs text-gray-400 mb-0.5">Current Time</p>
          <p className="text-2xl font-bold text-[#4F3CC9] tabular-nums">{currentTime}</p>
        </div>
      </div>

      {/* Attendance Overview */}
      <div>
        <h2 className="text-base font-semibold text-gray-700 mb-3">Attendance Overview</h2>
        <div className="grid grid-cols-3 gap-4">

          {/* Today's Status */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Today&apos;s Status</span>
              <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
                <CheckCircle size={18} className="text-green-600" />
              </div>
            </div>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold ${statusColor}`}>
              <CheckCircle size={13} /> {todayStatus}
            </span>
            {clockRec?.isLate && (
              <p className="text-xs text-orange-500 mt-2">⚠ Marked late (after 10:00 AM)</p>
            )}
          </div>

          {/* Clock In / Out */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Clock In / Out</span>
              <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center">
                <Clock size={18} className="text-[#4F3CC9]" />
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div>
                <p className="text-xs text-gray-400">In</p>
                <p className={`text-base font-bold ${clockInStr ? "text-gray-900" : "text-gray-300"}`}>
                  {clockInStr ?? "--:--"}
                </p>
              </div>
              <div className="w-px h-8 bg-gray-100" />
              <div>
                <p className="text-xs text-gray-400">Out</p>
                <p className={`text-base font-bold ${clockOutStr ? "text-gray-900" : "text-gray-300"}`}>
                  {isClockedIn ? <span className="text-green-500 text-sm font-semibold animate-pulse">Ongoing</span> : (clockOutStr ?? "--:--")}
                </p>
              </div>
            </div>
            {!clockInStr && (
              <p className="text-xs text-gray-400 mt-2">Go to Attendance to clock in</p>
            )}
          </div>

          {/* Total Working Hours */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Total Working Hours</span>
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center">
                <Clock size={18} className="text-blue-600" />
              </div>
            </div>
            <p className="text-xl font-bold text-gray-900 tabular-nums">
              {workingSeconds > 0 ? fmtDuration(workingSeconds) : "—"}
            </p>
            {isClockedIn && (
              <p className="text-xs text-green-500 mt-1">● Live — updating every second</p>
            )}
            {isClockedOut && (
              <p className="text-xs text-gray-400 mt-1">Final for today</p>
            )}
          </div>
        </div>
      </div>

      {/* Leave Overview */}
      <div>
        <h2 className="text-base font-semibold text-gray-700 mb-3">Leave Overview</h2>
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Available Balance</span>
              <div className="w-9 h-9 rounded-xl bg-purple-50 flex items-center justify-center">
                <CalendarDays size={18} className="text-[#4F3CC9]" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">12 days</p>
            <p className="text-xs text-gray-400 mt-1">Total remaining</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Pending Requests</span>
              <div className="w-9 h-9 rounded-xl bg-yellow-50 flex items-center justify-center">
                <AlertCircle size={18} className="text-yellow-500" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">1</p>
            <p className="text-xs text-gray-400 mt-1">Awaiting approval</p>
          </div>
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">Approved Leaves</span>
              <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
                <CheckCircle size={18} className="text-green-600" />
              </div>
            </div>
            <p className="text-2xl font-bold text-gray-900">3</p>
            <p className="text-xs text-gray-400 mt-1">This year</p>
          </div>
        </div>
      </div>

      {/* Recent Notifications */}
      <div>
        <h2 className="text-base font-semibold text-gray-700 mb-3">Recent Notifications</h2>
        <div className="space-y-3">
          {notifications.map((n) => {
            const Icon = n.icon;
            return (
              <div key={n.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5 flex items-start gap-4">
                <div className={`w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0 ${n.iconClass}`}>
                  <Icon size={18} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-gray-900">{n.title}</p>
                  <p className="text-sm text-gray-500 mt-0.5">{n.message}</p>
                  <p className="text-xs text-gray-400 mt-1.5">{n.time}</p>
                </div>
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                  n.type === "announcement" ? "bg-orange-50 text-orange-600"
                  : n.type === "leave" ? "bg-purple-50 text-purple-600"
                  : "bg-blue-50 text-blue-600"
                }`}>
                  {n.type === "announcement" ? "Announcement" : n.type === "leave" ? "Leave" : "HR"}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

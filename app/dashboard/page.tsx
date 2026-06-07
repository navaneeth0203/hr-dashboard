"use client";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from "recharts";

const employeeOverview = [
  { label: "Total Employees", value: 142, color: "bg-purple-100", text: "text-purple-700" },
  { label: "Total Interns", value: 28, color: "bg-blue-100", text: "text-blue-700" },
  { label: "Active Employees", value: 118, color: "bg-green-100", text: "text-green-700" },
  { label: "On Probation", value: 12, color: "bg-orange-100", text: "text-orange-700" },
  { label: "On Leave", value: 7, color: "bg-yellow-100", text: "text-yellow-700" },
  { label: "Exited", value: 5, color: "bg-red-100", text: "text-red-700" },
];

const attendanceOverview = [
  { label: "Present Today", value: 98, color: "bg-green-100", text: "text-green-700" },
  { label: "Absent Today", value: 11, color: "bg-red-100", text: "text-red-700" },
  { label: "Late Logins", value: 14, color: "bg-orange-100", text: "text-orange-700" },
  { label: "Half-Day", value: 6, color: "bg-yellow-100", text: "text-yellow-700" },
  { label: "Avg Working Hours", value: "7.4h", color: "bg-blue-100", text: "text-blue-700" },
];

const hiringOverview = [
  { label: "Open Positions", value: 9, color: "bg-purple-100", text: "text-purple-700" },
  { label: "Total Applicants", value: 74, color: "bg-blue-100", text: "text-blue-700" },
  { label: "Interviews Scheduled", value: 18, color: "bg-orange-100", text: "text-orange-700" },
  { label: "Selected", value: 6, color: "bg-green-100", text: "text-green-700" },
  { label: "Offers Released", value: 4, color: "bg-teal-100", text: "text-teal-700" },
  { label: "Pending Follow-ups", value: 7, color: "bg-yellow-100", text: "text-yellow-700" },
];

const leaveCards = [
  { label: "Pending Requests", value: 8, color: "bg-yellow-50 border border-yellow-100", text: "text-yellow-700" },
  { label: "Approved", value: 23, color: "bg-green-50 border border-green-100", text: "text-green-700" },
  { label: "Rejected", value: 5, color: "bg-red-50 border border-red-100", text: "text-red-700" },
];

const compCards = [
  { label: "Monthly Payroll", value: "₹28.4L", color: "bg-purple-50 border border-purple-100", text: "text-purple-700" },
  { label: "Pending Salaries", value: 3, color: "bg-yellow-50 border border-yellow-100", text: "text-yellow-700" },
  { label: "Incentives Released", value: "₹2.1L", color: "bg-green-50 border border-green-100", text: "text-green-700" },
];

const hiringFunnelData = [
  { stage: "Applied", count: 74 },
  { stage: "Screening", count: 42 },
  { stage: "Interview", count: 18 },
  { stage: "Selected", count: 6 },
  { stage: "Joined", count: 4 },
];

const monthlyHiringTrend = [
  { month: "Dec", hired: 5 },
  { month: "Jan", hired: 8 },
  { month: "Feb", hired: 6 },
  { month: "Mar", hired: 10 },
  { month: "Apr", hired: 7 },
  { month: "May", hired: 9 },
];

const deptEmployeeCount = [
  { dept: "Engineering", count: 38 },
  { dept: "Sales", count: 24 },
  { dept: "Marketing", count: 18 },
  { dept: "HR", count: 12 },
  { dept: "Finance", count: 10 },
  { dept: "Operations", count: 15 },
  { dept: "Design", count: 9 },
  { dept: "Others", count: 16 },
];

const attendanceWeek = [
  { day: "Mon", pct: 94 },
  { day: "Tue", pct: 91 },
  { day: "Wed", pct: 88 },
  { day: "Thu", pct: 85 },
  { day: "Fri", pct: 79 },
];

const leaveTrends = [
  { month: "Dec", Casual: 8, Sick: 5, Emergency: 2 },
  { month: "Jan", Casual: 10, Sick: 7, Emergency: 3 },
  { month: "Feb", Casual: 6, Sick: 9, Emergency: 1 },
  { month: "Mar", Casual: 12, Sick: 6, Emergency: 4 },
  { month: "Apr", Casual: 9, Sick: 4, Emergency: 2 },
  { month: "May", Casual: 11, Sick: 8, Emergency: 3 },
];

const goalCompletion = [
  { label: "Not Started", pct: 20, color: "bg-gray-400" },
  { label: "In Progress", pct: 55, color: "bg-[#4F3CC9]" },
  { label: "Completed", pct: 25, color: "bg-green-500" },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Welcome back! Here&apos;s your HR overview for today.</p>
      </div>

      {/* Employee Overview */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Employee Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {employeeOverview.map((c) => (
            <div key={c.label} className={`bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-2`}>
              <div className={`w-8 h-8 rounded-lg ${c.color} flex items-center justify-center`}>
                <span className={`text-xs font-bold ${c.text}`}>{typeof c.value === "number" ? c.value : "~"}</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{c.value}</p>
              <p className="text-xs text-gray-500">{c.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Attendance Overview */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Attendance Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          {attendanceOverview.map((c) => (
            <div key={c.label} className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-2">
              <div className={`w-8 h-8 rounded-lg ${c.color} flex items-center justify-center`}>
                <span className={`text-xs font-bold ${c.text}`}>A</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{c.value}</p>
              <p className="text-xs text-gray-500">{c.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Hiring Overview */}
      <div>
        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Hiring Overview</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {hiringOverview.map((c) => (
            <div key={c.label} className="bg-white rounded-2xl shadow-sm p-4 flex flex-col gap-2">
              <div className={`w-8 h-8 rounded-lg ${c.color} flex items-center justify-center`}>
                <span className={`text-xs font-bold ${c.text}`}>H</span>
              </div>
              <p className="text-xl font-bold text-gray-900">{c.value}</p>
              <p className="text-xs text-gray-500">{c.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Leave + Compensation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Leave Summary</h2>
          <div className="grid grid-cols-3 gap-3">
            {leaveCards.map((c) => (
              <div key={c.label} className={`${c.color} rounded-2xl p-4`}>
                <p className="text-2xl font-bold text-gray-900">{c.value}</p>
                <p className={`text-xs font-medium mt-1 ${c.text}`}>{c.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wide mb-3">Compensation Summary</h2>
          <div className="grid grid-cols-3 gap-3">
            {compCards.map((c) => (
              <div key={c.label} className={`${c.color} rounded-2xl p-4`}>
                <p className="text-2xl font-bold text-gray-900">{c.value}</p>
                <p className={`text-xs font-medium mt-1 ${c.text}`}>{c.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Analytics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Hiring Funnel */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Hiring Funnel</h2>
          <div className="space-y-3">
            {hiringFunnelData.map((item) => {
              const pct = Math.round((item.count / hiringFunnelData[0].count) * 100);
              return (
                <div key={item.stage}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-gray-600">{item.stage}</span>
                    <span className="font-semibold text-gray-800">{item.count}</span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className="h-2 rounded-full bg-[#4F3CC9]" style={{ width: `${pct}%` }} />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Monthly Hiring Trend */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Monthly Hiring Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyHiringTrend}>
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)", fontSize: "12px" }} />
              <Line type="monotone" dataKey="hired" stroke="#4F3CC9" strokeWidth={2.5} dot={{ fill: "#4F3CC9", r: 4 }} activeDot={{ r: 6 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Dept-wise Employee Count */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Department-wise Employee Count</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={deptEmployeeCount} layout="vertical" barSize={10}>
              <XAxis type="number" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="dept" tick={{ fontSize: 11, fill: "#6B7280" }} axisLine={false} tickLine={false} width={80} />
              <Tooltip contentStyle={{ borderRadius: "10px", border: "none", fontSize: "12px" }} />
              <Bar dataKey="count" name="Employees" fill="#4F3CC9" radius={[0, 4, 4, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Attendance % This Week */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Attendance % This Week</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={attendanceWeek}>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px" }} formatter={(v) => [`${v}%`, "Attendance"]} />
              <Bar dataKey="pct" name="Attendance %" fill="#7C63DC" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Leave Trends */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-4">Leave Trends (Last 6 Months)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <LineChart data={leaveTrends}>
            <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <Tooltip contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px" }} />
            <Line type="monotone" dataKey="Casual" stroke="#4F3CC9" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Sick" stroke="#F87171" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Emergency" stroke="#FBBF24" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
        <div className="flex gap-6 mt-2">
          <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-[#4F3CC9] inline-block" />Casual</span>
          <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-[#F87171] inline-block" />Sick</span>
          <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-3 rounded-sm bg-[#FBBF24] inline-block" />Emergency</span>
        </div>
      </div>

      {/* Goal Completion */}
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h2 className="text-base font-semibold text-gray-900 mb-6">Goal Completion</h2>
        <div className="grid grid-cols-3 gap-6">
          {goalCompletion.map((g) => (
            <div key={g.label} className="flex flex-col items-center gap-3">
              <div className="relative w-24 h-24">
                <svg viewBox="0 0 36 36" className="w-24 h-24 -rotate-90">
                  <circle cx="18" cy="18" r="15.9" fill="none" stroke="#E5E7EB" strokeWidth="3.5" />
                  <circle
                    cx="18" cy="18" r="15.9" fill="none"
                    stroke={g.color === "bg-gray-400" ? "#9CA3AF" : g.color === "bg-[#4F3CC9]" ? "#4F3CC9" : "#22C55E"}
                    strokeWidth="3.5"
                    strokeDasharray={`${g.pct} ${100 - g.pct}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-gray-800">{g.pct}%</span>
                </div>
              </div>
              <p className="text-sm font-medium text-gray-600">{g.label}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

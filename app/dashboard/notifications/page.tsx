"use client";
import { useState } from "react";
import { Plus, X, Bell, CalendarOff, Clock, DollarSign, Briefcase, Megaphone } from "lucide-react";

type NotifType = "Leave" | "Attendance" | "Payroll" | "Announcement" | "Interview" | "General";
type NotifStatus = "Sent" | "Scheduled" | "Draft";

interface Notification {
  id: string;
  title: string;
  message: string;
  type: NotifType;
  target: string;
  sentVia: string;
  date: string;
  status: NotifStatus;
}

const initNotifs: Notification[] = [
  { id: "1", title: "May Payroll Processed", message: "Salaries for May 2026 have been processed and credited.", type: "Payroll", target: "All", sentVia: "Both", date: "2026-05-31", status: "Sent" },
  { id: "2", title: "Leave Policy Update", message: "Emergency leave policy has been updated effective June 1, 2026.", type: "Leave", target: "Employees Only", sentVia: "Dashboard", date: "2026-05-25", status: "Sent" },
  { id: "3", title: "Interview Round 2 Scheduled", message: "Round 2 interviews for Engineering positions are scheduled for May 28.", type: "Interview", target: "HR Only", sentVia: "Email", date: "2026-05-24", status: "Sent" },
  { id: "4", title: "Attendance Reminder", message: "Please ensure your attendance is marked before 10:00 AM daily.", type: "Attendance", target: "Employees Only", sentVia: "Dashboard", date: "2026-05-23", status: "Sent" },
  { id: "5", title: "Company Picnic Announcement", message: "The annual company picnic is scheduled for June 15. Save the date!", type: "Announcement", target: "All", sentVia: "Both", date: "2026-05-20", status: "Sent" },
  { id: "6", title: "Q2 Performance Reviews", message: "Q2 performance review meetings will begin from June 5.", type: "General", target: "All", sentVia: "Email", date: "2026-06-01", status: "Scheduled" },
  { id: "7", title: "Public Holiday Notice", message: "June 7 is a public holiday. Offices will remain closed.", type: "Announcement", target: "All", sentVia: "Both", date: "2026-05-28", status: "Scheduled" },
  { id: "8", title: "Welcome New Joiners", message: "Please join us in welcoming Nikhil Bansal and Rahul Yadav to the team!", type: "Announcement", target: "All", sentVia: "Dashboard", date: "", status: "Draft" },
];

const typeIcon: Record<NotifType, React.FC<{ size: number; className?: string }>> = {
  Leave: CalendarOff,
  Attendance: Clock,
  Payroll: DollarSign,
  Announcement: Megaphone,
  Interview: Briefcase,
  General: Bell,
};

const typeColor: Record<NotifType, string> = {
  Leave: "bg-yellow-100 text-yellow-600",
  Attendance: "bg-orange-100 text-orange-600",
  Payroll: "bg-green-100 text-green-600",
  Announcement: "bg-purple-100 text-purple-600",
  Interview: "bg-blue-100 text-blue-600",
  General: "bg-gray-100 text-gray-600",
};

const statusColor: Record<NotifStatus, string> = {
  Sent: "bg-green-100 text-green-700",
  Scheduled: "bg-blue-100 text-blue-700",
  Draft: "bg-gray-100 text-gray-600",
};

const tabs = ["All", "Announcements", "Leave", "Attendance", "Payroll", "Interview"] as const;

const blankForm = { title: "", message: "", type: "Announcement" as NotifType, target: "All", sendDashboard: true, sendEmail: false };

export default function NotificationsPage() {
  const [notifs] = useState<Notification[]>(initNotifs);
  const [activeTab, setActiveTab] = useState<typeof tabs[number]>("All");
  const [showCompose, setShowCompose] = useState(false);
  const [form, setForm] = useState({ ...blankForm });

  const filtered = notifs.filter((n) => {
    if (activeTab === "All") return true;
    return n.type === activeTab;
  });

  function timeAgo(date: string) {
    if (!date) return "Draft";
    const d = new Date(date);
    const now = new Date(2026, 4, 23);
    const diff = Math.floor((now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24));
    if (diff === 0) return "Today";
    if (diff < 0) return `In ${Math.abs(diff)} days`;
    if (diff === 1) return "Yesterday";
    return `${diff} days ago`;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Notifications</h1>
          <p className="text-gray-500 text-sm mt-1">Compose and manage HR announcements</p>
        </div>
        <button onClick={() => setShowCompose(true)} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium">
          <Plus size={16} /> Compose Announcement
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1 bg-white rounded-2xl shadow-sm p-1 w-fit flex-wrap">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition ${activeTab === t ? "bg-[#4F3CC9] text-white" : "text-gray-500 hover:text-gray-800"}`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Notification Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((n) => {
          const IconComp = typeIcon[n.type];
          return (
            <div key={n.id} className="bg-white rounded-2xl shadow-sm p-5 flex gap-4">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${typeColor[n.type]}`}>
                <IconComp size={18} />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <p className="font-semibold text-gray-900 text-sm">{n.title}</p>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium flex-shrink-0 ${statusColor[n.status]}`}>{n.status}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1 line-clamp-2">{n.message}</p>
                <div className="flex items-center gap-3 mt-2">
                  <span className="text-xs text-gray-400">To: {n.target}</span>
                  <span className="text-xs text-gray-300">•</span>
                  <span className="text-xs text-gray-400">{timeAgo(n.date)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Notification History Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b">
          <h2 className="text-base font-semibold text-gray-900">Notification History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Title</th>
                <th className="px-4 py-3 text-left">Type</th>
                <th className="px-4 py-3 text-left">Target</th>
                <th className="px-4 py-3 text-left">Sent Via</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((n) => (
                <tr key={n.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium">{n.title}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColor[n.type]}`}>{n.type}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{n.target}</td>
                  <td className="px-4 py-3 text-gray-600">{n.sentVia}</td>
                  <td className="px-4 py-3 text-gray-600">{n.date || "-"}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[n.status]}`}>{n.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowCompose(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Compose Announcement</h2>
              <button onClick={() => setShowCompose(false)}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Title</label>
                <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]" />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Message</label>
                <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] h-24 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Type</label>
                  <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as NotifType })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm">
                    {["Leave","Attendance","Payroll","Announcement","Interview","General"].map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Target</label>
                  <select value={form.target} onChange={(e) => setForm({ ...form, target: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm">
                    {["All","HR Only","Employees Only"].map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-2">Send Via</label>
                <div className="flex gap-4">
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={form.sendDashboard} onChange={(e) => setForm({ ...form, sendDashboard: e.target.checked })} className="rounded" />
                    Dashboard
                  </label>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={form.sendEmail} onChange={(e) => setForm({ ...form, sendEmail: e.target.checked })} className="rounded" />
                    Email
                  </label>
                </div>
              </div>
              <button onClick={() => { setShowCompose(false); setForm({ ...blankForm }); }} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold">Send Announcement</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

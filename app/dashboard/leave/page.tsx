"use client";
import { useState, useEffect, useCallback } from "react";
import { Eye, Pencil, X } from "lucide-react";

const LEAVE_API = "/api/leave-requests";

type LeaveStatus = "Pending" | "Approved" | "Rejected";
type LeaveType = "Casual" | "Sick" | "Emergency" | "Paid";

interface LeaveRequest {
  id: string;
  empId?: string;
  name?: string;      // legacy field
  empName?: string;   // API field
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;
  hrComment?: string;
}

function displayName(r: LeaveRequest) { return r.empName ?? r.name ?? "Unknown"; }

interface LeaveBalance {
  id: string;
  name: string;
  casual: { used: number; total: number };
  sick: { used: number; total: number };
  emergency: { used: number; total: number };
  paid: { used: number; total: number };
}

const initRequests: LeaveRequest[] = [
  { id: "LR001", name: "Arjun Sharma", leaveType: "Casual", startDate: "2026-05-26", endDate: "2026-05-27", days: 2, reason: "Personal work", status: "Pending", appliedOn: "2026-05-22" },
  { id: "LR002", name: "Priya Patel", leaveType: "Sick", startDate: "2026-05-20", endDate: "2026-05-22", days: 3, reason: "Fever and cold", status: "Approved", appliedOn: "2026-05-19" },
  { id: "LR003", name: "Vikram Mehta", leaveType: "Emergency", startDate: "2026-05-18", endDate: "2026-05-18", days: 1, reason: "Family emergency", status: "Approved", appliedOn: "2026-05-17" },
  { id: "LR004", name: "Kavya Reddy", leaveType: "Casual", startDate: "2026-06-02", endDate: "2026-06-04", days: 3, reason: "Travel plans", status: "Pending", appliedOn: "2026-05-21" },
  { id: "LR005", name: "Suresh Nair", leaveType: "Paid", startDate: "2026-05-28", endDate: "2026-06-01", days: 5, reason: "Annual leave", status: "Approved", appliedOn: "2026-05-15" },
  { id: "LR006", name: "Deepa Krishnan", leaveType: "Sick", startDate: "2026-05-24", endDate: "2026-05-24", days: 1, reason: "Medical appointment", status: "Pending", appliedOn: "2026-05-23" },
  { id: "LR007", name: "Mohit Agarwal", leaveType: "Emergency", startDate: "2026-05-10", endDate: "2026-05-11", days: 2, reason: "Hospital visit", status: "Rejected", appliedOn: "2026-05-09" },
  { id: "LR008", name: "Ananya Singh", leaveType: "Casual", startDate: "2026-06-10", endDate: "2026-06-12", days: 3, reason: "Holiday", status: "Pending", appliedOn: "2026-05-22" },
  { id: "LR009", name: "Ravi Kumar", leaveType: "Paid", startDate: "2026-05-05", endDate: "2026-05-08", days: 4, reason: "Vacation", status: "Approved", appliedOn: "2026-04-28" },
  { id: "LR010", name: "Karan Singh", leaveType: "Sick", startDate: "2026-05-01", endDate: "2026-05-01", days: 1, reason: "Unwell", status: "Rejected", appliedOn: "2026-04-30" },
];

const initBalances: LeaveBalance[] = [
  { id: "1", name: "Arjun Sharma",   casual: { used: 3, total: 12 }, sick: { used: 1, total: 10 }, emergency: { used: 0, total: 3 }, paid: { used: 5, total: 15 } },
  { id: "2", name: "Priya Patel",    casual: { used: 2, total: 12 }, sick: { used: 3, total: 10 }, emergency: { used: 0, total: 3 }, paid: { used: 2, total: 15 } },
  { id: "3", name: "Ravi Kumar",     casual: { used: 1, total: 12 }, sick: { used: 0, total: 10 }, emergency: { used: 1, total: 3 }, paid: { used: 4, total: 15 } },
  { id: "4", name: "Ananya Singh",   casual: { used: 0, total: 12 }, sick: { used: 2, total: 10 }, emergency: { used: 0, total: 3 }, paid: { used: 0, total: 15 } },
  { id: "5", name: "Vikram Mehta",   casual: { used: 4, total: 12 }, sick: { used: 1, total: 10 }, emergency: { used: 1, total: 3 }, paid: { used: 6, total: 15 } },
  { id: "6", name: "Kavya Reddy",    casual: { used: 0, total: 12 }, sick: { used: 0, total: 10 }, emergency: { used: 0, total: 3 }, paid: { used: 0, total: 15 } },
  { id: "7", name: "Suresh Nair",    casual: { used: 2, total: 12 }, sick: { used: 0, total: 10 }, emergency: { used: 0, total: 3 }, paid: { used: 5, total: 15 } },
  { id: "8", name: "Deepa Krishnan", casual: { used: 1, total: 12 }, sick: { used: 1, total: 10 }, emergency: { used: 0, total: 3 }, paid: { used: 0, total: 15 } },
];

const statusColor: Record<LeaveStatus, string> = {
  Pending:  "bg-yellow-100 text-yellow-700",
  Approved: "bg-green-100 text-green-700",
  Rejected: "bg-red-100 text-red-700",
};
const typeColor: Record<LeaveType, string> = {
  Casual:    "bg-blue-100 text-blue-700",
  Sick:      "bg-orange-100 text-orange-700",
  Emergency: "bg-red-100 text-red-700",
  Paid:      "bg-purple-100 text-purple-700",
};
const typeChipColor: Record<LeaveType, string> = {
  Casual:    "bg-blue-500",
  Sick:      "bg-orange-400",
  Emergency: "bg-red-500",
  Paid:      "bg-purple-500",
};

const today = new Date(2026, 4, 23);
const daysInMonth = new Date(2026, 5, 0).getDate();
const firstDay = new Date(2026, 4, 1).getDay();

function initials(name: string) {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2).toUpperCase();
}

export default function LeavePage() {
  const [requests, setRequests] = useState<LeaveRequest[]>(initRequests);
  const [balances, setBalances] = useState<LeaveBalance[]>(initBalances);
  const [hrComments, setHrComments] = useState<Record<string, string>>({});
  const [actionToast, setActionToast] = useState<string | null>(null);

  // Leave balance edit modal
  const [editBal, setEditBal] = useState<LeaveBalance | null>(null);
  const [editBalForm, setEditBalForm] = useState<LeaveBalance | null>(null);

  // Override modal
  const [showOverride, setShowOverride] = useState(false);
  const [overrideForm, setOverrideForm] = useState({ employee: "", startDate: "", endDate: "", reason: "", approveImmediately: false });

  // View modal
  const [viewReq, setViewReq] = useState<LeaveRequest | null>(null);

  // ── API sync ──────────────────────────────────────────────────────────────
  const loadRequests = useCallback(() => {
    fetch(LEAVE_API)
      .then((r) => r.json())
      .then((data: LeaveRequest[]) =>
        setRequests(data.sort((a, b) => b.appliedOn.localeCompare(a.appliedOn)))
      )
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 8000);
    return () => clearInterval(interval);
  }, [loadRequests]);

  async function approve(id: string) {
    const comment = hrComments[id] ?? "";
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status: "Approved", hrComment: comment } : r));
    try {
      await fetch(`${LEAVE_API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Approved", hrComment: comment }),
      });
      setActionToast("Request approved and employee notified.");
    } catch { setActionToast("Approved locally — sync pending."); }
    setTimeout(() => setActionToast(null), 3000);
  }

  async function reject(id: string) {
    const comment = hrComments[id] ?? "";
    setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status: "Rejected", hrComment: comment } : r));
    try {
      await fetch(`${LEAVE_API}/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Rejected", hrComment: comment }),
      });
      setActionToast("Request rejected and employee notified.");
    } catch { setActionToast("Rejected locally — sync pending."); }
    setTimeout(() => setActionToast(null), 3000);
  }

  const pending  = requests.filter((r) => r.status === "Pending").length;
  const approved = requests.filter((r) => r.status === "Approved").length;
  const rejected = requests.filter((r) => r.status === "Rejected").length;

  function openEditBal(b: LeaveBalance) { setEditBal(b); setEditBalForm({ ...b, casual: { ...b.casual }, sick: { ...b.sick }, emergency: { ...b.emergency }, paid: { ...b.paid } }); }
  function saveEditBal() {
    if (!editBalForm) return;
    setBalances(balances.map((b) => b.id === editBalForm.id ? editBalForm : b));
    setEditBal(null); setEditBalForm(null);
  }

  // Build calendar: day → list of { name, leaveType }
  const calendarLeaves: Record<number, { name: string; leaveType: LeaveType }[]> = {};
  requests.filter((r) => r.status === "Approved").forEach((r) => {
    const start = new Date(r.startDate);
    const end   = new Date(r.endDate);
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      if (d.getMonth() === 4) {
        const day = d.getDate();
        if (!calendarLeaves[day]) calendarLeaves[day] = [];
        calendarLeaves[day].push({ name: displayName(r), leaveType: r.leaveType as LeaveType });
      }
    }
  });

  const TABS = ["Leave Requests", "Leave Balances", "Leave Calendar"] as const;
  type Tab = typeof TABS[number];
  const [activeTab, setActiveTab] = useState<Tab>("Leave Requests");

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leave Management</h1>
          <p className="text-gray-500 text-sm mt-1">Manage leave requests and balances</p>
        </div>
        <button onClick={() => setShowOverride(true)} className="bg-red-500 text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-red-600">Emergency Override</button>
      </div>

      {/* Overview Cards — always visible */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Pending Requests", value: pending,          color: "bg-yellow-50 border border-yellow-100", text: "text-yellow-700" },
          { label: "Approved",         value: approved,         color: "bg-green-50 border border-green-100",  text: "text-green-700"  },
          { label: "Rejected",         value: rejected,         color: "bg-red-50 border border-red-100",      text: "text-red-700"    },
          { label: "Total Requests",   value: requests.length,  color: "bg-purple-50 border border-purple-100",text: "text-purple-700" },
        ].map((c) => (
          <div key={c.label} className={`${c.color} rounded-2xl p-5`}>
            <p className={`text-2xl font-bold ${c.text}`}>{c.value}</p>
            <p className="text-sm text-gray-600 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Tab Container */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        {/* Tab Bar */}
        <div className="flex border-b border-gray-100">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3.5 text-sm font-medium transition-all relative whitespace-nowrap ${
                activeTab === tab ? "text-[#4F3CC9]" : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4F3CC9] rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* ── Leave Requests ── */}
        {activeTab === "Leave Requests" && (
          <div>
            {actionToast && (
              <div className="mx-4 mt-4 px-4 py-2.5 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm font-medium">
                {actionToast}
              </div>
            )}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 text-left">Employee</th>
                    <th className="px-4 py-3 text-left">Leave Type</th>
                    <th className="px-4 py-3 text-left">Start</th>
                    <th className="px-4 py-3 text-left">End</th>
                    <th className="px-4 py-3 text-left">Days</th>
                    <th className="px-4 py-3 text-left">Reason</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Applied On</th>
                    <th className="px-4 py-3 text-left">HR Comment</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {requests.map((r) => (
                    <tr key={r.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium whitespace-nowrap">{displayName(r)}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${typeColor[r.leaveType as LeaveType] ?? "bg-gray-100 text-gray-700"}`}>{r.leaveType}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{r.startDate}</td>
                      <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{r.endDate}</td>
                      <td className="px-4 py-3 text-gray-600">{r.days}</td>
                      <td className="px-4 py-3 text-gray-600 max-w-[140px] truncate">{r.reason}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[r.status]}`}>{r.status}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{r.appliedOn}</td>
                      <td className="px-4 py-3 min-w-[160px]">
                        {r.status === "Pending" ? (
                          <input
                            placeholder="Comment (optional)…"
                            value={hrComments[r.id] ?? ""}
                            onChange={(e) => setHrComments((p) => ({ ...p, [r.id]: e.target.value }))}
                            className="w-full text-xs px-2 py-1.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-1 focus:ring-[#4F3CC9]"
                          />
                        ) : (
                          <span className="text-xs text-gray-500">{r.hrComment || "—"}</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        {r.status === "Pending" ? (
                          <div className="flex gap-1">
                            <button onClick={() => approve(r.id)} className="px-2 py-1 rounded-lg bg-green-100 text-green-700 text-xs font-medium hover:bg-green-200">Approve</button>
                            <button onClick={() => reject(r.id)} className="px-2 py-1 rounded-lg bg-red-100 text-red-600 text-xs font-medium hover:bg-red-200">Reject</button>
                          </div>
                        ) : (
                          <button onClick={() => setViewReq(r)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Eye size={14} /></button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Leave Balances ── */}
        {activeTab === "Leave Balances" && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                  <th className="px-4 py-3 text-left">Employee</th>
                  <th className="px-4 py-3 text-center">Casual (Used/Total)</th>
                  <th className="px-4 py-3 text-center">Sick</th>
                  <th className="px-4 py-3 text-center">Emergency</th>
                  <th className="px-4 py-3 text-center">Paid</th>
                  <th className="px-4 py-3 text-left">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {balances.map((b) => (
                  <tr key={b.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium">{b.name}</td>
                    {[b.casual, b.sick, b.emergency, b.paid].map((lb, i) => (
                      <td key={i} className="px-4 py-3 text-center text-gray-600 text-xs">{lb.used}/{lb.total}</td>
                    ))}
                    <td className="px-4 py-3">
                      <button onClick={() => openEditBal(b)} className="flex items-center gap-1 text-xs text-[#4F3CC9] hover:underline">
                        <Pencil size={11} /> Edit
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* ── Leave Calendar ── */}
        {activeTab === "Leave Calendar" && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-5">
              <h2 className="text-base font-semibold text-gray-900">Leave Calendar — May 2026</h2>
              <div className="flex gap-4">
                {(["Casual","Sick","Emergency","Paid"] as LeaveType[]).map((t) => (
                  <span key={t} className="flex items-center gap-1.5 text-xs text-gray-500">
                    <span className={`w-2.5 h-2.5 rounded-full ${typeChipColor[t]}`} />{t}
                  </span>
                ))}
                <span className="flex items-center gap-1.5 text-xs text-gray-500">
                  <span className="w-4 h-4 rounded-md bg-[#4F3CC9] inline-block" />Today
                </span>
              </div>
            </div>
            <div className="grid grid-cols-7 mb-1">
              {["Sun","Mon","Tue","Wed","Thu","Fri","Sat"].map((d, i) => (
                <div key={d} className={`text-center text-xs font-semibold py-2 ${i === 0 || i === 6 ? "text-red-400" : "text-gray-500"}`}>{d}</div>
              ))}
            </div>
            <div className="grid grid-cols-7 gap-1">
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`e${i}`} className="min-h-[80px] rounded-xl bg-gray-50/50" />
              ))}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const day = i + 1;
                const isToday = day === today.getDate();
                const dayLeaves = calendarLeaves[day] ?? [];
                const dayOfWeek = (firstDay + i) % 7;
                const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;
                return (
                  <div
                    key={day}
                    className={`min-h-[80px] rounded-xl p-1.5 flex flex-col gap-1 border transition-all
                      ${isToday ? "border-[#4F3CC9] bg-[#EDE9FF]" : isWeekend ? "bg-red-50/40 border-red-100" : "border-gray-100 bg-white hover:border-[#4F3CC9]/30 hover:bg-[#F5F3FF]/60"}`}
                  >
                    <span className={`text-xs font-semibold self-end px-1 ${isToday ? "text-[#4F3CC9]" : isWeekend ? "text-red-400" : "text-gray-500"}`}>
                      {day}
                    </span>
                    <div className="flex flex-col gap-0.5">
                      {dayLeaves.slice(0, 2).map((lv, j) => (
                        <div
                          key={j}
                          title={`${lv.name} — ${lv.leaveType}`}
                          className={`flex items-center gap-1 rounded-md px-1 py-0.5 text-white text-[9px] font-medium truncate ${typeChipColor[lv.leaveType]}`}
                        >
                          <span className="shrink-0 w-3.5 h-3.5 rounded-full bg-white/30 flex items-center justify-center text-[8px] font-bold">
                            {initials(lv.name)}
                          </span>
                          <span className="truncate">{lv.name.split(" ")[0]}</span>
                        </div>
                      ))}
                      {dayLeaves.length > 2 && (
                        <div className="text-[9px] text-gray-400 pl-1">+{dayLeaves.length - 2} more</div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="mt-4 flex items-center gap-6 pt-3 border-t border-gray-100">
              <span className="text-xs text-gray-500">
                <span className="font-semibold text-gray-700">{Object.keys(calendarLeaves).length}</span> days with approved leaves this month
              </span>
              <span className="text-xs text-gray-500">
                <span className="font-semibold text-gray-700">{requests.filter(r => r.status === "Approved").length}</span> approved requests
              </span>
            </div>
          </div>
        )}

      </div>{/* end tab container */}

      {/* Edit Leave Balance Modal */}
      {editBal && editBalForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => { setEditBal(null); setEditBalForm(null); }}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b">
              <div>
                <h2 className="text-base font-bold text-gray-900">Edit Leave Balance</h2>
                <p className="text-xs text-gray-500 mt-0.5">{editBal.name}</p>
              </div>
              <button onClick={() => { setEditBal(null); setEditBalForm(null); }}><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              {([
                { key: "casual",    label: "Casual Leave",    color: "text-blue-600"   },
                { key: "sick",      label: "Sick Leave",      color: "text-orange-500" },
                { key: "emergency", label: "Emergency Leave", color: "text-red-600"    },
                { key: "paid",      label: "Paid Leave",      color: "text-purple-600" },
              ] as { key: keyof Omit<LeaveBalance, "id"|"name">; label: string; color: string }[]).map(({ key, label, color }) => (
                <div key={key} className="flex items-center justify-between gap-4 bg-gray-50 rounded-xl px-4 py-3">
                  <span className={`text-sm font-medium ${color} w-36`}>{label}</span>
                  <div className="flex items-center gap-2">
                    <div className="flex flex-col items-center gap-0.5">
                      <label className="text-[10px] text-gray-400">Used</label>
                      <input
                        type="number" min={0}
                        value={editBalForm[key].used}
                        onChange={(e) => setEditBalForm({ ...editBalForm, [key]: { ...editBalForm[key], used: Number(e.target.value) } })}
                        className="w-14 text-center border border-gray-200 rounded-lg py-1 text-sm focus:outline-none focus:border-[#4F3CC9]"
                      />
                    </div>
                    <span className="text-gray-400 text-sm mt-4">/</span>
                    <div className="flex flex-col items-center gap-0.5">
                      <label className="text-[10px] text-gray-400">Total</label>
                      <input
                        type="number" min={0}
                        value={editBalForm[key].total}
                        onChange={(e) => setEditBalForm({ ...editBalForm, [key]: { ...editBalForm[key], total: Number(e.target.value) } })}
                        className="w-14 text-center border border-gray-200 rounded-lg py-1 text-sm focus:outline-none focus:border-[#4F3CC9]"
                      />
                    </div>
                  </div>
                </div>
              ))}
              <button onClick={saveEditBal} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold text-sm hover:bg-[#3d2fa8]">
                Save Balance
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Leave Request Modal */}
      {viewReq && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setViewReq(null)}>
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b">
              <h2 className="text-base font-bold text-gray-900">Leave Details</h2>
              <button onClick={() => setViewReq(null)}><X size={18} /></button>
            </div>
            <div className="p-5 space-y-3">
              {[
                ["Employee",   displayName(viewReq)],
                ["Leave Type", viewReq.leaveType],
                ["Start Date", viewReq.startDate],
                ["End Date",   viewReq.endDate],
                ["Days",       String(viewReq.days)],
                ["Reason",     viewReq.reason],
                ["Status",     viewReq.status],
                ["Applied On", viewReq.appliedOn],
              ].map(([label, val]) => (
                <div key={label} className="flex justify-between text-sm">
                  <span className="text-gray-400">{label}</span>
                  <span className="font-medium text-gray-800">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Emergency Override Modal */}
      {showOverride && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowOverride(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Emergency Leave Override</h2>
              <button onClick={() => setShowOverride(false)}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Employee</label>
                <select value={overrideForm.employee} onChange={(e) => setOverrideForm({ ...overrideForm, employee: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm">
                  <option value="">Select employee...</option>
                  {initBalances.map((b) => <option key={b.id}>{b.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Leave Type</label>
                <input value="Emergency" readOnly className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm bg-gray-50" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Start Date</label>
                  <input type="date" value={overrideForm.startDate} onChange={(e) => setOverrideForm({ ...overrideForm, startDate: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">End Date</label>
                  <input type="date" value={overrideForm.endDate} onChange={(e) => setOverrideForm({ ...overrideForm, endDate: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Override Reason</label>
                <textarea value={overrideForm.reason} onChange={(e) => setOverrideForm({ ...overrideForm, reason: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none h-20 resize-none" />
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={overrideForm.approveImmediately} onChange={(e) => setOverrideForm({ ...overrideForm, approveImmediately: e.target.checked })} className="rounded" />
                <span className="text-sm text-gray-700">Approve immediately</span>
              </label>
              <button onClick={() => setShowOverride(false)} className="w-full bg-red-500 text-white rounded-xl py-2.5 font-semibold hover:bg-red-600">Apply Override</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

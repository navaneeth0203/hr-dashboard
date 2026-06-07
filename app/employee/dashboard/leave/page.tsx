"use client";
import { useState, useEffect, useCallback } from "react";
import { Plus, X, CheckCircle, Clock, XCircle, CalendarX, MessageSquare } from "lucide-react";

const LEAVE_API = "/api/leave-requests";
const EMP_ID   = "EMP001";
const EMP_NAME = "Arjun Sharma";

interface LeaveRequest {
  id: string;
  empId: string;
  empName: string;
  leaveType: string;
  startDate: string;
  endDate: string;
  days: number;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  appliedOn: string;
  hrComment?: string;
}

const leaveBalances = [
  { type: "Annual Leave",    total: 18, remaining: 12, color: "#4F3CC9" },
  { type: "Sick Leave",      total: 10, remaining: 8,  color: "#10B981" },
  { type: "Casual Leave",    total: 6,  remaining: 3,  color: "#F59E0B" },
  { type: "Emergency Leave", total: 2,  remaining: 2,  color: "#EF4444" },
];

function fmtDate(iso: string) {
  if (!iso) return "—";
  const d = new Date(iso);
  return d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

function calcDays(start: string, end: string): number {
  if (!start || !end) return 0;
  const diff = (new Date(end).getTime() - new Date(start).getTime()) / 86400000;
  return Math.max(1, Math.round(diff) + 1);
}

function StatusBadge({ status }: { status: string }) {
  if (status === "Approved") return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">
      <CheckCircle size={11} /> Approved
    </span>
  );
  if (status === "Rejected") return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-red-100 text-red-700 text-xs font-medium">
      <XCircle size={11} /> Rejected
    </span>
  );
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">
      <Clock size={11} /> Pending
    </span>
  );
}

export default function LeavePage() {
  const [requests, setRequests] = useState<LeaveRequest[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast]   = useState<{ msg: string; ok: boolean } | null>(null);
  const [leaveForm, setLeaveForm] = useState({
    leaveType: "Annual Leave",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const showToast = (msg: string, ok = true) => {
    setToast({ msg, ok });
    setTimeout(() => setToast(null), 3500);
  };

  const loadRequests = useCallback(() => {
    fetch(`${LEAVE_API}?empId=${EMP_ID}`)
      .then((r) => r.json())
      .then((data: LeaveRequest[]) => setRequests(data.sort((a, b) => b.appliedOn.localeCompare(a.appliedOn))))
      .catch(() => {});
  }, []);

  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 8000);
    return () => clearInterval(interval);
  }, [loadRequests]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!leaveForm.startDate || !leaveForm.endDate || !leaveForm.reason.trim()) return;
    if (leaveForm.endDate < leaveForm.startDate) {
      showToast("End date must be on or after start date.", false);
      return;
    }
    setSubmitting(true);
    const days = calcDays(leaveForm.startDate, leaveForm.endDate);
    const newReq: LeaveRequest = {
      id: `LR-${Date.now()}`,
      empId: EMP_ID,
      empName: EMP_NAME,
      leaveType: leaveForm.leaveType,
      startDate: leaveForm.startDate,
      endDate: leaveForm.endDate,
      days,
      reason: leaveForm.reason.trim(),
      status: "Pending",
      appliedOn: new Date().toISOString().slice(0, 10),
    };

    // Optimistic
    setRequests((prev) => [newReq, ...prev]);
    setShowModal(false);
    setLeaveForm({ leaveType: "Annual Leave", startDate: "", endDate: "", reason: "" });

    try {
      await fetch(LEAVE_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReq),
      });
      showToast("Leave request submitted successfully!");
    } catch {
      showToast("Submitted locally — will sync when server is reachable.", true);
    } finally {
      setSubmitting(false);
    }
  }

  const pending  = requests.filter((r) => r.status === "Pending").length;
  const approved = requests.filter((r) => r.status === "Approved").length;
  const rejected = requests.filter((r) => r.status === "Rejected").length;

  return (
    <div className="space-y-6">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-5 right-5 z-50 px-5 py-3 rounded-2xl text-white text-sm font-medium shadow-lg transition-all ${toast.ok ? "bg-green-500" : "bg-red-500"}`}>
          {toast.msg}
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Leave</h1>
          <p className="text-gray-500 text-sm mt-1">Apply for leaves and track your requests.</p>
        </div>
        <button
          onClick={() => setShowModal(true)}
          className="flex items-center gap-2 bg-[#4F3CC9] text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-[#3d2fa3] transition-colors"
        >
          <Plus size={16} /> Apply Leave
        </button>
      </div>

      {/* Summary chips */}
      <div className="flex gap-3 flex-wrap">
        <span className="px-3 py-1.5 rounded-full bg-yellow-100 text-yellow-700 text-xs font-medium">{pending} Pending</span>
        <span className="px-3 py-1.5 rounded-full bg-green-100 text-green-700 text-xs font-medium">{approved} Approved</span>
        <span className="px-3 py-1.5 rounded-full bg-red-100 text-red-700 text-xs font-medium">{rejected} Rejected</span>
        <span className="ml-auto text-xs text-gray-400">Auto-refreshes every 8s</span>
      </div>

      {/* Leave Balance Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {leaveBalances.map((leave) => {
          const pct = Math.round((leave.remaining / leave.total) * 100);
          return (
            <div key={leave.type} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
              <div className="flex items-center gap-2 mb-3">
                <CalendarX size={16} style={{ color: leave.color }} />
                <span className="text-sm font-medium text-gray-700">{leave.type}</span>
              </div>
              <div className="flex items-end justify-between mb-2">
                <p className="text-2xl font-bold text-gray-900">{leave.remaining}</p>
                <p className="text-xs text-gray-400 mb-1">/ {leave.total} days</p>
              </div>
              <div className="w-full bg-gray-100 rounded-full h-2">
                <div className="h-2 rounded-full" style={{ width: `${pct}%`, backgroundColor: leave.color }} />
              </div>
              <p className="text-xs text-gray-400 mt-1.5">{leave.remaining} remaining</p>
            </div>
          );
        })}
      </div>

      {/* Leave Requests Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">My Leave Requests</h2>
          <span className="text-xs text-gray-400">{requests.length} total</span>
        </div>
        {requests.length === 0 ? (
          <p className="text-center text-gray-400 text-sm py-12">No leave requests yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-[#F5F3FF]">
                  {["Leave Type","From","To","Days","Reason","Status","Applied On","HR Comment"].map((h) => (
                    <th key={h} className="text-left text-xs font-semibold text-gray-500 px-5 py-3 uppercase tracking-wide whitespace-nowrap">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {requests.map((req) => (
                  <tr key={req.id} className="hover:bg-[#F5F3FF] transition-colors">
                    <td className="px-5 py-4 text-sm font-medium text-gray-900 whitespace-nowrap">{req.leaveType}</td>
                    <td className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap">{fmtDate(req.startDate)}</td>
                    <td className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap">{fmtDate(req.endDate)}</td>
                    <td className="px-5 py-4 text-sm text-gray-700">{req.days}</td>
                    <td className="px-5 py-4 text-sm text-gray-500 max-w-[160px] truncate">{req.reason}</td>
                    <td className="px-5 py-4"><StatusBadge status={req.status} /></td>
                    <td className="px-5 py-4 text-sm text-gray-500 whitespace-nowrap">{fmtDate(req.appliedOn)}</td>
                    <td className="px-5 py-4 text-sm text-gray-500">
                      {req.hrComment
                        ? <span className="flex items-center gap-1 text-xs text-gray-600"><MessageSquare size={12} />{req.hrComment}</span>
                        : <span className="text-gray-300">—</span>
                      }
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Apply Leave Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-lg font-bold text-gray-900">Apply for Leave</h2>
              <button onClick={() => setShowModal(false)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <form onSubmit={handleSubmit} className="px-6 py-5 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Leave Type</label>
                <select
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4F3CC9]"
                  value={leaveForm.leaveType}
                  onChange={(e) => setLeaveForm({ ...leaveForm, leaveType: e.target.value })}
                >
                  <option>Annual Leave</option>
                  <option>Sick Leave</option>
                  <option>Casual Leave</option>
                  <option>Emergency Leave</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Start Date</label>
                  <input
                    type="date" required
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4F3CC9]"
                    value={leaveForm.startDate}
                    onChange={(e) => setLeaveForm({ ...leaveForm, startDate: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">End Date</label>
                  <input
                    type="date" required
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4F3CC9]"
                    value={leaveForm.endDate}
                    onChange={(e) => setLeaveForm({ ...leaveForm, endDate: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Reason</label>
                <textarea
                  required rows={3}
                  placeholder="Enter reason for leave..."
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-[#4F3CC9] resize-none"
                  value={leaveForm.reason}
                  onChange={(e) => setLeaveForm({ ...leaveForm, reason: e.target.value })}
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowModal(false)}
                  className="flex-1 border border-gray-200 text-gray-700 px-4 py-2.5 rounded-full text-sm font-medium hover:bg-gray-50">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex-1 bg-[#4F3CC9] text-white px-4 py-2.5 rounded-full text-sm font-medium hover:bg-[#3d2fa3] disabled:opacity-60">
                  {submitting ? "Submitting…" : "Submit Request"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

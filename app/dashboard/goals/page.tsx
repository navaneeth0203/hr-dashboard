"use client";
import { useState } from "react";
import { Plus, Search, Eye, Pencil, Trash2, X } from "lucide-react";

type GoalStatus = "Not Started" | "In Progress" | "Completed";

interface Goal {
  id: string;
  name: string;
  assignedTo: string;
  department: string;
  kpi: string;
  deadline: string;
  progress: number;
  status: GoalStatus;
  description: string;
  notes: string;
  feedback: string;
}

const initGoals: Goal[] = [
  { id: "G001", name: "Launch Product v2.0",       assignedTo: "Arjun Sharma",   department: "Engineering", kpi: "Ship 3 major features",        deadline: "2026-09-30", progress: 45,  status: "In Progress",  description: "Complete and launch version 2 of the product with all planned features", notes: "Progress updated to 45% on May 10", feedback: "Good progress so far" },
  { id: "G002", name: "Increase Sales by 30%",     assignedTo: "Vikram Mehta",   department: "Sales",       kpi: "Close 20 deals/month",         deadline: "2026-12-31", progress: 60,  status: "In Progress",  description: "Grow quarterly sales revenue by at least 30% compared to last year", notes: "On track as of Q1", feedback: "Needs more follow-ups" },
  { id: "G003", name: "Reduce Hiring TAT",         assignedTo: "Ananya Singh",   department: "HR",          kpi: "Hire within 30 days",          deadline: "2026-06-30", progress: 100, status: "Completed",    description: "Reduce time-to-hire to under 30 days for all open positions", notes: "Completed ahead of schedule", feedback: "Excellent outcome" },
  { id: "G004", name: "Brand Awareness Campaign",  assignedTo: "Deepa Krishnan", department: "Marketing",   kpi: "10,000 impressions/week",      deadline: "2026-08-31", progress: 0,   status: "Not Started",  description: "Run a digital marketing campaign to increase brand visibility", notes: "", feedback: "" },
  { id: "G005", name: "Financial Audit FY26",      assignedTo: "Suresh Nair",    department: "Finance",     kpi: "Zero discrepancies",           deadline: "2026-07-31", progress: 30,  status: "In Progress",  description: "Complete the annual financial audit with no critical findings", notes: "Phase 1 done", feedback: "" },
  { id: "G006", name: "Design System v3",          assignedTo: "Kavya Reddy",    department: "Engineering", kpi: "100% component coverage",      deadline: "2026-10-31", progress: 0,   status: "Not Started",  description: "Build and document a comprehensive design system", notes: "", feedback: "" },
  { id: "G007", name: "Customer Support SLA",      assignedTo: "Priya Patel",    department: "Engineering", kpi: "95% tickets resolved in 24h",  deadline: "2026-09-01", progress: 80,  status: "In Progress",  description: "Achieve 95% SLA compliance for customer support tickets", notes: "Progress updated to 80% on May 15", feedback: "Almost there" },
  { id: "G008", name: "Employee Retention Program",assignedTo: "Ananya Singh",   department: "HR",          kpi: "Attrition < 5%",               deadline: "2026-12-31", progress: 50,  status: "In Progress",  description: "Design and execute employee retention initiatives", notes: "Program launched in April", feedback: "Good start" },
];

const employees = ["Arjun Sharma","Priya Patel","Ravi Kumar","Ananya Singh","Vikram Mehta","Kavya Reddy","Suresh Nair","Deepa Krishnan"];
const depts = ["Engineering","HR","Sales","Marketing","Finance","Operations"];

const statusColor: Record<GoalStatus, string> = {
  "Not Started": "bg-gray-100 text-gray-600",
  "In Progress":  "bg-blue-100 text-blue-700",
  Completed:      "bg-green-100 text-green-700",
};

const progressColor: Record<GoalStatus, string> = {
  "Not Started": "bg-gray-400",
  "In Progress":  "bg-[#4F3CC9]",
  Completed:      "bg-green-500",
};

const blank = { name: "", assignedTo: employees[0], department: depts[0], kpi: "", deadline: "", description: "", feedback: "" };

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(initGoals);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const [showAdd, setShowAdd]   = useState(false);
  const [form, setForm]         = useState({ ...blank });

  const [viewGoal, setViewGoal]   = useState<Goal | null>(null);
  const [detailProgress, setDetailProgress] = useState(0);
  const [detailNote, setDetailNote]         = useState("");

  const [editGoal, setEditGoal]   = useState<Goal | null>(null);
  const [editForm, setEditForm]   = useState({ ...blank });

  const filtered = goals.filter((g) => {
    const matchSearch = g.name.toLowerCase().includes(search.toLowerCase()) || g.assignedTo.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || g.status === statusFilter;
    return matchSearch && matchStatus;
  });

  function handleAdd() {
    const newGoal: Goal = {
      id: `G${String(goals.length + 1).padStart(3, "0")}`,
      ...form,
      progress: 0,
      status: "Not Started",
      notes: "",
      feedback: form.feedback,
    };
    setGoals([...goals, newGoal]);
    setForm({ ...blank });
    setShowAdd(false);
  }

  function openEdit(g: Goal) {
    setEditGoal(g);
    setEditForm({ name: g.name, assignedTo: g.assignedTo, department: g.department, kpi: g.kpi, deadline: g.deadline, description: g.description, feedback: g.feedback });
  }

  function handleEditSave() {
    if (!editGoal) return;
    setGoals(goals.map((g) => g.id === editGoal.id ? { ...g, ...editForm } : g));
    setEditGoal(null);
  }

  function openDetail(g: Goal) {
    setViewGoal(g);
    setDetailProgress(g.progress);
    setDetailNote("");
  }

  function saveDetail() {
    if (!viewGoal) return;
    const newStatus: GoalStatus = detailProgress === 100 ? "Completed" : detailProgress > 0 ? "In Progress" : "Not Started";
    setGoals(goals.map((g) => g.id === viewGoal.id ? { ...g, progress: detailProgress, status: newStatus, notes: g.notes + (detailNote ? `\nUpdated to ${detailProgress}% on ${new Date().toLocaleDateString()}` : "") } : g));
    setViewGoal(null);
  }

  const notStarted = goals.filter((g) => g.status === "Not Started").length;
  const inProgress  = goals.filter((g) => g.status === "In Progress").length;
  const completed   = goals.filter((g) => g.status === "Completed").length;

  const inputCls = "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]";

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Goals / KPIs</h1>
          <p className="text-gray-500 text-sm mt-1">Track employee goals and performance metrics</p>
        </div>
        <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium">
          <Plus size={16} /> Assign Goal
        </button>
      </div>

      {/* Analytics Cards */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Not Started", value: notStarted, color: "bg-gray-50 border border-gray-100",   text: "text-gray-700"  },
          { label: "In Progress",  value: inProgress,  color: "bg-blue-50 border border-blue-100",   text: "text-blue-700"  },
          { label: "Completed",   value: completed,   color: "bg-green-50 border border-green-100", text: "text-green-700" },
        ].map((c) => (
          <div key={c.label} className={`${c.color} rounded-2xl p-5`}>
            <p className={`text-3xl font-bold ${c.text}`}>{c.value}</p>
            <p className="text-sm text-gray-600 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input placeholder="Search goals..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-8 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none w-48" />
        </div>
        <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none">
          {["All", "Not Started", "In Progress", "Completed"].map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Goal Name</th>
                <th className="px-4 py-3 text-left">Assigned To</th>
                <th className="px-4 py-3 text-left">Department</th>
                <th className="px-4 py-3 text-left">KPI / Metric</th>
                <th className="px-4 py-3 text-left">Deadline</th>
                <th className="px-4 py-3 text-left">Progress</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((g) => (
                <tr key={g.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3 font-medium text-gray-900">{g.name}</td>
                  <td className="px-4 py-3 text-gray-600">{g.assignedTo}</td>
                  <td className="px-4 py-3 text-gray-600">{g.department}</td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{g.kpi}</td>
                  <td className="px-4 py-3 text-gray-600">{g.deadline}</td>
                  <td className="px-4 py-3 w-32">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5">
                        <div className={`h-1.5 rounded-full ${progressColor[g.status]}`} style={{ width: `${g.progress}%` }} />
                      </div>
                      <span className="text-xs text-gray-500 w-8">{g.progress}%</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[g.status]}`}>{g.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      <button onClick={() => openDetail(g)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-500"><Eye size={14} /></button>
                      <button onClick={() => openEdit(g)} className="p-1.5 rounded-lg hover:bg-yellow-50 text-yellow-500"><Pencil size={14} /></button>
                      <button onClick={() => setGoals(goals.filter((x) => x.id !== g.id))} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Assign Goal Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Assign Goal</h2>
              <button onClick={() => setShowAdd(false)}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Goal Name</label>
                <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className={inputCls} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Assigned Employee</label>
                  <select value={form.assignedTo} onChange={(e) => setForm({ ...form, assignedTo: e.target.value })} className={inputCls}>
                    {employees.map((e) => <option key={e}>{e}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Department</label>
                  <select value={form.department} onChange={(e) => setForm({ ...form, department: e.target.value })} className={inputCls}>
                    {depts.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Goal Description</label>
                <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={`${inputCls} h-20 resize-none`} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">KPI / Metric</label>
                  <input value={form.kpi} onChange={(e) => setForm({ ...form, kpi: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Deadline</label>
                  <input type="date" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} className={inputCls} />
                </div>
              </div>
              <button onClick={handleAdd} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold">Assign Goal</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Goal Modal */}
      {editGoal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setEditGoal(null)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-bold">Edit Goal</h2>
                <p className="text-xs text-gray-400 mt-0.5">{editGoal.id}</p>
              </div>
              <button onClick={() => setEditGoal(null)}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Goal Name</label>
                <input value={editForm.name} onChange={(e) => setEditForm({ ...editForm, name: e.target.value })} className={inputCls} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Assigned Employee</label>
                  <select value={editForm.assignedTo} onChange={(e) => setEditForm({ ...editForm, assignedTo: e.target.value })} className={inputCls}>
                    {employees.map((e) => <option key={e}>{e}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Department</label>
                  <select value={editForm.department} onChange={(e) => setEditForm({ ...editForm, department: e.target.value })} className={inputCls}>
                    {depts.map((d) => <option key={d}>{d}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Goal Description</label>
                <textarea value={editForm.description} onChange={(e) => setEditForm({ ...editForm, description: e.target.value })} className={`${inputCls} h-20 resize-none`} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">KPI / Metric</label>
                  <input value={editForm.kpi} onChange={(e) => setEditForm({ ...editForm, kpi: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Deadline</label>
                  <input type="date" value={editForm.deadline} onChange={(e) => setEditForm({ ...editForm, deadline: e.target.value })} className={inputCls} />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Manager Feedback</label>
                <textarea value={editForm.feedback} onChange={(e) => setEditForm({ ...editForm, feedback: e.target.value })} className={`${inputCls} h-16 resize-none`} />
              </div>
              <button onClick={handleEditSave} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Goal Detail Side Panel */}
      {viewGoal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-end justify-end" onClick={() => setViewGoal(null)}>
          <div className="bg-white w-[480px] h-full shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-base font-bold">{viewGoal.name}</h2>
                <p className="text-xs text-gray-500">{viewGoal.assignedTo} · {viewGoal.department}</p>
              </div>
              <button onClick={() => setViewGoal(null)}><X size={20} /></button>
            </div>
            <div className="p-6 flex-1 overflow-y-auto space-y-5">
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Description</p>
                <p className="text-sm text-gray-700">{viewGoal.description}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">KPI / Metric</p>
                <p className="text-sm text-gray-700">{viewGoal.kpi}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-1">Deadline</p>
                <p className="text-sm text-gray-700">{viewGoal.deadline}</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Update Progress</p>
                <input type="range" min={0} max={100} value={detailProgress} onChange={(e) => setDetailProgress(Number(e.target.value))} className="w-full accent-[#4F3CC9]" />
                <p className="text-sm text-[#4F3CC9] font-semibold mt-1">{detailProgress}%</p>
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Performance Notes (HR)</p>
                <textarea value={detailNote} onChange={(e) => setDetailNote(e.target.value)} className="w-full border border-gray-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]" placeholder="Add HR notes..." />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Manager Feedback</p>
                <textarea defaultValue={viewGoal.feedback} className="w-full border border-gray-200 rounded-xl p-3 text-sm h-20 resize-none focus:outline-none" placeholder="Manager feedback..." />
              </div>
              <div>
                <p className="text-xs font-semibold text-gray-500 uppercase mb-2">History Log</p>
                <div className="space-y-1 text-xs text-gray-500 bg-gray-50 rounded-xl p-3">
                  {viewGoal.notes ? viewGoal.notes.split("\n").map((n, i) => <p key={i}>• {n}</p>) : <p>No history yet.</p>}
                </div>
              </div>
              <button onClick={saveDetail} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

"use client";
import { useState } from "react";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

type SettingsTab = "Company" | "Departments" | "Leave Policies" | "Work Timings" | "Attendance Rules" | "Holiday Calendar";

const settingsTabs: SettingsTab[] = ["Company", "Departments", "Leave Policies", "Work Timings", "Attendance Rules", "Holiday Calendar"];

const initDepts = ["Engineering", "Marketing", "Sales", "HR", "Finance", "Operations", "Design"];

const initLeavePolicies = [
  { id: "1", type: "Casual Leave",   days: 12, carryForward: false, resetMonth: "January" },
  { id: "2", type: "Sick Leave",     days: 10, carryForward: false, resetMonth: "January" },
  { id: "3", type: "Emergency Leave",days: 3,  carryForward: false, resetMonth: "January" },
  { id: "4", type: "Paid Leave",     days: 15, carryForward: true,  resetMonth: "April"   },
];

const initHolidays = [
  { id: "1", name: "Republic Day",      date: "2026-01-26", day: "Monday",   type: "National"  },
  { id: "2", name: "Holi",              date: "2026-03-14", day: "Saturday", type: "National"  },
  { id: "3", name: "Ram Navami",        date: "2026-03-29", day: "Sunday",   type: "Regional"  },
  { id: "4", name: "Good Friday",       date: "2026-04-03", day: "Friday",   type: "Optional"  },
  { id: "5", name: "Independence Day",  date: "2026-08-15", day: "Saturday", type: "National"  },
  { id: "6", name: "Ganesh Chaturthi", date: "2026-08-25", day: "Tuesday",  type: "Regional"  },
  { id: "7", name: "Diwali",            date: "2026-10-19", day: "Monday",   type: "National"  },
  { id: "8", name: "Christmas",         date: "2026-12-25", day: "Friday",   type: "Optional"  },
];

const months = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const inputCls = "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState<SettingsTab>("Company");

  // Departments
  const [depts, setDepts]         = useState(initDepts);
  const [addingDept, setAddingDept] = useState(false);
  const [newDept, setNewDept]     = useState("");
  const [editDeptIdx, setEditDeptIdx] = useState<number | null>(null);
  const [editDeptVal, setEditDeptVal] = useState("");

  function addDept() {
    if (newDept.trim()) { setDepts([...depts, newDept.trim()]); setNewDept(""); setAddingDept(false); }
  }
  function removeDept(i: number) { setDepts(depts.filter((_, idx) => idx !== i)); }
  function startEditDept(i: number) { setEditDeptIdx(i); setEditDeptVal(depts[i]); }
  function saveEditDept() {
    if (editDeptIdx === null || !editDeptVal.trim()) return;
    const updated = [...depts]; updated[editDeptIdx] = editDeptVal.trim();
    setDepts(updated); setEditDeptIdx(null);
  }

  // Leave Policies
  const [leavePolicies, setLeavePolicies] = useState(initLeavePolicies);
  const [editPolicy, setEditPolicy] = useState<typeof initLeavePolicies[0] | null>(null);
  const [editPolicyForm, setEditPolicyForm] = useState({ days: 0, carryForward: false, resetMonth: "January" });

  function openEditPolicy(p: typeof initLeavePolicies[0]) {
    setEditPolicy(p);
    setEditPolicyForm({ days: p.days, carryForward: p.carryForward, resetMonth: p.resetMonth });
  }
  function saveEditPolicy() {
    if (!editPolicy) return;
    setLeavePolicies(leavePolicies.map((p) => p.id === editPolicy.id ? { ...p, ...editPolicyForm } : p));
    setEditPolicy(null);
  }

  // Holidays
  const [holidays, setHolidays]       = useState(initHolidays);
  const [showAddHoliday, setShowAddHoliday] = useState(false);
  const [holidayForm, setHolidayForm] = useState({ name: "", date: "", day: "", type: "National" });

  function addHoliday() {
    setHolidays([...holidays, { id: String(holidays.length + 1), ...holidayForm }]);
    setHolidayForm({ name: "", date: "", day: "", type: "National" });
    setShowAddHoliday(false);
  }

  // Work Timings
  const [workTimings, setWorkTimings] = useState({ start: "09:00", end: "18:00", lateThreshold: "09:30", weekOff: "Saturday & Sunday" });

  // Attendance Rules
  const [attRules, setAttRules] = useState({ minHours: "8", halfDayThreshold: "4", gracePeriod: "15", autoAbsentAfter: "30", autoMarkEnabled: false, lateNotif: true, absentNotif: true });

  // Company
  const [companyForm, setCompanyForm] = useState({ name: "HR Pulse Corp", industry: "Technology", website: "https://hrpulse.in", address: "Mumbai, Maharashtra, India" });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Settings</h1>
        <p className="text-gray-500 text-sm mt-1">Configure company, policies and attendance rules</p>
      </div>

      <div className="flex gap-4">
        {/* Left sidebar */}
        <div className="w-56 flex-shrink-0">
          <div className="bg-white rounded-2xl shadow-sm p-2 space-y-1">
            {settingsTabs.map((t) => (
              <button key={t} onClick={() => setActiveTab(t)}
                className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition ${activeTab === t ? "bg-[#EDE9FF] text-[#4F3CC9]" : "text-gray-600 hover:bg-gray-50"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1">

          {/* ── Company ── */}
          {activeTab === "Company" && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
              <h2 className="text-base font-semibold text-gray-900">Company Settings</h2>
              <div className="grid grid-cols-2 gap-4">
                {(["name","industry","website","address"] as const).map((k) => (
                  <div key={k}>
                    <label className="text-xs font-medium text-gray-600 block mb-1 capitalize">{k === "name" ? "Company Name" : k.charAt(0).toUpperCase() + k.slice(1)}</label>
                    <input value={companyForm[k]} onChange={(e) => setCompanyForm({ ...companyForm, [k]: e.target.value })} className={inputCls} />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Company Logo</label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-8 text-center text-sm text-gray-400 cursor-pointer hover:border-[#4F3CC9]">
                  Click to upload company logo (PNG/JPG)
                </div>
              </div>
              <button className="bg-[#4F3CC9] text-white rounded-xl px-6 py-2 text-sm font-medium">Save Changes</button>
            </div>
          )}

          {/* ── Departments ── */}
          {activeTab === "Departments" && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-semibold text-gray-900">Departments</h2>
                <button onClick={() => setAddingDept(true)} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium">
                  <Plus size={14} /> Add Department
                </button>
              </div>
              {addingDept && (
                <div className="flex gap-2">
                  <input value={newDept} onChange={(e) => setNewDept(e.target.value)} onKeyDown={(e) => e.key === "Enter" && addDept()} placeholder="Department name…" className={`flex-1 ${inputCls}`} />
                  <button onClick={addDept} className="bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium">Add</button>
                  <button onClick={() => setAddingDept(false)} className="border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-500">Cancel</button>
                </div>
              )}
              <div className="space-y-2">
                {depts.map((d, i) => (
                  <div key={i} className="flex items-center justify-between px-4 py-3 rounded-xl bg-gray-50">
                    {editDeptIdx === i ? (
                      <div className="flex items-center gap-2 flex-1 mr-2">
                        <input
                          value={editDeptVal}
                          onChange={(e) => setEditDeptVal(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && saveEditDept()}
                          autoFocus
                          className="flex-1 px-3 py-1.5 rounded-xl border border-[#4F3CC9] text-sm focus:outline-none"
                        />
                        <button onClick={saveEditDept} className="p-1.5 rounded-lg bg-green-100 text-green-600 hover:bg-green-200"><Check size={14} /></button>
                        <button onClick={() => setEditDeptIdx(null)} className="p-1.5 rounded-lg bg-gray-100 text-gray-500 hover:bg-gray-200"><X size={14} /></button>
                      </div>
                    ) : (
                      <span className="font-medium text-gray-800">{d}</span>
                    )}
                    {editDeptIdx !== i && (
                      <div className="flex gap-2">
                        <button onClick={() => startEditDept(i)} className="p-1.5 rounded-lg hover:bg-yellow-50 text-yellow-500"><Pencil size={14} /></button>
                        <button onClick={() => removeDept(i)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={14} /></button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ── Leave Policies ── */}
          {activeTab === "Leave Policies" && (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b">
                <h2 className="text-base font-semibold text-gray-900">Leave Policies</h2>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 text-left">Leave Type</th>
                    <th className="px-4 py-3 text-center">Allowed Days</th>
                    <th className="px-4 py-3 text-center">Carry Forward</th>
                    <th className="px-4 py-3 text-center">Reset Month</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {leavePolicies.map((p) => (
                    <tr key={p.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{p.type}</td>
                      <td className="px-4 py-3 text-center">{p.days}</td>
                      <td className="px-4 py-3 text-center">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${p.carryForward ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-500"}`}>{p.carryForward ? "Yes" : "No"}</span>
                      </td>
                      <td className="px-4 py-3 text-center text-gray-600">{p.resetMonth}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => openEditPolicy(p)} className="p-1.5 rounded-lg hover:bg-yellow-50 text-yellow-500"><Pencil size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* ── Work Timings ── */}
          {activeTab === "Work Timings" && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
              <h2 className="text-base font-semibold text-gray-900">Work Timings</h2>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="text-xs font-medium text-gray-600 block mb-1">Office Start Time</label>
                  <input type="time" value={workTimings.start} onChange={(e) => setWorkTimings({ ...workTimings, start: e.target.value })} className={inputCls} /></div>
                <div><label className="text-xs font-medium text-gray-600 block mb-1">Office End Time</label>
                  <input type="time" value={workTimings.end} onChange={(e) => setWorkTimings({ ...workTimings, end: e.target.value })} className={inputCls} /></div>
                <div><label className="text-xs font-medium text-gray-600 block mb-1">Late Login Threshold</label>
                  <input type="time" value={workTimings.lateThreshold} onChange={(e) => setWorkTimings({ ...workTimings, lateThreshold: e.target.value })} className={inputCls} /></div>
                <div><label className="text-xs font-medium text-gray-600 block mb-1">Week Off</label>
                  <input value={workTimings.weekOff} onChange={(e) => setWorkTimings({ ...workTimings, weekOff: e.target.value })} className={inputCls} /></div>
              </div>
              <button className="bg-[#4F3CC9] text-white rounded-xl px-6 py-2 text-sm font-medium">Save Changes</button>
            </div>
          )}

          {/* ── Attendance Rules ── */}
          {activeTab === "Attendance Rules" && (
            <div className="bg-white rounded-2xl shadow-sm p-6 space-y-5">
              <h2 className="text-base font-semibold text-gray-900">Attendance Rules</h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Min Working Hours", key: "minHours" as const, unit: "hours" },
                  { label: "Half Day Threshold", key: "halfDayThreshold" as const, unit: "hours" },
                  { label: "Grace Period", key: "gracePeriod" as const, unit: "mins" },
                  { label: "Auto Mark Absent After", key: "autoAbsentAfter" as const, unit: "mins" },
                ].map(({ label, key, unit }) => (
                  <div key={key}>
                    <label className="text-xs font-medium text-gray-600 block mb-1">{label}</label>
                    <div className="flex items-center gap-2">
                      <input value={attRules[key]} onChange={(e) => setAttRules({ ...attRules, [key]: e.target.value })} className={inputCls} />
                      <span className="text-sm text-gray-500 shrink-0">{unit}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="space-y-3 pt-2">
                {([
                  { label: "Auto attendance marking", key: "autoMarkEnabled" },
                  { label: "Late login notifications",  key: "lateNotif" },
                  { label: "Absent notifications",      key: "absentNotif" },
                ] as { label: string; key: keyof typeof attRules }[]).map(({ label, key }) => (
                  <label key={key} className="flex items-center gap-3 cursor-pointer">
                    <div className={`w-10 h-6 rounded-full relative transition-colors ${attRules[key] ? "bg-[#4F3CC9]" : "bg-gray-200"}`}
                      onClick={() => setAttRules({ ...attRules, [key]: !attRules[key] })}>
                      <div className={`absolute top-1 w-4 h-4 rounded-full bg-white shadow transition-all ${attRules[key] ? "left-5" : "left-1"}`} />
                    </div>
                    <span className="text-sm text-gray-700">{label}</span>
                  </label>
                ))}
              </div>
              <button className="bg-[#4F3CC9] text-white rounded-xl px-6 py-2 text-sm font-medium">Save Changes</button>
            </div>
          )}

          {/* ── Holiday Calendar ── */}
          {activeTab === "Holiday Calendar" && (
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <h2 className="text-base font-semibold text-gray-900">Holiday Calendar 2026</h2>
                <button onClick={() => setShowAddHoliday(true)} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium">
                  <Plus size={14} /> Add Holiday
                </button>
              </div>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 text-left">Holiday Name</th>
                    <th className="px-4 py-3 text-left">Date</th>
                    <th className="px-4 py-3 text-left">Day</th>
                    <th className="px-4 py-3 text-left">Type</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {holidays.map((h) => (
                    <tr key={h.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{h.name}</td>
                      <td className="px-4 py-3 text-gray-600">{h.date}</td>
                      <td className="px-4 py-3 text-gray-600">{h.day}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${h.type === "National" ? "bg-orange-100 text-orange-700" : h.type === "Regional" ? "bg-blue-100 text-blue-700" : "bg-gray-100 text-gray-600"}`}>{h.type}</span>
                      </td>
                      <td className="px-4 py-3">
                        <button onClick={() => setHolidays(holidays.filter((x) => x.id !== h.id))} className="p-1.5 rounded-lg hover:bg-red-50 text-red-400"><Trash2 size={14} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {/* Edit Leave Policy Modal */}
      {editPolicy && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setEditPolicy(null)}>
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b">
              <div>
                <h2 className="text-base font-bold text-gray-900">Edit Leave Policy</h2>
                <p className="text-xs text-gray-400 mt-0.5">{editPolicy.type}</p>
              </div>
              <button onClick={() => setEditPolicy(null)}><X size={18} /></button>
            </div>
            <div className="p-5 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Allowed Days</label>
                <input
                  type="number" min={1}
                  value={editPolicyForm.days}
                  onChange={(e) => setEditPolicyForm({ ...editPolicyForm, days: Number(e.target.value) })}
                  className={inputCls}
                />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Reset Month</label>
                <select
                  value={editPolicyForm.resetMonth}
                  onChange={(e) => setEditPolicyForm({ ...editPolicyForm, resetMonth: e.target.value })}
                  className={inputCls}
                >
                  {months.map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-2">Carry Forward</label>
                <div className="flex gap-3">
                  {[true, false].map((v) => (
                    <button
                      key={String(v)}
                      onClick={() => setEditPolicyForm({ ...editPolicyForm, carryForward: v })}
                      className={`flex-1 py-2 rounded-xl text-sm font-semibold border transition-all
                        ${editPolicyForm.carryForward === v
                          ? v ? "bg-green-500 text-white border-green-500" : "bg-gray-400 text-white border-gray-400"
                          : "bg-white text-gray-500 border-gray-200 hover:border-gray-300"}`}
                    >
                      {v ? "Yes" : "No"}
                    </button>
                  ))}
                </div>
              </div>
              <button onClick={saveEditPolicy} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold text-sm">
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add Holiday Modal */}
      {showAddHoliday && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowAddHoliday(false)}>
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Add Holiday</h2>
              <button onClick={() => setShowAddHoliday(false)}><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Holiday Name</label>
                <input value={holidayForm.name} onChange={(e) => setHolidayForm({ ...holidayForm, name: e.target.value })} className={inputCls} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Date</label>
                  <input type="date" value={holidayForm.date} onChange={(e) => setHolidayForm({ ...holidayForm, date: e.target.value })} className={inputCls} />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Day</label>
                  <input value={holidayForm.day} onChange={(e) => setHolidayForm({ ...holidayForm, day: e.target.value })} className={inputCls} placeholder="e.g. Monday" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Type</label>
                <select value={holidayForm.type} onChange={(e) => setHolidayForm({ ...holidayForm, type: e.target.value })} className={inputCls}>
                  {["National","Regional","Optional"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <button onClick={addHoliday} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold">Add Holiday</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

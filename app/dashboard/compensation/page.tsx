"use client";
import { useState } from "react";
import { Pencil, FileText, Plus, X, Search } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
} from "recharts";

type PaymentStatus = "Paid" | "Pending" | "Processing";

interface CompRecord {
  id: string; name: string; empId: string; designation: string; empType: string;
  salary: number; incentive: number; bonus: number; deductions: number; netPay: number;
  paymentStatus: PaymentStatus; paymentDate: string;
}

interface Incentive {
  id: string; month: string; employee: string; type: string;
  amount: number; basis: string; status: "Approved" | "Pending";
}

const initRecords: CompRecord[] = [
  { id: "1",  name: "Arjun Sharma",    empId: "EMP001", designation: "Senior Engineer",      empType: "Full-Time", salary: 95000,  incentive: 10000, bonus: 5000,  deductions: 12000, netPay: 98000,  paymentStatus: "Paid",       paymentDate: "2026-05-31" },
  { id: "2",  name: "Priya Patel",     empId: "EMP002", designation: "Engineering Manager",   empType: "Full-Time", salary: 120000, incentive: 15000, bonus: 0,     deductions: 15000, netPay: 120000, paymentStatus: "Paid",       paymentDate: "2026-05-31" },
  { id: "3",  name: "Ravi Kumar",      empId: "EMP003", designation: "VP Engineering",        empType: "Full-Time", salary: 180000, incentive: 25000, bonus: 20000, deductions: 30000, netPay: 195000, paymentStatus: "Processing", paymentDate: "2026-05-31" },
  { id: "4",  name: "Ananya Singh",    empId: "EMP004", designation: "HR Manager",            empType: "Full-Time", salary: 85000,  incentive: 5000,  bonus: 0,     deductions: 10000, netPay: 80000,  paymentStatus: "Paid",       paymentDate: "2026-05-31" },
  { id: "5",  name: "Vikram Mehta",    empId: "EMP005", designation: "Sales Lead",            empType: "Full-Time", salary: 75000,  incentive: 20000, bonus: 0,     deductions: 9000,  netPay: 86000,  paymentStatus: "Pending",    paymentDate: "" },
  { id: "6",  name: "Kavya Reddy",     empId: "EMP006", designation: "UI/UX Designer",        empType: "Full-Time", salary: 70000,  incentive: 0,     bonus: 0,     deductions: 8500,  netPay: 61500,  paymentStatus: "Paid",       paymentDate: "2026-05-31" },
  { id: "7",  name: "Suresh Nair",     empId: "EMP007", designation: "Finance Analyst",       empType: "Full-Time", salary: 65000,  incentive: 0,     bonus: 0,     deductions: 7800,  netPay: 57200,  paymentStatus: "Paid",       paymentDate: "2026-05-31" },
  { id: "8",  name: "Deepa Krishnan",  empId: "EMP008", designation: "Marketing Executive",   empType: "Full-Time", salary: 55000,  incentive: 8000,  bonus: 0,     deductions: 6500,  netPay: 56500,  paymentStatus: "Pending",    paymentDate: "" },
  { id: "9",  name: "Mohit Agarwal",   empId: "EMP009", designation: "Backend Intern",        empType: "Intern",    salary: 20000,  incentive: 0,     bonus: 0,     deductions: 0,     netPay: 20000,  paymentStatus: "Paid",       paymentDate: "2026-05-31" },
  { id: "10", name: "Karan Singh",     empId: "EMP010", designation: "Operations Lead",       empType: "Full-Time", salary: 78000,  incentive: 5000,  bonus: 0,     deductions: 9200,  netPay: 73800,  paymentStatus: "Processing", paymentDate: "" },
];

const deptPayroll = [
  { dept: "Engineering", payroll: 58 }, { dept: "Sales", payroll: 22 },
  { dept: "Marketing", payroll: 14 },   { dept: "HR", payroll: 10 },
  { dept: "Finance", payroll: 8 },      { dept: "Operations", payroll: 12 },
];

const initIncentives: Incentive[] = [
  { id: "1", month: "May 2026", employee: "Vikram Mehta",   type: "Sales Commission",  amount: 20000, basis: "Closed 8 deals",             status: "Approved" },
  { id: "2", month: "May 2026", employee: "Arjun Sharma",   type: "Performance Bonus", amount: 10000, basis: "Sprint goal achieved",        status: "Approved" },
  { id: "3", month: "Apr 2026", employee: "Deepa Krishnan", type: "Campaign Bonus",    amount: 8000,  basis: "Lead gen exceeded target",    status: "Pending"  },
  { id: "4", month: "Apr 2026", employee: "Ravi Kumar",     type: "Leadership Bonus",  amount: 25000, basis: "Q1 targets met",              status: "Approved" },
];

const payStatusColor: Record<PaymentStatus, string> = {
  Paid: "bg-green-100 text-green-700",
  Pending: "bg-yellow-100 text-yellow-700",
  Processing: "bg-blue-100 text-blue-700",
};

function fmt(n: number) { return `₹${n.toLocaleString("en-IN")}`; }

type EditForm = { salary: number; incentive: number; bonus: number; deductions: number; netPay: number; paymentStatus: PaymentStatus; paymentDate: string; designation: string; empType: string; };

const blankAdd = { name: initRecords[0].name, salary: 0, incentive: 0, bonus: 0, deductions: 0, netPay: 0, paymentDate: "", paymentMethod: "Bank Transfer", paymentStatus: "Pending" as PaymentStatus, designation: "", empType: "Full-Time" };
const blankInc = { month: "May 2026", employee: initRecords[0].name, type: "", amount: 0, basis: "" };

function downloadCSV(filename: string, rows: string[][], headers: string[]) {
  const csv = [headers, ...rows].map((r) => r.join(",")).join("\n");
  const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([csv], { type: "text/csv" })), download: filename });
  a.click(); URL.revokeObjectURL(a.href);
}

export default function CompensationPage() {
  const [records, setRecords] = useState<CompRecord[]>(initRecords);
  const [incentives, setIncentives] = useState<Incentive[]>(initIncentives);
  const [showAdd, setShowAdd] = useState(false);
  const [addForm, setAddForm] = useState({ ...blankAdd });
  const [showIncentive, setShowIncentive] = useState(false);
  const [incForm, setIncForm] = useState({ ...blankInc });
  const [toast, setToast] = useState<string | null>(null);

  function showMsg(msg: string) { setToast(msg); setTimeout(() => setToast(null), 3000); }

  function handleAddComp() {
    const matched = records.find((r) => r.name === addForm.name);
    if (!matched) return;
    const newRec: CompRecord = {
      id: String(Date.now()),
      name: matched.name, empId: matched.empId,
      designation: addForm.designation || matched.designation,
      empType: addForm.empType,
      salary: addForm.salary, incentive: addForm.incentive,
      bonus: addForm.bonus, deductions: addForm.deductions,
      netPay: addForm.netPay || (addForm.salary + addForm.incentive + addForm.bonus - addForm.deductions),
      paymentStatus: addForm.paymentStatus, paymentDate: addForm.paymentDate,
    };
    setRecords((p) => [...p, newRec]);
    setShowAdd(false); setAddForm({ ...blankAdd });
    showMsg("Compensation record added.");
  }

  function handleAddIncentive() {
    if (!incForm.type || !incForm.amount) return;
    setIncentives((p) => [...p, { id: String(Date.now()), month: incForm.month, employee: incForm.employee, type: incForm.type, amount: incForm.amount, basis: incForm.basis, status: "Pending" }]);
    setShowIncentive(false); setIncForm({ ...blankInc });
    showMsg("Incentive added and pending approval.");
  }

  // Payslip search
  const [payslipMonth, setPayslipMonth] = useState("May 2026");
  const [payslipEmp, setPayslipEmp]     = useState<CompRecord>(initRecords[0]);
  const [empIdSearch, setEmpIdSearch]   = useState("");
  const empIdError = empIdSearch.length > 0 && !records.find((r) => r.empId.toLowerCase() === empIdSearch.toLowerCase());

  function handleEmpIdSearch(val: string) {
    setEmpIdSearch(val);
    const match = records.find((r) => r.empId.toLowerCase() === val.toLowerCase());
    if (match) setPayslipEmp(match);
  }

  // Edit record
  const [editRecord, setEditRecord] = useState<CompRecord | null>(null);
  const [editForm, setEditForm]     = useState<EditForm | null>(null);

  function openEdit(r: CompRecord) {
    setEditRecord(r);
    setEditForm({ salary: r.salary, incentive: r.incentive, bonus: r.bonus, deductions: r.deductions, netPay: r.netPay, paymentStatus: r.paymentStatus, paymentDate: r.paymentDate, designation: r.designation, empType: r.empType });
  }

  function saveEdit() {
    if (!editRecord || !editForm) return;
    setRecords(records.map((r) => r.id === editRecord.id ? { ...r, ...editForm } : r));
    setEditRecord(null); setEditForm(null);
  }

  // Payslip modal (document button)
  const [payslipModal, setPayslipModal] = useState<CompRecord | null>(null);
  const [payslipModalMonth, setPayslipModalMonth] = useState("May 2026");

  const totalPayroll  = records.reduce((s, r) => s + r.netPay, 0);
  const incentivesPaid = records.reduce((s, r) => s + r.incentive, 0);
  const pendingPay    = records.filter((r) => r.paymentStatus !== "Paid").reduce((s, r) => s + r.netPay, 0);
  const avgSalary     = Math.round(records.reduce((s, r) => s + r.salary, 0) / records.length);

  const inputCls = "w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]";

  function PayslipCard({ emp, month }: { emp: CompRecord; month: string }) {
    return (
      <div className="border border-gray-200 rounded-2xl p-6 max-w-2xl mx-auto">
        <div className="text-center border-b pb-4 mb-4">
          <h3 className="text-lg font-bold text-[#4F3CC9]">HR Pulse Corp</h3>
          <p className="text-xs text-gray-400">Payslip for {month}</p>
        </div>
        <div className="grid grid-cols-2 gap-2 text-sm mb-4">
          <div><p className="text-xs text-gray-400">Employee Name</p><p className="font-medium">{emp.name}</p></div>
          <div><p className="text-xs text-gray-400">Employee ID</p><p className="font-medium">{emp.empId}</p></div>
          <div><p className="text-xs text-gray-400">Designation</p><p className="font-medium">{emp.designation}</p></div>
          <div><p className="text-xs text-gray-400">Payment Date</p><p className="font-medium">{emp.paymentDate || "TBD"}</p></div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Earnings</p>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between"><span>Basic</span><span>{fmt(Math.round(emp.salary * 0.5))}</span></div>
              <div className="flex justify-between"><span>HRA</span><span>{fmt(Math.round(emp.salary * 0.2))}</span></div>
              <div className="flex justify-between"><span>Transport</span><span>{fmt(Math.round(emp.salary * 0.1))}</span></div>
              <div className="flex justify-between"><span>Incentive</span><span>{fmt(emp.incentive)}</span></div>
              <div className="flex justify-between font-semibold border-t pt-1"><span>Total</span><span>{fmt(emp.salary + emp.incentive)}</span></div>
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase mb-2">Deductions</p>
            <div className="space-y-1 text-sm">
              <div className="flex justify-between"><span>PF</span><span>{fmt(Math.round(emp.deductions * 0.7))}</span></div>
              <div className="flex justify-between"><span>Professional Tax</span><span>{fmt(Math.round(emp.deductions * 0.3))}</span></div>
              <div className="flex justify-between font-semibold border-t pt-1"><span>Total</span><span>{fmt(emp.deductions)}</span></div>
            </div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-400">Net Pay</p>
            <p className="text-2xl font-bold text-[#4F3CC9]">{fmt(emp.netPay)}</p>
          </div>
          <button onClick={() => window.print()} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-[#3d2fa8] transition">
            <FileText size={14} /> Download Payslip
          </button>
        </div>
      </div>
    );
  }

  const TABS = ["Department-wise Payroll", "Compensation Records", "Incentive Management", "Payrolls"] as const;
  type Tab = typeof TABS[number];
  const [activeTab, setActiveTab] = useState<Tab>("Department-wise Payroll");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Compensation</h1>
          <p className="text-gray-500 text-sm mt-1">Manage payroll, incentives and compensation records</p>
        </div>
      </div>

      {/* Analytics Cards — always visible */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {[
          { label: "Total Monthly Payroll", value: fmt(totalPayroll),   color: "bg-purple-50 border-purple-100", text: "text-purple-700" },
          { label: "Incentives Paid",        value: fmt(incentivesPaid), color: "bg-green-50 border-green-100",  text: "text-green-700"  },
          { label: "Pending Payments",       value: fmt(pendingPay),     color: "bg-yellow-50 border-yellow-100",text: "text-yellow-700" },
          { label: "Avg Salary",             value: fmt(avgSalary),      color: "bg-blue-50 border-blue-100",    text: "text-blue-700"   },
          { label: "Top Dept (Payroll)",     value: "Engineering",        color: "bg-orange-50 border-orange-100",text: "text-orange-700" },
        ].map((c) => (
          <div key={c.label} className={`${c.color} border rounded-2xl p-5`}>
            <p className={`text-lg font-bold ${c.text}`}>{c.value}</p>
            <p className="text-xs text-gray-500 mt-1">{c.label}</p>
          </div>
        ))}
      </div>

      {/* Tab Bar */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex border-b border-gray-100">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3.5 text-sm font-medium transition-all relative whitespace-nowrap ${
                activeTab === tab
                  ? "text-[#4F3CC9]"
                  : "text-gray-500 hover:text-gray-700"
              }`}
            >
              {tab}
              {activeTab === tab && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#4F3CC9] rounded-t-full" />
              )}
            </button>
          ))}
        </div>

        {/* ── Department-wise Payroll ── */}
        {activeTab === "Department-wise Payroll" && (
          <div className="p-6">
            <h2 className="text-base font-semibold text-gray-900 mb-4">Department-wise Payroll (₹ Lakhs)</h2>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={deptPayroll} layout="vertical" barSize={12}>
            <XAxis type="number" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="dept" tick={{ fontSize: 12, fill: "#6B7280" }} axisLine={false} tickLine={false} width={90} />
            <Tooltip contentStyle={{ borderRadius: "10px", border: "none", fontSize: "12px" }} formatter={(v) => [`₹${v}L`, "Payroll"]} />
            <Bar dataKey="payroll" name="Payroll (L)" fill="#4F3CC9" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
          </div>
        )}

        {/* ── Compensation Records ── */}
        {activeTab === "Compensation Records" && (
          <div>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">Compensation Records</h2>
              <div className="flex gap-2">
                <button onClick={() => downloadCSV("compensation.csv", records.map((r) => [r.name, r.empId, r.designation, r.empType, String(r.salary), String(r.incentive), String(r.bonus), String(r.deductions), String(r.netPay), r.paymentStatus, r.paymentDate]), ["Name","EmpID","Designation","Type","Salary","Incentive","Bonus","Deductions","NetPay","Status","PaymentDate"])} className="flex items-center gap-1.5 border border-gray-200 text-gray-600 rounded-xl px-3 py-2 text-sm font-medium hover:bg-gray-50 transition">
                  <FileText size={13} /> Download CSV
                </button>
                <button onClick={() => setShowAdd(true)} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-[#3d2fa8]">
                  <Plus size={14} /> Add
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 text-left">Employee</th>
                    <th className="px-4 py-3 text-left">Emp ID</th>
                    <th className="px-4 py-3 text-left">Designation</th>
                    <th className="px-4 py-3 text-left">Type</th>
                    <th className="px-4 py-3 text-right">Salary</th>
                    <th className="px-4 py-3 text-right">Incentive</th>
                    <th className="px-4 py-3 text-right">Bonus</th>
                    <th className="px-4 py-3 text-right">Deductions</th>
                    <th className="px-4 py-3 text-right">Net Pay</th>
                    <th className="px-4 py-3 text-left">Status</th>
                    <th className="px-4 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {records.map((r) => (
                    <tr key={r.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-medium">{r.name}</td>
                      <td className="px-4 py-3 font-mono text-xs text-gray-500">{r.empId}</td>
                      <td className="px-4 py-3 text-gray-600">{r.designation}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{r.empType}</td>
                      <td className="px-4 py-3 text-right text-gray-700">{fmt(r.salary)}</td>
                      <td className="px-4 py-3 text-right text-green-600">{r.incentive > 0 ? fmt(r.incentive) : "-"}</td>
                      <td className="px-4 py-3 text-right text-green-600">{r.bonus > 0 ? fmt(r.bonus) : "-"}</td>
                      <td className="px-4 py-3 text-right text-red-500">{fmt(r.deductions)}</td>
                      <td className="px-4 py-3 text-right font-semibold text-[#4F3CC9]">{fmt(r.netPay)}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${payStatusColor[r.paymentStatus]}`}>{r.paymentStatus}</span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button onClick={() => openEdit(r)} title="Edit" className="p-1.5 rounded-lg hover:bg-yellow-50 text-yellow-500"><Pencil size={14} /></button>
                          <button onClick={() => { setPayslipModal(r); setPayslipModalMonth("May 2026"); }} title="View Payslip" className="p-1.5 rounded-lg hover:bg-purple-50 text-[#4F3CC9]"><FileText size={14} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Incentive Management ── */}
        {activeTab === "Incentive Management" && (
          <div>
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
              <h2 className="text-base font-semibold text-gray-900">Incentive Management</h2>
              <button onClick={() => setShowIncentive(true)} className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium">
                <Plus size={14} /> Add Incentive
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                    <th className="px-4 py-3 text-left">Month</th>
                    <th className="px-4 py-3 text-left">Employee</th>
                    <th className="px-4 py-3 text-left">Incentive Type</th>
                    <th className="px-4 py-3 text-right">Amount</th>
                    <th className="px-4 py-3 text-left">Performance Basis</th>
                    <th className="px-4 py-3 text-left">Approval Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {incentives.map((i) => (
                    <tr key={i.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 text-gray-600">{i.month}</td>
                      <td className="px-4 py-3 font-medium">{i.employee}</td>
                      <td className="px-4 py-3 text-gray-600">{i.type}</td>
                      <td className="px-4 py-3 text-right font-semibold text-[#4F3CC9]">{fmt(i.amount)}</td>
                      <td className="px-4 py-3 text-gray-600 text-xs">{i.basis}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${i.status === "Approved" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"}`}>{i.status}</span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* ── Payrolls ── */}
        {activeTab === "Payrolls" && (
          <div className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-semibold text-gray-900">Payslip</h2>
              <div className="flex gap-3 items-center">
                <div className="relative">
                  <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input
                    placeholder="Search by EMP ID…"
                    value={empIdSearch}
                    onChange={(e) => handleEmpIdSearch(e.target.value)}
                    className={`pl-8 pr-3 py-1.5 rounded-xl border text-sm w-44 focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] ${empIdError ? "border-red-400" : "border-gray-200"}`}
                  />
                  {empIdError && <p className="absolute text-[10px] text-red-500 mt-0.5 left-1">No employee found</p>}
                </div>
                <select value={payslipMonth} onChange={(e) => setPayslipMonth(e.target.value)} className="px-3 py-1.5 rounded-xl border border-gray-200 text-sm">
                  {["May 2026","Apr 2026","Mar 2026"].map((m) => <option key={m}>{m}</option>)}
                </select>
                <select value={payslipEmp.id} onChange={(e) => { setPayslipEmp(records.find((r) => r.id === e.target.value) || records[0]); setEmpIdSearch(""); }} className="px-3 py-1.5 rounded-xl border border-gray-200 text-sm">
                  {records.map((r) => <option key={r.id} value={r.id}>{r.name}</option>)}
                </select>
              </div>
            </div>
            <PayslipCard emp={payslipEmp} month={payslipMonth} />
          </div>
        )}

      </div>{/* end tab container */}

      {/* Edit Compensation Modal */}
      {editRecord && editForm && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => { setEditRecord(null); setEditForm(null); }}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-bold">Edit Compensation</h2>
                <p className="text-xs text-gray-400 mt-0.5">{editRecord.name} · {editRecord.empId}</p>
              </div>
              <button onClick={() => { setEditRecord(null); setEditForm(null); }}><X size={20} /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Designation</label>
                <input value={editForm.designation} onChange={(e) => setEditForm({ ...editForm, designation: e.target.value })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Emp Type</label>
                <select value={editForm.empType} onChange={(e) => setEditForm({ ...editForm, empType: e.target.value })} className={inputCls}>
                  {["Full-Time","Part-Time","Intern","Contract"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Salary (₹)</label>
                <input type="number" value={editForm.salary} onChange={(e) => setEditForm({ ...editForm, salary: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Incentive (₹)</label>
                <input type="number" value={editForm.incentive} onChange={(e) => setEditForm({ ...editForm, incentive: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Bonus (₹)</label>
                <input type="number" value={editForm.bonus} onChange={(e) => setEditForm({ ...editForm, bonus: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Deductions (₹)</label>
                <input type="number" value={editForm.deductions} onChange={(e) => setEditForm({ ...editForm, deductions: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Net Pay (₹)</label>
                <input type="number" value={editForm.netPay} onChange={(e) => setEditForm({ ...editForm, netPay: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Payment Status</label>
                <select value={editForm.paymentStatus} onChange={(e) => setEditForm({ ...editForm, paymentStatus: e.target.value as PaymentStatus })} className={inputCls}>
                  {(["Paid","Pending","Processing"] as PaymentStatus[]).map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-xs font-medium text-gray-600 block mb-1">Payment Date</label>
                <input type="date" value={editForm.paymentDate} onChange={(e) => setEditForm({ ...editForm, paymentDate: e.target.value })} className={inputCls} />
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={saveEdit} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold">Save Changes</button>
            </div>
          </div>
        </div>
      )}

      {/* Payslip Modal (document button) */}
      {payslipModal && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setPayslipModal(null)}>
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-5 border-b">
              <div>
                <h2 className="text-base font-bold text-gray-900">Payslip — {payslipModal.name}</h2>
                <p className="text-xs text-gray-400 mt-0.5">{payslipModal.empId} · {payslipModal.designation}</p>
              </div>
              <div className="flex items-center gap-3">
                <select value={payslipModalMonth} onChange={(e) => setPayslipModalMonth(e.target.value)} className="px-3 py-1.5 rounded-xl border border-gray-200 text-sm">
                  {["May 2026","Apr 2026","Mar 2026"].map((m) => <option key={m}>{m}</option>)}
                </select>
                <button onClick={() => setPayslipModal(null)}><X size={20} /></button>
              </div>
            </div>
            <div className="p-6">
              <PayslipCard emp={payslipModal} month={payslipModalMonth} />
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <div className="fixed top-5 right-5 z-50 bg-green-500 text-white px-5 py-3 rounded-2xl text-sm font-medium shadow-lg">{toast}</div>}

      {/* Add Compensation Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowAdd(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Add Compensation</h2>
              <button onClick={() => setShowAdd(false)}><X size={20} /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="text-xs font-medium text-gray-600 block mb-1">Employee</label>
                <select value={addForm.name} onChange={(e) => setAddForm({ ...addForm, name: e.target.value })} className={inputCls}>
                  {records.map((r) => <option key={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Designation</label>
                <input value={addForm.designation} onChange={(e) => setAddForm({ ...addForm, designation: e.target.value })} placeholder="e.g. Software Engineer" className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Emp Type</label>
                <select value={addForm.empType} onChange={(e) => setAddForm({ ...addForm, empType: e.target.value })} className={inputCls}>
                  {["Full-Time","Part-Time","Intern","Contract"].map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Salary (₹)</label>
                <input type="number" value={addForm.salary || ""} onChange={(e) => setAddForm({ ...addForm, salary: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Incentive (₹)</label>
                <input type="number" value={addForm.incentive || ""} onChange={(e) => setAddForm({ ...addForm, incentive: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Bonus (₹)</label>
                <input type="number" value={addForm.bonus || ""} onChange={(e) => setAddForm({ ...addForm, bonus: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Deductions (₹)</label>
                <input type="number" value={addForm.deductions || ""} onChange={(e) => setAddForm({ ...addForm, deductions: Number(e.target.value) })} className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Payment Status</label>
                <select value={addForm.paymentStatus} onChange={(e) => setAddForm({ ...addForm, paymentStatus: e.target.value as PaymentStatus })} className={inputCls}>
                  {(["Paid","Pending","Processing"] as PaymentStatus[]).map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Payment Date</label>
                <input type="date" value={addForm.paymentDate} onChange={(e) => setAddForm({ ...addForm, paymentDate: e.target.value })} className={inputCls} />
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={handleAddComp} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold hover:bg-[#3d2fa8] transition">Save Compensation</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Incentive Modal */}
      {showIncentive && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowIncentive(false)}>
          <div className="bg-white rounded-2xl w-full max-w-lg shadow-xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between p-6 border-b">
              <h2 className="text-lg font-bold">Add Incentive</h2>
              <button onClick={() => setShowIncentive(false)}><X size={20} /></button>
            </div>
            <div className="p-6 grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Month</label>
                <select value={incForm.month} onChange={(e) => setIncForm({ ...incForm, month: e.target.value })} className={inputCls}>
                  {["May 2026","Apr 2026","Mar 2026","Feb 2026"].map((m) => <option key={m}>{m}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Employee</label>
                <select value={incForm.employee} onChange={(e) => setIncForm({ ...incForm, employee: e.target.value })} className={inputCls}>
                  {records.map((r) => <option key={r.id}>{r.name}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Incentive Type *</label>
                <input value={incForm.type} onChange={(e) => setIncForm({ ...incForm, type: e.target.value })} placeholder="e.g. Sales Commission" className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Amount (₹) *</label>
                <input type="number" value={incForm.amount || ""} onChange={(e) => setIncForm({ ...incForm, amount: Number(e.target.value) })} className={inputCls} />
              </div>
              <div className="col-span-2">
                <label className="text-xs font-medium text-gray-600 block mb-1">Performance Basis</label>
                <input value={incForm.basis} onChange={(e) => setIncForm({ ...incForm, basis: e.target.value })} placeholder="e.g. Closed 5 deals, exceeded KPI" className={inputCls} />
              </div>
            </div>
            <div className="px-6 pb-6">
              <button onClick={handleAddIncentive} className="w-full bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold hover:bg-[#3d2fa8] transition">Add Incentive</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

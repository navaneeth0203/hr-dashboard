"use client";
import { useState, useRef, useCallback } from "react";
import { Users, Briefcase, Clock, CalendarOff, DollarSign, Target, GraduationCap, Download, CheckCircle, Loader2, X, GripHorizontal } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line,
} from "recharts";

type ReportId = "employee" | "hiring" | "attendance" | "leave" | "payroll" | "goal" | "internship";

const reportCards: { id: ReportId; name: string; desc: string; icon: React.FC<{ size: number; className?: string }>; lastGen: string }[] = [
  { id: "employee",   name: "Employee Report",              desc: "Full employee directory with status, dept, work mode",  icon: Users,         lastGen: "2026-05-22" },
  { id: "hiring",     name: "Hiring Report",                desc: "Recruitment pipeline and hiring metrics",               icon: Briefcase,     lastGen: "2026-05-20" },
  { id: "attendance", name: "Attendance Report",            desc: "Daily and monthly attendance summary",                  icon: Clock,         lastGen: "2026-05-23" },
  { id: "leave",      name: "Leave Report",                 desc: "Leave requests, approvals and balance summary",         icon: CalendarOff,   lastGen: "2026-05-21" },
  { id: "payroll",    name: "Payroll Report",               desc: "Monthly payroll, incentives and payment status",        icon: DollarSign,    lastGen: "2026-05-31" },
  { id: "goal",       name: "Goal Performance Report",      desc: "Goal completion rates and KPI metrics",                 icon: Target,        lastGen: "2026-05-18" },
  { id: "internship", name: "Internship Conversion Report", desc: "Interns converted to full-time employees",             icon: GraduationCap, lastGen: "2026-05-15" },
];

const hiringFunnelData    = [{ stage: "Applied", count: 74 },{ stage: "Screening", count: 42 },{ stage: "Interview", count: 18 },{ stage: "Selected", count: 6 },{ stage: "Joined", count: 4 }];
const attendanceTrendData = [{ month: "Dec", pct: 91 },{ month: "Jan", pct: 88 },{ month: "Feb", pct: 93 },{ month: "Mar", pct: 90 },{ month: "Apr", pct: 87 },{ month: "May", pct: 85 }];
const payrollTrendData    = [{ month: "Dec", cost: 22 },{ month: "Jan", cost: 24 },{ month: "Feb", cost: 23 },{ month: "Mar", cost: 26 },{ month: "Apr", cost: 27 },{ month: "May", cost: 28.4 }];
const deptGrowthData      = [{ month: "Dec", Engineering: 32, Sales: 20, Marketing: 15 },{ month: "Jan", Engineering: 34, Sales: 21, Marketing: 16 },{ month: "Feb", Engineering: 35, Sales: 22, Marketing: 17 },{ month: "Mar", Engineering: 36, Sales: 23, Marketing: 17 },{ month: "Apr", Engineering: 37, Sales: 23, Marketing: 18 },{ month: "May", Engineering: 38, Sales: 24, Marketing: 18 }];
const perfTrendData       = [{ quarter: "Q1 2025", score: 76 },{ quarter: "Q2 2025", score: 79 },{ quarter: "Q3 2025", score: 82 },{ quarter: "Q4 2025", score: 80 },{ quarter: "Q1 2026", score: 85 }];

const today = new Date().toISOString().split("T")[0];

function fmt(n: number) { return `₹${n.toLocaleString("en-IN")}`; }

// ── Per-report content ──────────────────────────────────────────────────────
function ReportContent({ id }: { id: ReportId }) {
  const th = "px-3 py-2 text-left text-xs font-semibold text-gray-500 uppercase bg-[#F5F3FF]";
  const td = "px-3 py-2 text-sm text-gray-700";

  if (id === "employee") return (
    <table className="w-full text-sm">
      <thead><tr>{["Name","Emp ID","Dept","Status","Work Mode"].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-gray-50">
        {[["Arjun Sharma","EMP001","Engineering","Active","WFH"],["Priya Patel","EMP002","Engineering","Active","Office"],["Ravi Kumar","EMP003","Engineering","Active","Office"],["Ananya Singh","EMP004","HR","Active","Office"],["Vikram Mehta","EMP005","Sales","Active","Field"],["Kavya Reddy","EMP006","Engineering","Active","WFH"],["Suresh Nair","EMP007","Finance","Active","Office"],["Deepa Krishnan","EMP008","Marketing","Active","WFH"]].map(r=>(
          <tr key={r[1]} className="hover:bg-gray-50">{r.map((c,i)=><td key={i} className={td}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );

  if (id === "hiring") return (
    <div className="space-y-4">
      <table className="w-full text-sm">
        <thead><tr>{["Candidate","Role","Stage","Applied On","Status"].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead>
        <tbody className="divide-y divide-gray-50">
          {[["Nikhil Bansal","Backend Engineer","Interview","2026-05-10","In Progress"],["Shreya Iyer","UI Designer","Selected","2026-05-08","Selected"],["Aakash Verma","Sales Exec","Screening","2026-05-18","Pending"],["Pooja Nair","HR Associate","Applied","2026-05-20","New"],["Rahul Sharma","DevOps","Joined","2026-05-01","Joined"]].map(r=>(
            <tr key={r[0]} className="hover:bg-gray-50">{r.map((c,i)=><td key={i} className={td}>{c}</td>)}</tr>
          ))}
        </tbody>
      </table>
      <div className="bg-[#F5F3FF] rounded-xl p-3 flex gap-6 text-xs text-gray-600">
        <span>Total Applied: <b>74</b></span><span>Interviewed: <b>18</b></span><span>Selected: <b>6</b></span><span>Joined: <b>4</b></span>
      </div>
    </div>
  );

  if (id === "attendance") return (
    <table className="w-full text-sm">
      <thead><tr>{["Employee","Dept","Present","Absent","Late","Avg Hours"].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-gray-50">
        {[["Arjun Sharma","Engineering","22","0","2","9.1h"],["Priya Patel","Engineering","21","1","0","9.0h"],["Ravi Kumar","Engineering","20","1","4","8.7h"],["Ananya Singh","HR","19","2","1","8.9h"],["Vikram Mehta","Sales","15","6","2","8.5h"],["Kavya Reddy","Engineering","18","2","8","7.9h"],["Suresh Nair","Finance","22","0","0","9.0h"],["Deepa Krishnan","Marketing","20","1","3","9.3h"]].map(r=>(
          <tr key={r[0]} className="hover:bg-gray-50">{r.map((c,i)=><td key={i} className={td}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );

  if (id === "leave") return (
    <table className="w-full text-sm">
      <thead><tr>{["Employee","Leave Type","Days","Dates","Status"].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-gray-50">
        {[["Arjun Sharma","Casual","2","May 26–27","Pending"],["Priya Patel","Sick","3","May 20–22","Approved"],["Vikram Mehta","Emergency","1","May 18","Approved"],["Kavya Reddy","Casual","3","Jun 2–4","Pending"],["Suresh Nair","Paid","5","May 28–Jun 1","Approved"],["Deepa Krishnan","Sick","1","May 24","Approved"],["Mohit Agarwal","Emergency","2","May 10–11","Rejected"]].map(r=>(
          <tr key={r[0]} className="hover:bg-gray-50">{r.map((c,i)=><td key={i} className={td}>{c}</td>)}</tr>
        ))}
      </tbody>
    </table>
  );

  if (id === "payroll") return (
    <table className="w-full text-sm">
      <thead><tr>{["Employee","Salary","Incentive","Deductions","Net Pay","Status"].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-gray-50">
        {[["Arjun Sharma",95000,10000,12000,98000,"Paid"],["Priya Patel",120000,15000,15000,120000,"Paid"],["Ravi Kumar",180000,25000,30000,195000,"Processing"],["Ananya Singh",85000,5000,10000,80000,"Paid"],["Vikram Mehta",75000,20000,9000,86000,"Pending"],["Suresh Nair",65000,0,7800,57200,"Paid"]].map(r=>(
          <tr key={r[0] as string} className="hover:bg-gray-50">
            <td className={td}>{r[0]}</td>
            {[r[1],r[2],r[3],r[4]].map((v,i)=><td key={i} className={td}>{fmt(v as number)}</td>)}
            <td className={td}><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r[5]==="Paid"?"bg-green-100 text-green-700":r[5]==="Pending"?"bg-yellow-100 text-yellow-700":"bg-blue-100 text-blue-700"}`}>{r[5]}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  if (id === "goal") return (
    <table className="w-full text-sm">
      <thead><tr>{["Goal","Assigned To","Dept","Progress","Status"].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-gray-50">
        {[["Launch Product v2.0","Arjun Sharma","Engineering",45,"In Progress"],["Increase Sales 30%","Vikram Mehta","Sales",60,"In Progress"],["Reduce Hiring TAT","Ananya Singh","HR",100,"Completed"],["Brand Awareness","Deepa Krishnan","Marketing",0,"Not Started"],["Financial Audit FY26","Suresh Nair","Finance",30,"In Progress"],["Customer Support SLA","Priya Patel","Engineering",80,"In Progress"]].map(r=>(
          <tr key={r[0] as string} className="hover:bg-gray-50">
            <td className={td}>{r[0]}</td><td className={td}>{r[1]}</td><td className={td}>{r[2]}</td>
            <td className={td}>
              <div className="flex items-center gap-2">
                <div className="w-20 bg-gray-100 rounded-full h-1.5"><div className="h-1.5 rounded-full bg-[#4F3CC9]" style={{width:`${r[3]}%`}}/></div>
                <span className="text-xs text-gray-500">{r[3]}%</span>
              </div>
            </td>
            <td className={td}><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${r[4]==="Completed"?"bg-green-100 text-green-700":r[4]==="In Progress"?"bg-blue-100 text-blue-700":"bg-gray-100 text-gray-600"}`}>{r[4]}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  if (id === "internship") return (
    <table className="w-full text-sm">
      <thead><tr>{["Name","Role","Start Date","End Date","Converted","New Designation"].map(h=><th key={h} className={th}>{h}</th>)}</tr></thead>
      <tbody className="divide-y divide-gray-50">
        {[["Mohit Agarwal","Backend Intern","2026-02-01","2026-05-31","Yes","Junior Engineer"],["Sneha Reddy","Marketing Intern","2026-01-15","2026-05-15","Yes","Marketing Exec"],["Aryan Kapoor","Design Intern","2026-03-01","2026-06-30","No","—"],["Ritika Shah","HR Intern","2026-02-15","2026-05-15","Yes","HR Associate"]].map(r=>(
          <tr key={r[0]} className="hover:bg-gray-50">
            {r.map((c,i)=><td key={i} className={`${td} ${i===4?(c==="Yes"?"text-green-600 font-medium":"text-red-500"):""}`}>{c}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );

  return null;
}

// ── Draggable Report Window ──────────────────────────────────────────────────
function DraggableReport({ report, onClose }: { report: { id: ReportId; name: string }; onClose: () => void }) {
  const [pos, setPos] = useState({ x: Math.max(0, window.innerWidth / 2 - 400), y: 80 });
  const dragging = useRef(false);
  const offset   = useRef({ x: 0, y: 0 });

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    dragging.current = true;
    offset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y };
    e.preventDefault();
  }, [pos]);

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (!dragging.current) return;
    setPos({ x: e.clientX - offset.current.x, y: e.clientY - offset.current.y });
  }, []);

  const onMouseUp = useCallback(() => { dragging.current = false; }, []);

  return (
    <div
      className="fixed z-50 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col"
      style={{ left: pos.x, top: pos.y, width: 780, maxHeight: "75vh" }}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
    >
      {/* Drag handle / title bar */}
      <div
        className="flex items-center justify-between px-5 py-3.5 border-b bg-[#F5F3FF] rounded-t-2xl cursor-grab active:cursor-grabbing select-none"
        onMouseDown={onMouseDown}
      >
        <div className="flex items-center gap-2">
          <GripHorizontal size={16} className="text-gray-400" />
          <h2 className="text-sm font-bold text-gray-900">{report.name}</h2>
          <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-medium">Generated {today}</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            className="flex items-center gap-1.5 text-xs text-[#4F3CC9] hover:bg-[#EDE9FF] px-3 py-1.5 rounded-lg font-medium transition-colors"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <Download size={13} /> Download CSV
          </button>
          <button
            onClick={onClose}
            onMouseDown={(e) => e.stopPropagation()}
            className="p-1 rounded-lg hover:bg-gray-200 text-gray-500"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Report content */}
      <div className="overflow-auto flex-1 p-4">
        <ReportContent id={report.id} />
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────────────────────
export default function ReportsPage() {
  const [lastGenDates, setLastGenDates] = useState<Record<string, string>>(
    Object.fromEntries(reportCards.map((r) => [r.id, r.lastGen]))
  );
  const [generating, setGenerating] = useState<string | null>(null);
  const [openReports, setOpenReports] = useState<{ id: ReportId; name: string }[]>([]);
  const [toast, setToast]            = useState<string | null>(null);

  function showToast(msg: string) {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  }

  function handleGenerate(id: ReportId, name: string) {
    setGenerating(id);
    setTimeout(() => {
      setLastGenDates((prev) => ({ ...prev, [id]: today }));
      setGenerating(null);
      setOpenReports((prev) => prev.some((r) => r.id === id) ? prev : [...prev, { id, name }]);
      showToast(`${name} generated`);
    }, 1800);
  }

  function closeReport(id: ReportId) {
    setOpenReports((prev) => prev.filter((r) => r.id !== id));
  }

  const CSV_DATA: Record<ReportId, { headers: string[]; rows: string[][] }> = {
    employee:   { headers: ["Name","Emp ID","Dept","Status","Work Mode"], rows: [["Arjun Sharma","EMP001","Engineering","Active","WFH"],["Priya Patel","EMP002","Engineering","Active","Office"],["Ravi Kumar","EMP003","Engineering","Active","Office"],["Ananya Singh","EMP004","HR","Active","Office"],["Vikram Mehta","EMP005","Sales","Active","Field"],["Kavya Reddy","EMP006","Engineering","Active","WFH"],["Suresh Nair","EMP007","Finance","Active","Office"],["Deepa Krishnan","EMP008","Marketing","Active","WFH"]] },
    hiring:     { headers: ["Candidate","Role","Stage","Applied On","Status"], rows: [["Rajiv Nair","Frontend Dev","Interview","2026-05-10","Active"],["Simran Kaur","Product Manager","Screening","2026-05-12","Active"],["Ankit Joshi","Backend Eng","Offer Sent","2026-05-05","Active"],["Pooja Iyer","HR Executive","Selected","2026-04-28","Active"],["Kunal Mehta","DevOps Eng","Applied","2026-05-14","Active"]] },
    attendance: { headers: ["Name","Date","Clock In","Clock Out","Hours","Status","Late"], rows: [["Arjun Sharma","2026-05-28","09:05","19:15","10h 10m","Present","No"],["Priya Patel","2026-05-28","08:55","18:00","9h 05m","Present","No"],["Ravi Kumar","2026-05-28","09:45","18:30","8h 45m","Present","Yes"],["Kavya Reddy","2026-05-28","10:30","14:30","4h 00m","Half Day","Yes"],["Vikram Mehta","2026-05-28","—","—","—","Absent","No"]] },
    leave:      { headers: ["Name","Leave Type","From","To","Days","Status","Applied On"], rows: [["Arjun Sharma","Casual","2026-05-26","2026-05-27","2","Pending","2026-05-22"],["Priya Patel","Sick","2026-05-20","2026-05-22","3","Approved","2026-05-19"],["Kavya Reddy","Casual","2026-06-02","2026-06-04","3","Pending","2026-05-21"],["Suresh Nair","Paid","2026-05-28","2026-06-01","5","Approved","2026-05-15"]] },
    payroll:    { headers: ["Name","Emp ID","Salary","Incentive","Deductions","Net Pay","Status","Payment Date"], rows: [["Arjun Sharma","EMP001","95000","10000","12000","98000","Paid","2026-05-31"],["Priya Patel","EMP002","120000","15000","15000","120000","Paid","2026-05-31"],["Ravi Kumar","EMP003","180000","25000","30000","195000","Processing",""],["Vikram Mehta","EMP005","75000","20000","9000","86000","Pending",""],["Kavya Reddy","EMP006","70000","0","8500","61500","Paid","2026-05-31"]] },
    goal:       { headers: ["Name","Goal","Progress","Due Date","Status"], rows: [["Arjun Sharma","Launch v2.0 API","75%","2026-06-30","On Track"],["Priya Patel","Team OKRs Q2","60%","2026-06-30","At Risk"],["Vikram Mehta","Close 10 Deals","80%","2026-06-30","On Track"],["Ananya Singh","Hire 5 Engineers","40%","2026-07-31","Behind"]] },
    internship: { headers: ["Name","Department","Internship Period","Converted","Full-time Offer"], rows: [["Mohit Agarwal","Engineering","Jan–Jun 2026","Yes","Yes"],["Rina Shah","Marketing","Dec–May 2026","Yes","Yes"],["Tanmay Bose","Sales","Feb–Jul 2026","No","Pending"],["Aisha Khanna","HR","Mar–Aug 2026","No","Pending"]] },
  };

  function handleDownload(id: ReportId, name: string) {
    const { headers, rows } = CSV_DATA[id];
    const csv = [headers, ...rows].map((r) => r.map((c) => `"${c}"`).join(",")).join("\n");
    const a = Object.assign(document.createElement("a"), { href: URL.createObjectURL(new Blob([csv], { type: "text/csv" })), download: `${name.replace(/\s+/g, "_")}.csv` });
    a.click(); URL.revokeObjectURL(a.href);
    showToast(`${name} downloaded`);
  }

  const TABS = ["Reports", "Analytics"] as const;
  type Tab = typeof TABS[number];
  const [activeTab, setActiveTab] = useState<Tab>("Reports");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-500 text-sm mt-1">Generate and download comprehensive HR reports</p>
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

        {/* ── Reports ── */}
        {activeTab === "Reports" && (
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {reportCards.map((r) => {
                const IconComp = r.icon;
                const isGenerating = generating === r.id;
                const isToday = lastGenDates[r.id] === today;
                return (
                  <div key={r.id} className={`bg-gray-50 rounded-2xl p-5 flex flex-col gap-4 transition-all ${isGenerating ? "ring-2 ring-[#4F3CC9]/30" : ""}`}>
                    <div className="w-10 h-10 rounded-xl bg-[#EDE9FF] flex items-center justify-center">
                      <IconComp size={20} className="text-[#4F3CC9]" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{r.name}</p>
                      <p className="text-xs text-gray-500 mt-1">{r.desc}</p>
                      <div className="flex items-center gap-1.5 mt-2">
                        {isToday && <CheckCircle size={11} className="text-green-500 shrink-0" />}
                        <p className={`text-xs ${isToday ? "text-green-600 font-medium" : "text-gray-400"}`}>
                          Last generated: {lastGenDates[r.id]}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleGenerate(r.id, r.name)}
                        disabled={isGenerating}
                        className={`flex-1 flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-medium transition-all
                          ${isGenerating ? "bg-[#4F3CC9]/70 text-white cursor-not-allowed" : "bg-[#4F3CC9] text-white hover:bg-[#3d2fa8]"}`}
                      >
                        {isGenerating ? <><Loader2 size={12} className="animate-spin" /> Generating…</> : "Generate"}
                      </button>
                      <button
                        onClick={() => handleDownload(r.id, r.name)}
                        className="p-2 rounded-xl border border-gray-200 bg-white hover:bg-gray-50 text-gray-500 transition-colors"
                        title={`Download ${r.name}`}
                      >
                        <Download size={14} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ── Analytics ── */}
        {activeTab === "Analytics" && (
          <div className="p-6 space-y-4">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-2xl p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">Hiring Funnel</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={hiringFunnelData}>
                    <XAxis dataKey="stage" tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 11, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px" }} />
                    <Bar dataKey="count" name="Candidates" fill="#4F3CC9" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">Attendance Trends (6 Months)</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={attendanceTrendData}>
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis domain={[80, 100]} tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px" }} formatter={(v) => [`${v}%`, "Present %"]} />
                    <Line type="monotone" dataKey="pct" stroke="#4F3CC9" strokeWidth={2.5} dot={{ fill: "#4F3CC9", r: 4 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">Payroll Trends (6 Months)</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={payrollTrendData}>
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px" }} formatter={(v) => [`₹${v}L`, "Total Payroll"]} />
                    <Bar dataKey="cost" name="Payroll (L)" fill="#7C63DC" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div className="bg-gray-50 rounded-2xl p-6">
                <h2 className="text-base font-semibold text-gray-900 mb-4">Department Growth (6 Months)</h2>
                <ResponsiveContainer width="100%" height={250}>
                  <LineChart data={deptGrowthData}>
                    <XAxis dataKey="month" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                    <Tooltip contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px" }} />
                    <Line type="monotone" dataKey="Engineering" stroke="#4F3CC9" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="Sales" stroke="#F87171" strokeWidth={2} dot={{ r: 3 }} />
                    <Line type="monotone" dataKey="Marketing" stroke="#FBBF24" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                </ResponsiveContainer>
                <div className="flex gap-4 mt-2">
                  <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-1.5 rounded bg-[#4F3CC9] inline-block"/>Engineering</span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-1.5 rounded bg-[#F87171] inline-block"/>Sales</span>
                  <span className="flex items-center gap-1.5 text-xs text-gray-500"><span className="w-3 h-1.5 rounded bg-[#FBBF24] inline-block"/>Marketing</span>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 rounded-2xl p-6">
              <h2 className="text-base font-semibold text-gray-900 mb-4">Employee Performance Trend (Quarterly)</h2>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={perfTrendData}>
                  <XAxis dataKey="quarter" tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <YAxis domain={[70, 100]} tick={{ fontSize: 12, fill: "#9CA3AF" }} axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: "12px", border: "none", fontSize: "12px" }} formatter={(v) => [`${v}`, "Avg Score"]} />
                  <Line type="monotone" dataKey="score" stroke="#4F3CC9" strokeWidth={2.5} dot={{ fill: "#4F3CC9", r: 5 }} activeDot={{ r: 7 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}

      </div>

      {/* Draggable Report Windows */}
      {openReports.map((r) => (
        <DraggableReport key={r.id} report={r} onClose={() => closeReport(r.id)} />
      ))}

      {/* Toast */}
      {toast && (
        <div className="fixed bottom-6 right-6 z-[60] flex items-center gap-2 bg-gray-900 text-white text-sm px-4 py-3 rounded-2xl shadow-xl">
          <CheckCircle size={16} className="text-green-400 shrink-0" />
          {toast}
        </div>
      )}
    </div>
  );
}

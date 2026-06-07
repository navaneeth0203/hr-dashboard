"use client";
import { useState, useEffect, useCallback } from "react";
import { Search, Pencil, X, Download, MapPin, Clock, TrendingUp, Users, AlertTriangle, Wifi } from "lucide-react";
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, PieChart, Pie, Cell,
} from "recharts";

type AttendanceStatus = "Present" | "Absent" | "Half Day" | "Leave" | "Week Off";
type WorkLocation = "Office" | "WFH" | "Client Site";

interface AttendanceRecord {
  id: string; name: string; empId: string; dept: string; manager: string;
  location: WorkLocation; shift: string; date: string;
  clockIn: string; clockOut: string; workingHours: string;
  overtimeHours: string; status: AttendanceStatus; late: boolean;
}

const initRecords: AttendanceRecord[] = [
  { id: "1",  name: "Arjun Sharma",    empId: "EMP001", dept: "Engineering", manager: "Priya Patel",  location: "WFH",        shift: "9AM-6PM", date: "2026-05-28", clockIn: "09:05", clockOut: "19:15", workingHours: "10h 10m", overtimeHours: "1h 10m", status: "Present",  late: false },
  { id: "2",  name: "Priya Patel",     empId: "EMP002", dept: "Engineering", manager: "Ravi Kumar",   location: "Office",     shift: "9AM-6PM", date: "2026-05-28", clockIn: "08:55", clockOut: "18:00", workingHours: "9h 05m",  overtimeHours: "-",      status: "Present",  late: false },
  { id: "3",  name: "Ravi Kumar",      empId: "EMP003", dept: "Engineering", manager: "CEO",          location: "Office",     shift: "9AM-6PM", date: "2026-05-28", clockIn: "09:45", clockOut: "18:30", workingHours: "8h 45m",  overtimeHours: "-",      status: "Present",  late: true  },
  { id: "4",  name: "Ananya Singh",    empId: "EMP004", dept: "HR",          manager: "Ravi Kumar",   location: "Office",     shift: "9AM-6PM", date: "2026-05-28", clockIn: "",      clockOut: "",      workingHours: "-",       overtimeHours: "-",      status: "Leave",    late: false },
  { id: "5",  name: "Vikram Mehta",    empId: "EMP005", dept: "Sales",       manager: "Ananya Singh", location: "Client Site", shift: "9AM-6PM", date: "2026-05-28", clockIn: "",     clockOut: "",      workingHours: "-",       overtimeHours: "-",      status: "Absent",   late: false },
  { id: "6",  name: "Kavya Reddy",     empId: "EMP006", dept: "Engineering", manager: "Priya Patel",  location: "WFH",        shift: "9AM-6PM", date: "2026-05-28", clockIn: "10:30", clockOut: "14:30", workingHours: "4h 00m",  overtimeHours: "-",      status: "Half Day", late: true  },
  { id: "7",  name: "Suresh Nair",     empId: "EMP007", dept: "Finance",     manager: "Ananya Singh", location: "Office",     shift: "9AM-6PM", date: "2026-05-28", clockIn: "09:00", clockOut: "18:00", workingHours: "9h 00m",  overtimeHours: "-",      status: "Present",  late: false },
  { id: "8",  name: "Deepa Krishnan",  empId: "EMP008", dept: "Marketing",   manager: "Vikram Mehta", location: "WFH",        shift: "9AM-6PM", date: "2026-05-28", clockIn: "09:35", clockOut: "19:20", workingHours: "9h 45m",  overtimeHours: "45m",    status: "Present",  late: true  },
  { id: "9",  name: "Mohit Agarwal",   empId: "EMP009", dept: "Engineering", manager: "Priya Patel",  location: "WFH",        shift: "9AM-6PM", date: "2026-05-28", clockIn: "08:50", clockOut: "18:50", workingHours: "10h 00m", overtimeHours: "1h 00m", status: "Present",  late: false },
  { id: "10", name: "Pooja Verma",     empId: "EMP010", dept: "Operations",  manager: "Ravi Kumar",   location: "Office",     shift: "9AM-6PM", date: "2026-05-28", clockIn: "",      clockOut: "",      workingHours: "-",       overtimeHours: "-",      status: "Absent",   late: false },
  { id: "11", name: "Karan Singh",     empId: "EMP011", dept: "Engineering", manager: "Priya Patel",  location: "Office",     shift: "9AM-6PM", date: "2026-05-28", clockIn: "09:10", clockOut: "18:05", workingHours: "8h 55m",  overtimeHours: "-",      status: "Present",  late: false },
  { id: "12", name: "Nisha Gupta",     empId: "EMP012", dept: "HR",          manager: "Ananya Singh", location: "Office",     shift: "9AM-6PM", date: "2026-05-28", clockIn: "09:55", clockOut: "18:10", workingHours: "8h 15m",  overtimeHours: "-",      status: "Present",  late: true  },
  { id: "13", name: "Ajay Verma",      empId: "EMP013", dept: "Finance",     manager: "Suresh Nair",  location: "WFH",        shift: "9AM-6PM", date: "2026-05-28", clockIn: "",      clockOut: "",      workingHours: "-",       overtimeHours: "-",      status: "Leave",    late: false },
  { id: "14", name: "Sneha Pillai",    empId: "EMP014", dept: "Sales",       manager: "Vikram Mehta", location: "Client Site", shift: "9AM-6PM", date: "2026-05-28", clockIn: "09:02", clockOut: "18:00", workingHours: "8h 58m",  overtimeHours: "-",      status: "Present",  late: false },
  { id: "15", name: "Rahul Yadav",     empId: "EMP015", dept: "Finance",     manager: "Suresh Nair",  location: "WFH",        shift: "9AM-6PM", date: "2026-05-28", clockIn: "10:00", clockOut: "14:30", workingHours: "4h 30m",  overtimeHours: "-",      status: "Half Day", late: true  },
];

// Heatmap data — 5 weeks x 5 days (Mon-Fri), attendance % per day
const heatmapData = [
  [92, 88, 95, 91, 85],
  [87, 93, 90, 96, 82],
  [94, 89, 91, 88, 90],
  [86, 95, 93, 87, 91],
  [90, 88, 94, 92, 89],
];
const heatmapDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const heatmapWeeks = ["W1 May", "W2 May", "W3 May", "W4 May", "W5 May"];

// Absenteeism trend (last 6 months)
const absenteeismTrend = [
  { month: "Dec", absent: 8, late: 12 },
  { month: "Jan", absent: 11, late: 15 },
  { month: "Feb", absent: 7,  late: 10 },
  { month: "Mar", absent: 9,  late: 14 },
  { month: "Apr", absent: 6,  late: 11 },
  { month: "May", absent: 11, late: 14 },
];

// Overtime data
const overtimeData = [
  { name: "Arjun",  hours: 1.2 },
  { name: "Mohit",  hours: 1.0 },
  { name: "Deepa",  hours: 0.75 },
  { name: "Karan",  hours: 0.5 },
  { name: "Priya",  hours: 0.3 },
];

// Shift compliance (% of employees meeting required hours)
const shiftCompliance = [
  { dept: "Engineering", compliance: 88 },
  { dept: "HR",          compliance: 95 },
  { dept: "Sales",       compliance: 72 },
  { dept: "Finance",     compliance: 91 },
  { dept: "Marketing",   compliance: 84 },
  { dept: "Operations",  compliance: 78 },
];

// Late login tracker
const lateTracker = [
  { name: "Kavya Reddy",    empId: "EMP006", lateDays: 8,  avgDelay: "28m" },
  { name: "Rahul Yadav",    empId: "EMP015", lateDays: 6,  avgDelay: "22m" },
  { name: "Ravi Kumar",     empId: "EMP003", lateDays: 4,  avgDelay: "18m" },
  { name: "Deepa Krishnan", empId: "EMP008", lateDays: 3,  avgDelay: "12m" },
  { name: "Nisha Gupta",    empId: "EMP012", lateDays: 3,  avgDelay: "20m" },
];

// Geo / Location data
const geoData = [
  { location: "Office - Bengaluru HQ",   count: 6,  pct: 40 },
  { location: "WFH",                     count: 6,  pct: 40 },
  { location: "Client Site / Field",     count: 2,  pct: 13 },
  { location: "Not Logged In",           count: 1,  pct: 7  },
];

const PIE_COLORS = ["#4F3CC9", "#10B981", "#F59E0B", "#EF4444"];

const monthlyReport = [
  { name: "Arjun Sharma",    empId: "EMP001", dept: "Engineering", present: 22, absent: 0,  halfDays: 1, late: 2, overtime: "5h 30m", avgHours: "9.1h" },
  { name: "Priya Patel",     empId: "EMP002", dept: "Engineering", present: 21, absent: 1,  halfDays: 0, late: 0, overtime: "-",       avgHours: "9.0h" },
  { name: "Ravi Kumar",      empId: "EMP003", dept: "Engineering", present: 20, absent: 1,  halfDays: 1, late: 4, overtime: "2h 00m",  avgHours: "8.7h" },
  { name: "Ananya Singh",    empId: "EMP004", dept: "HR",          present: 19, absent: 2,  halfDays: 1, late: 1, overtime: "-",       avgHours: "8.9h" },
  { name: "Vikram Mehta",    empId: "EMP005", dept: "Sales",       present: 15, absent: 6,  halfDays: 1, late: 2, overtime: "-",       avgHours: "8.5h" },
  { name: "Kavya Reddy",     empId: "EMP006", dept: "Engineering", present: 18, absent: 2,  halfDays: 2, late: 8, overtime: "-",       avgHours: "7.9h" },
  { name: "Suresh Nair",     empId: "EMP007", dept: "Finance",     present: 22, absent: 0,  halfDays: 0, late: 0, overtime: "1h 00m",  avgHours: "9.0h" },
  { name: "Deepa Krishnan",  empId: "EMP008", dept: "Marketing",   present: 20, absent: 1,  halfDays: 1, late: 3, overtime: "3h 15m",  avgHours: "9.3h" },
  { name: "Mohit Agarwal",   empId: "EMP009", dept: "Engineering", present: 23, absent: 0,  halfDays: 0, late: 0, overtime: "6h 00m",  avgHours: "9.8h" },
  { name: "Pooja Verma",     empId: "EMP010", dept: "Operations",  present: 14, absent: 7,  halfDays: 1, late: 1, overtime: "-",       avgHours: "8.2h" },
  { name: "Karan Singh",     empId: "EMP011", dept: "Engineering", present: 21, absent: 1,  halfDays: 0, late: 1, overtime: "-",       avgHours: "8.9h" },
  { name: "Nisha Gupta",     empId: "EMP012", dept: "HR",          present: 20, absent: 1,  halfDays: 1, late: 3, overtime: "-",       avgHours: "8.6h" },
  { name: "Ajay Verma",      empId: "EMP013", dept: "Finance",     present: 17, absent: 3,  halfDays: 2, late: 0, overtime: "-",       avgHours: "8.4h" },
  { name: "Sneha Pillai",    empId: "EMP014", dept: "Sales",       present: 22, absent: 0,  halfDays: 0, late: 1, overtime: "1h 30m",  avgHours: "9.1h" },
  { name: "Rahul Yadav",     empId: "EMP015", dept: "Finance",     present: 16, absent: 4,  halfDays: 2, late: 6, overtime: "-",       avgHours: "7.8h" },
];

const statusColor: Record<AttendanceStatus, string> = {
  Present: "bg-green-100 text-green-700",
  Absent: "bg-red-100 text-red-700",
  "Half Day": "bg-yellow-100 text-yellow-700",
  Leave: "bg-purple-100 text-purple-700",
  "Week Off": "bg-gray-100 text-gray-600",
};

function heatColor(pct: number) {
  if (pct >= 95) return "bg-green-600 text-white";
  if (pct >= 90) return "bg-green-400 text-white";
  if (pct >= 85) return "bg-green-200 text-green-900";
  if (pct >= 80) return "bg-yellow-200 text-yellow-900";
  return "bg-red-200 text-red-900";
}

const blankCorrection = { name: "", date: "", clockIn: "", clockOut: "", status: "Present" as AttendanceStatus, reason: "" };

interface RegRequest {
  id: string;
  date: string;
  day: string;
  reason: string;
  actualArrival: string;
  status: "Pending" | "Approved" | "Rejected";
  hrComment?: string;
  empName?: string;
  empId?: string;
}

const MOCK_REG_REQUESTS: RegRequest[] = [
  {
    id: "mock1",
    date: "May 08, 2026",
    day: "Thu",
    reason: "Heavy traffic on outer ring road due to an accident. I was stuck for over 2 hours and reached office late. My badge swipe was not recorded.",
    actualArrival: "11:30",
    status: "Pending",
    empName: "Arjun Sharma",
    empId: "EMP001",
  },
  {
    id: "mock2",
    date: "May 08, 2026",
    day: "Thu",
    reason: "Metro was suspended due to technical fault. Had to arrange alternate transport which took longer than expected.",
    actualArrival: "12:00",
    status: "Pending",
    empName: "Pooja Verma",
    empId: "EMP010",
  },
];

export default function AttendancePage() {
  const [records, setRecords] = useState<AttendanceRecord[]>(initRecords);
  const [search, setSearch] = useState("");
  const [managerFilter, setManagerFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [shiftFilter, setShiftFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [dateFrom, setDateFrom] = useState("2026-05-28");
  const [dateTo, setDateTo] = useState("2026-05-28");
  const [editRecord, setEditRecord] = useState<AttendanceRecord | null>(null);
  const [correction, setCorrection] = useState({ ...blankCorrection });
  const [month, setMonth] = useState("May 2026");
  const [regRequests, setRegRequests] = useState<RegRequest[]>(MOCK_REG_REQUESTS);
  const [hrComment, setHrComment] = useState<Record<string, string>>({});
  const [regToast, setRegToast] = useState<string | null>(null);
  const [liveSeconds, setLiveSeconds] = useState(0);

  // ── Live clock polling — merges real employee clock-in/out into HR records ─
  interface ClockRecord { empId: string; empName: string; date: string; clockInTs: number; clockInStr: string; clockOutStr?: string; totalSeconds?: number; status: "clocked-in" | "clocked-out"; isLate: boolean; }

  function fmtHours(secs: number) {
    if (!secs) return "—";
    const h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60);
    return `${h}h ${String(m).padStart(2, "0")}m`;
  }

  const syncClockData = useCallback(() => {
    const today = new Date().toISOString().slice(0, 10);
    fetch("/api/clock")
      .then((r) => r.json())
      .then((clockData: ClockRecord[]) => {
        const todayClocks = clockData.filter((c) => c.date === today);
        if (todayClocks.length === 0) return;

        // Tick live seconds for any clocked-in employee
        const clocked = todayClocks.find((c) => c.status === "clocked-in");
        if (clocked) setLiveSeconds(Math.floor((Date.now() - clocked.clockInTs) / 1000));

        setRecords((prev) => prev.map((rec) => {
          const clock = todayClocks.find((c) => c.empId === rec.empId);
          if (!clock) return rec;
          const secs = clock.status === "clocked-in"
            ? Math.floor((Date.now() - clock.clockInTs) / 1000)
            : (clock.totalSeconds ?? 0);
          return {
            ...rec,
            clockIn:      clock.clockInStr,
            clockOut:     clock.clockOutStr ?? (clock.status === "clocked-in" ? "Ongoing" : "—"),
            workingHours: fmtHours(secs),
            status:       secs > 0 ? "Present" as const : rec.status,
            late:         clock.isLate,
          };
        }));
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    syncClockData();
    const interval = setInterval(syncClockData, 10000);
    return () => clearInterval(interval);
  }, [syncClockData]);

  // Also tick live working hours every second for clocked-in employees
  useEffect(() => {
    const t = setInterval(() => setLiveSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, []);

  // Load from shared API and poll every 8s for new employee submissions
  function loadRegRequests() {
    fetch("/api/regularization")
      .then((r) => r.json())
      .then((apiData: RegRequest[]) => {
        setRegRequests((prev) => {
          // Merge API data with mock data: API data takes precedence, mocks fill the rest
          const merged = [...MOCK_REG_REQUESTS];
          apiData.forEach((r) => {
            const idx = merged.findIndex((m) => m.id === r.id);
            if (idx !== -1) merged[idx] = r;
            else merged.push(r);
          });
          return merged;
        });
      })
      .catch(() => {}); // API not running — keep mock data
  }

  useEffect(() => {
    loadRegRequests();
    const interval = setInterval(loadRegRequests, 8000);
    return () => clearInterval(interval);
  }, []);

  async function actionRequest(id: string, action: "Approved" | "Rejected") {
    const req = regRequests.find((r) => r.id === id);
    const comment = hrComment[id] ?? "";
    const payload = { id, status: action, hrComment: comment };

    // Optimistic update
    setRegRequests((prev) => prev.map((r) => r.id === id ? { ...r, ...payload } : r));

    // PATCH via shared API so employee app picks it up on next poll
    try {
      await fetch("/api/regularization", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {}

    // If approved, update the HR attendance log in real time
    if (action === "Approved" && req) {
      setRecords((prev) =>
        prev.map((r) => {
          if (r.date === req.date && (r.empId === req.empId || r.name === req.empName)) {
            const [h, m] = req.actualArrival.split(":").map(Number);
            const suffix = h >= 12 ? "PM" : "AM";
            const h12 = h > 12 ? h - 12 : h === 0 ? 12 : h;
            const clockInFormatted = `${String(h12).padStart(2, "0")}:${String(m).padStart(2, "0")} ${suffix}`;
            return { ...r, status: "Present" as const, clockIn: clockInFormatted, late: true };
          }
          return r;
        })
      );
    }

    setRegToast(`Request ${action === "Approved" ? "approved ✓" : "rejected ✗"} — ${req?.empName}`);
    setTimeout(() => setRegToast(null), 3500);
  }

  const filtered = records.filter((r) => {
    const matchSearch = r.name.toLowerCase().includes(search.toLowerCase()) || r.empId.toLowerCase().includes(search.toLowerCase());
    const matchStatus = statusFilter === "All" || r.status === statusFilter;
    const matchManager = managerFilter === "All" || r.manager === managerFilter;
    const matchLocation = locationFilter === "All" || r.location === locationFilter;
    return matchSearch && matchStatus && matchManager && matchLocation;
  });

  const presentCount = filtered.filter(r => r.status === "Present").length;
  const absentCount = filtered.filter(r => r.status === "Absent").length;
  const lateCount = filtered.filter(r => r.late).length;
  const halfDayCount = filtered.filter(r => r.status === "Half Day").length;
  const wfhCount = filtered.filter(r => r.location === "WFH" && r.status === "Present").length;
  const overtimeCount = filtered.filter(r => r.overtimeHours !== "-").length;

  const wfhPieData = [
    { name: "Office", value: filtered.filter(r => r.location === "Office").length },
    { name: "WFH", value: filtered.filter(r => r.location === "WFH").length },
    { name: "Client Site", value: filtered.filter(r => r.location === "Client Site").length },
  ];

  function openEdit(r: AttendanceRecord) {
    setEditRecord(r);
    setCorrection({ name: r.name, date: r.date, clockIn: r.clockIn, clockOut: r.clockOut, status: r.status, reason: "" });
  }

  function saveCorrection() {
    if (!editRecord) return;
    setRecords(records.map((r) => r.id === editRecord.id ? { ...r, clockIn: correction.clockIn, clockOut: correction.clockOut, status: correction.status, late: correction.clockIn > "09:30" } : r));
    setEditRecord(null);
  }

  const inputCls = "px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] bg-white";

  const TABS = ["Overview", "Attendance Requests", "Daily Attendance", "Monthly Report"] as const;
  type Tab = typeof TABS[number];
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Attendance & Workforce Analytics</h1>
          <p className="text-gray-500 text-sm mt-1">Operational visibility across teams, locations and shifts</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-[#4F3CC9] text-white rounded-xl px-4 py-2 text-sm font-medium hover:bg-[#3d2fa8]">Mark Attendance</button>
          <button className="flex items-center gap-2 border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-600 hover:bg-gray-50">
            <Download size={14} /> Export
          </button>
        </div>
      </div>

      {/* ── Filters ── */}
      <div className="bg-white rounded-2xl shadow-sm p-4">
        <p className="text-xs font-semibold text-gray-500 uppercase mb-3">Filters</p>
        <div className="flex flex-wrap gap-3">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">From</label>
            <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} className={inputCls} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">To</label>
            <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} className={inputCls} />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Manager</label>
            <select value={managerFilter} onChange={(e) => setManagerFilter(e.target.value)} className={inputCls}>
              {["All","Priya Patel","Ravi Kumar","Ananya Singh","Vikram Mehta","Suresh Nair"].map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Location</label>
            <select value={locationFilter} onChange={(e) => setLocationFilter(e.target.value)} className={inputCls}>
              {["All","Office","WFH","Client Site"].map(l => <option key={l}>{l}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Shift</label>
            <select value={shiftFilter} onChange={(e) => setShiftFilter(e.target.value)} className={inputCls}>
              {["All","9AM-6PM","10AM-7PM","Night Shift"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Status</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className={inputCls}>
              {["All","Present","Absent","Half Day","Leave","Week Off"].map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-400">Search</label>
            <div className="relative">
              <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input placeholder="Employee / ID" value={search} onChange={(e) => setSearch(e.target.value)} className={`${inputCls} pl-8 w-44`} />
            </div>
          </div>
        </div>
      </div>

      {/* ── KPI Cards ── */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
        {[
          { label: "Present",   val: presentCount,  icon: <Users size={16}/>,         bg: "bg-green-50",   text: "text-green-700"  },
          { label: "Absent",    val: absentCount,   icon: <AlertTriangle size={16}/>,  bg: "bg-red-50",     text: "text-red-700"    },
          { label: "Late",      val: lateCount,     icon: <Clock size={16}/>,          bg: "bg-orange-50",  text: "text-orange-700" },
          { label: "Half Day",  val: halfDayCount,  icon: <TrendingUp size={16}/>,     bg: "bg-yellow-50",  text: "text-yellow-700" },
          { label: "WFH",       val: wfhCount,      icon: <Wifi size={16}/>,           bg: "bg-blue-50",    text: "text-blue-700"   },
          { label: "Overtime",  val: overtimeCount, icon: <Clock size={16}/>,          bg: "bg-purple-50",  text: "text-purple-700" },
        ].map((c) => (
          <div key={c.label} className={`${c.bg} rounded-2xl p-4 flex items-center gap-3`}>
            <div className={`${c.text} opacity-70`}>{c.icon}</div>
            <div>
              <p className={`text-xl font-bold ${c.text}`}>{c.val}</p>
              <p className="text-xs text-gray-500 mt-0.5">{c.label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* ── Tab Bar ── */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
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

        {/* ── Overview ── */}
        {activeTab === "Overview" && (
          <div className="p-6 space-y-6">

      {/* ── Row 1: Heatmap + WFH vs Office ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Daily Attendance Heatmap */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Daily Attendance Heatmap</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr>
                  <th className="py-1 pr-3 text-left text-gray-400 font-normal w-20"></th>
                  {heatmapDays.map(d => <th key={d} className="py-1 px-2 text-center text-gray-500 font-medium">{d}</th>)}
                </tr>
              </thead>
              <tbody>
                {heatmapData.map((row, wi) => (
                  <tr key={wi}>
                    <td className="py-1 pr-3 text-gray-400 text-xs">{heatmapWeeks[wi]}</td>
                    {row.map((pct, di) => (
                      <td key={di} className="py-1 px-1">
                        <div className={`rounded-lg py-2 text-center font-semibold text-xs cursor-default ${heatColor(pct)}`} title={`${pct}% attendance`}>
                          {pct}%
                        </div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex items-center gap-3 mt-4 flex-wrap">
            <span className="text-xs text-gray-400">Legend:</span>
            {[["≥95%","bg-green-600 text-white"],["90-94%","bg-green-400 text-white"],["85-89%","bg-green-200 text-green-900"],["80-84%","bg-yellow-200 text-yellow-900"],["<80%","bg-red-200 text-red-900"]].map(([label, cls]) => (
              <span key={label} className={`text-xs px-2 py-0.5 rounded-md font-medium ${cls}`}>{label}</span>
            ))}
          </div>
        </div>

        {/* WFH vs Office */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">WFH vs Office Distribution</h2>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width={160} height={160}>
              <PieChart>
                <Pie data={wfhPieData} cx="50%" cy="50%" innerRadius={45} outerRadius={72} dataKey="value" paddingAngle={3}>
                  {wfhPieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i]} />)}
                </Pie>
                <Tooltip formatter={(v) => [`${v} employees`]} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-3">
              {wfhPieData.map((item, i) => (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                    <span className="text-sm text-gray-700">{item.name}</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">{item.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-3">
            {geoData.map((g) => (
              <div key={g.location} className="bg-[#F5F3FF] rounded-xl p-3 text-center">
                <MapPin size={14} className="text-[#4F3CC9] mx-auto mb-1" />
                <p className="text-xs text-gray-500 leading-tight">{g.location.split(" - ")[0]}</p>
                <p className="text-lg font-bold text-[#4F3CC9]">{g.count}</p>
                <p className="text-xs text-gray-400">{g.pct}%</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Row 2: Late Login Tracker + Absenteeism Trends ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Late Login Tracker */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-base font-semibold text-gray-900">Late Login Tracker</h2>
            <span className="text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded-full font-medium">Top Offenders</span>
          </div>
          <div className="space-y-3">
            {lateTracker.map((emp, i) => (
              <div key={emp.empId} className="flex items-center gap-3">
                <span className="text-xs font-bold text-gray-400 w-5">#{i+1}</span>
                <div className="w-8 h-8 rounded-full bg-[#EDE9FF] text-[#4F3CC9] flex items-center justify-center text-xs font-bold shrink-0">
                  {emp.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{emp.name}</p>
                  <p className="text-xs text-gray-400">{emp.empId}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-orange-600">{emp.lateDays} days</p>
                  <p className="text-xs text-gray-400">avg +{emp.avgDelay}</p>
                </div>
                <div className="w-20">
                  <div className="w-full bg-gray-100 rounded-full h-1.5">
                    <div className="h-1.5 rounded-full bg-orange-400" style={{ width: `${(emp.lateDays / 10) * 100}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-3">Today&apos;s Late Arrivals</h3>
            <div className="space-y-1">
              {filtered.filter(r => r.late).map(r => (
                <div key={r.id} className="flex items-center justify-between px-3 py-2 bg-red-50 rounded-xl">
                  <span className="text-sm text-gray-700">{r.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-red-600 font-medium">{r.clockIn}</span>
                    <span className="text-xs bg-red-100 text-red-700 px-1.5 py-0.5 rounded-full">Late</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Absenteeism Trends */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Absenteeism Trends (6 Months)</h2>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={absenteeismTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip />
              <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="absent" stroke="#EF4444" strokeWidth={2} dot={{ r: 4 }} name="Absent" />
              <Line type="monotone" dataKey="late" stroke="#F59E0B" strokeWidth={2} dot={{ r: 4 }} name="Late Logins" />
            </LineChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="bg-red-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Avg Absent/Month</p>
              <p className="text-lg font-bold text-red-600">8.7</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Avg Late/Month</p>
              <p className="text-lg font-bold text-yellow-600">12.7</p>
            </div>
            <div className="bg-orange-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Absenteeism Rate</p>
              <p className="text-lg font-bold text-orange-600">5.8%</p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Row 3: Shift Compliance + Overtime ── */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Shift Compliance */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Shift Compliance by Department</h2>
          <div className="space-y-3">
            {shiftCompliance.map((s) => (
              <div key={s.dept} className="flex items-center gap-3">
                <span className="text-sm text-gray-700 w-28 shrink-0">{s.dept}</span>
                <div className="flex-1 bg-gray-100 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full ${s.compliance >= 90 ? "bg-green-500" : s.compliance >= 80 ? "bg-yellow-400" : "bg-red-400"}`}
                    style={{ width: `${s.compliance}%` }}
                  />
                </div>
                <span className={`text-sm font-semibold w-10 text-right ${s.compliance >= 90 ? "text-green-700" : s.compliance >= 80 ? "text-yellow-600" : "text-red-600"}`}>
                  {s.compliance}%
                </span>
              </div>
            ))}
          </div>
          <div className="flex gap-4 mt-5">
            {[["≥90% On Track","bg-green-100 text-green-700"],["80-89% Watch","bg-yellow-100 text-yellow-700"],["<80% Action Needed","bg-red-100 text-red-700"]].map(([l, c]) => (
              <span key={l} className={`text-xs px-2 py-0.5 rounded-full font-medium ${c}`}>{l}</span>
            ))}
          </div>
        </div>

        {/* Overtime Hours */}
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <h2 className="text-base font-semibold text-gray-900 mb-4">Overtime Hours (This Month)</h2>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={overtimeData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" horizontal={false} />
              <XAxis type="number" tick={{ fontSize: 11 }} unit="h" />
              <YAxis dataKey="name" type="category" tick={{ fontSize: 11 }} width={55} />
              <Tooltip formatter={(v) => [`${v}h overtime`]} />
              <Bar dataKey="hours" fill="#4F3CC9" radius={[0, 6, 6, 0]} name="Overtime (hrs)" />
            </BarChart>
          </ResponsiveContainer>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="bg-purple-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Total OT Hours</p>
              <p className="text-lg font-bold text-purple-700">14.2h</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-3 text-center">
              <p className="text-xs text-gray-500">Employees with OT</p>
              <p className="text-lg font-bold text-purple-700">{overtimeCount}</p>
            </div>
          </div>
        </div>
      </div>

          </div>
        )}

        {/* ── Attendance Requests ── */}
        {activeTab === "Attendance Requests" && (
          <div className="p-6 space-y-6">

      {/* ── Regularization Requests ── */}
      {regRequests.filter((r) => r.status === "Pending").length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden border-l-4 border-orange-400">
          <div className="px-6 py-4 border-b flex items-center justify-between">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold text-gray-900">Attendance Regularization Requests</h2>
              <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-orange-100 text-orange-700">
                {regRequests.filter((r) => r.status === "Pending").length} Pending
              </span>
            </div>
          </div>
          <div className="divide-y divide-gray-50">
            {regRequests.filter((r) => r.status === "Pending").map((req) => (
              <div key={req.id} className="px-6 py-5 flex flex-col md:flex-row md:items-start gap-4">
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="w-8 h-8 rounded-full bg-[#EDE9FF] text-[#4F3CC9] flex items-center justify-center text-xs font-bold shrink-0">
                      {(req.empName ?? "?").split(" ").map((n) => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-900">{req.empName}</p>
                      <p className="text-xs text-gray-400">{req.empId}</p>
                    </div>
                    <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">{req.date} · {req.day}</span>
                    <span className="text-xs bg-blue-50 text-blue-700 px-2 py-0.5 rounded-full font-medium">
                      Actual Arrival: {req.actualArrival}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 bg-gray-50 rounded-xl px-4 py-3 leading-relaxed">
                    &ldquo;{req.reason}&rdquo;
                  </p>
                  <input
                    placeholder="Add a comment (optional)..."
                    value={hrComment[req.id] ?? ""}
                    onChange={(e) => setHrComment({ ...hrComment, [req.id]: e.target.value })}
                    className="w-full text-sm px-3 py-2 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]"
                  />
                </div>
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => actionRequest(req.id, "Approved")}
                    className="px-5 py-2 rounded-xl bg-green-500 text-white text-sm font-semibold hover:bg-green-600 transition-colors"
                  >
                    ✓ Approve
                  </button>
                  <button
                    onClick={() => actionRequest(req.id, "Rejected")}
                    className="px-5 py-2 rounded-xl bg-red-100 text-red-600 text-sm font-semibold hover:bg-red-200 transition-colors"
                  >
                    ✗ Reject
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {regRequests.filter((r) => r.status !== "Pending").length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
          <div className="px-6 py-3 border-b">
            <h2 className="text-sm font-semibold text-gray-500">Reviewed Requests ({regRequests.filter((r) => r.status !== "Pending").length})</h2>
          </div>
          <div className="divide-y divide-gray-50">
            {regRequests.filter((r) => r.status !== "Pending").map((req) => (
              <div key={req.id} className="px-6 py-4 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-7 h-7 rounded-full bg-[#EDE9FF] text-[#4F3CC9] flex items-center justify-center text-xs font-bold shrink-0">
                    {(req.empName ?? "?").split(" ").map((n) => n[0]).join("")}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">{req.empName} <span className="text-gray-400 font-normal">· {req.date}</span></p>
                    {req.hrComment && <p className="text-xs text-gray-400">Comment: {req.hrComment}</p>}
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${req.status === "Approved" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"}`}>
                  {req.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

          </div>
        )}

        {/* ── Daily Attendance ── */}
        {activeTab === "Daily Attendance" && (
          <div className="p-6">
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100">
        <div className="px-6 py-4 border-b flex items-center justify-between">
          <h2 className="text-base font-semibold text-gray-900">Daily Attendance Log</h2>
          <span className="text-xs text-gray-400">{filtered.length} records</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Employee</th>
                <th className="px-4 py-3 text-left">Dept</th>
                <th className="px-4 py-3 text-left">Location</th>
                <th className="px-4 py-3 text-left">Clock In</th>
                <th className="px-4 py-3 text-left">Clock Out</th>
                <th className="px-4 py-3 text-left">Hours</th>
                <th className="px-4 py-3 text-left">Overtime</th>
                <th className="px-4 py-3 text-left">Status</th>
                <th className="px-4 py-3 text-left">Late</th>
                <th className="px-4 py-3 text-left">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((r) => (
                <tr key={r.id} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-900">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.empId}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-600 text-xs">{r.dept}</td>
                  <td className="px-4 py-3">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${r.location === "Office" ? "bg-purple-100 text-purple-700" : r.location === "WFH" ? "bg-blue-100 text-blue-700" : "bg-teal-100 text-teal-700"}`}>{r.location}</span>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{r.clockIn || "—"}</td>
                  <td className="px-4 py-3 text-gray-600">
                    {r.clockOut === "Ongoing"
                      ? <span className="text-green-600 font-medium animate-pulse">● Ongoing</span>
                      : (r.clockOut || "—")}
                  </td>
                  <td className="px-4 py-3 text-gray-700 font-medium tabular-nums">
                    {r.clockOut === "Ongoing" ? fmtHours(liveSeconds) : r.workingHours}
                  </td>
                  <td className="px-4 py-3">
                    {r.overtimeHours !== "-"
                      ? <span className="text-xs text-purple-700 font-medium bg-purple-50 px-2 py-0.5 rounded-full">+{r.overtimeHours}</span>
                      : <span className="text-xs text-gray-300">—</span>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${statusColor[r.status]}`}>{r.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    {r.late
                      ? <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-600">Late</span>
                      : r.clockIn
                        ? <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-600">On Time</span>
                        : null}
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => openEdit(r)} className="p-1.5 rounded-lg hover:bg-yellow-50 text-yellow-500"><Pencil size={14} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

          </div>
        )}

        {/* ── Monthly Report ── */}
        {activeTab === "Monthly Report" && (
          <div className="p-6">
      <div className="bg-white rounded-2xl shadow-sm p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-gray-900">Monthly Attendance Report</h2>
          <div className="flex gap-3">
            <select value={month} onChange={(e) => setMonth(e.target.value)} className={inputCls}>
              {["May 2026","Apr 2026","Mar 2026"].map((m) => <option key={m}>{m}</option>)}
            </select>
            <button className="flex items-center gap-1 text-sm text-[#4F3CC9] hover:underline font-medium">
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#F5F3FF] text-gray-500 text-xs uppercase tracking-wide">
                <th className="px-4 py-3 text-left">Employee</th>
                <th className="px-4 py-3 text-left">Dept</th>
                <th className="px-4 py-3 text-center">Present</th>
                <th className="px-4 py-3 text-center">Absent</th>
                <th className="px-4 py-3 text-center">Half Days</th>
                <th className="px-4 py-3 text-center">Late</th>
                <th className="px-4 py-3 text-center">Overtime</th>
                <th className="px-4 py-3 text-center">Avg Hours</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {monthlyReport.map((r) => (
                <tr key={r.empId} className="hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="font-medium text-gray-800">{r.name}</p>
                    <p className="text-xs text-gray-400">{r.empId}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-500 text-xs">{r.dept}</td>
                  <td className="px-4 py-3 text-center text-green-600 font-medium">{r.present}</td>
                  <td className="px-4 py-3 text-center text-red-500">{r.absent}</td>
                  <td className="px-4 py-3 text-center text-yellow-600">{r.halfDays}</td>
                  <td className="px-4 py-3 text-center text-orange-500">{r.late}</td>
                  <td className="px-4 py-3 text-center text-purple-600 font-medium">{r.overtime}</td>
                  <td className="px-4 py-3 text-center text-gray-600">{r.avgHours}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      </div>
        )}

      </div>

      {/* Toast */}
      {regToast && (
        <div className="fixed top-5 right-5 z-50 bg-gray-900 text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium">
          {regToast}
        </div>
      )}

      {/* Manual Correction Modal */}
      {editRecord && (
        <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-md shadow-xl">
            <div className="flex items-center justify-between p-6 border-b">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Manual Correction</h2>
                <p className="text-xs text-gray-400 mt-0.5">{editRecord.name} · {editRecord.date}</p>
              </div>
              <button onClick={() => setEditRecord(null)} className="text-gray-400 hover:text-gray-600"><X size={20} /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Clock In</label>
                  <input type="time" value={correction.clockIn} onChange={(e) => setCorrection({ ...correction, clockIn: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]" />
                </div>
                <div>
                  <label className="text-xs font-medium text-gray-600 block mb-1">Clock Out</label>
                  <input type="time" value={correction.clockOut} onChange={(e) => setCorrection({ ...correction, clockOut: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]" />
                </div>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Status</label>
                <select value={correction.status} onChange={(e) => setCorrection({ ...correction, status: e.target.value as AttendanceStatus })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none">
                  {["Present","Absent","Half Day","Leave","Week Off"].map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-gray-600 block mb-1">Reason for Correction</label>
                <textarea value={correction.reason} onChange={(e) => setCorrection({ ...correction, reason: e.target.value })} className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] h-20 resize-none" placeholder="Briefly describe the reason..." />
              </div>
              <div className="flex gap-3">
                <button onClick={() => setEditRecord(null)} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50">Cancel</button>
                <button onClick={saveCorrection} className="flex-1 bg-[#4F3CC9] text-white rounded-xl py-2.5 font-semibold hover:bg-[#3d2fa8]">Save Changes</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

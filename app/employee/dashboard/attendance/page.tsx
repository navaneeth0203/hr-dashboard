"use client";
import { useState, useEffect, useMemo } from "react";
import { Clock, CheckCircle, XCircle, AlertCircle, ChevronDown } from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from "recharts";

type AttStatus = "Present" | "Absent" | "Half Day" | "Leave" | "Week Off";

interface AttEntry {
  date: string;
  day: string;
  clockIn: string;
  clockOut: string;
  hours: string;
  hoursVal: number;
  status: AttStatus;
  late: boolean;
  isWeekend: boolean;
}

interface RegRequest {
  id: string;
  date: string;
  day: string;
  reason: string;
  actualArrival: string;
  status: "Pending" | "Approved" | "Rejected";
  hrComment?: string;
  empId?: string;
  empName?: string;
}

// All past days May 1–28, 2026 (every calendar day)
const PAST_LOG: AttEntry[] = [
  { date: "May 01, 2026", day: "Thu", clockIn: "09:30 AM", clockOut: "06:15 PM", hours: "8h 45m", hoursVal: 8.75,  status: "Present",  late: false, isWeekend: false },
  { date: "May 02, 2026", day: "Fri", clockIn: "09:45 AM", clockOut: "06:30 PM", hours: "8h 45m", hoursVal: 8.75,  status: "Present",  late: false, isWeekend: false },
  { date: "May 03, 2026", day: "Sat", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 04, 2026", day: "Sun", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 05, 2026", day: "Mon", clockIn: "10:15 AM", clockOut: "06:00 PM", hours: "7h 45m",  hoursVal: 7.75,  status: "Present",  late: true,  isWeekend: false },
  { date: "May 06, 2026", day: "Tue", clockIn: "09:41 AM", clockOut: "01:30 PM", hours: "3h 49m",  hoursVal: 3.82,  status: "Half Day", late: false, isWeekend: false },
  { date: "May 07, 2026", day: "Wed", clockIn: "09:20 AM", clockOut: "06:10 PM", hours: "8h 50m",  hoursVal: 8.83,  status: "Present",  late: false, isWeekend: false },
  { date: "May 08, 2026", day: "Thu", clockIn: "—",        clockOut: "—",        hours: "0h",      hoursVal: 0,     status: "Absent",   late: false, isWeekend: false },
  { date: "May 09, 2026", day: "Fri", clockIn: "09:55 AM", clockOut: "06:00 PM", hours: "8h 5m",   hoursVal: 8.08,  status: "Present",  late: false, isWeekend: false },
  { date: "May 10, 2026", day: "Sat", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 11, 2026", day: "Sun", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 12, 2026", day: "Mon", clockIn: "09:30 AM", clockOut: "06:20 PM", hours: "8h 50m",  hoursVal: 8.83,  status: "Present",  late: false, isWeekend: false },
  { date: "May 13, 2026", day: "Tue", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Leave",    late: false, isWeekend: false },
  { date: "May 14, 2026", day: "Wed", clockIn: "09:40 AM", clockOut: "06:05 PM", hours: "8h 25m",  hoursVal: 8.42,  status: "Present",  late: false, isWeekend: false },
  { date: "May 15, 2026", day: "Thu", clockIn: "10:05 AM", clockOut: "06:30 PM", hours: "8h 25m",  hoursVal: 8.42,  status: "Present",  late: true,  isWeekend: false },
  { date: "May 16, 2026", day: "Fri", clockIn: "09:25 AM", clockOut: "06:10 PM", hours: "8h 45m",  hoursVal: 8.75,  status: "Present",  late: false, isWeekend: false },
  { date: "May 17, 2026", day: "Sat", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 18, 2026", day: "Sun", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 19, 2026", day: "Mon", clockIn: "09:35 AM", clockOut: "06:00 PM", hours: "8h 25m",  hoursVal: 8.42,  status: "Present",  late: false, isWeekend: false },
  { date: "May 20, 2026", day: "Tue", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Leave",    late: false, isWeekend: false },
  { date: "May 21, 2026", day: "Wed", clockIn: "09:50 AM", clockOut: "06:15 PM", hours: "8h 25m",  hoursVal: 8.42,  status: "Present",  late: false, isWeekend: false },
  { date: "May 22, 2026", day: "Thu", clockIn: "09:15 AM", clockOut: "06:00 PM", hours: "8h 45m",  hoursVal: 8.75,  status: "Present",  late: false, isWeekend: false },
  { date: "May 23, 2026", day: "Fri", clockIn: "09:30 AM", clockOut: "06:10 PM", hours: "8h 40m",  hoursVal: 8.67,  status: "Present",  late: false, isWeekend: false },
  { date: "May 24, 2026", day: "Sat", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 25, 2026", day: "Sun", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "May 26, 2026", day: "Mon", clockIn: "09:20 AM", clockOut: "06:05 PM", hours: "8h 45m",  hoursVal: 8.75,  status: "Present",  late: false, isWeekend: false },
  { date: "May 27, 2026", day: "Tue", clockIn: "09:40 AM", clockOut: "06:20 PM", hours: "8h 40m",  hoursVal: 8.67,  status: "Present",  late: false, isWeekend: false },
  { date: "May 28, 2026", day: "Wed", clockIn: "09:10 AM", clockOut: "06:00 PM", hours: "8h 50m",  hoursVal: 8.83,  status: "Present",  late: false, isWeekend: false },
  { date: "May 29, 2026", day: "Thu", clockIn: "09:20 AM", clockOut: "06:15 PM", hours: "8h 55m",  hoursVal: 8.92,  status: "Present",  late: false, isWeekend: false },
  { date: "May 30, 2026", day: "Fri", clockIn: "09:35 AM", clockOut: "06:10 PM", hours: "8h 35m",  hoursVal: 8.58,  status: "Present",  late: false, isWeekend: false },
  { date: "May 31, 2026", day: "Sat", clockIn: "—",        clockOut: "—",        hours: "—",       hoursVal: 0,     status: "Week Off", late: false, isWeekend: true  },
  { date: "Jun 01, 2026", day: "Mon", clockIn: "09:00 AM", clockOut: "06:10 PM", hours: "9h 10m",  hoursVal: 9.17,  status: "Present",  late: false, isWeekend: false },
  { date: "Jun 02, 2026", day: "Tue", clockIn: "09:15 AM", clockOut: "06:05 PM", hours: "8h 50m",  hoursVal: 8.83,  status: "Present",  late: false, isWeekend: false },
  { date: "Jun 03, 2026", day: "Wed", clockIn: "09:05 AM", clockOut: "06:15 PM", hours: "9h 10m",  hoursVal: 9.17,  status: "Present",  late: false, isWeekend: false },
  { date: "Jun 04, 2026", day: "Thu", clockIn: "09:30 AM", clockOut: "06:00 PM", hours: "8h 30m",  hoursVal: 8.50,  status: "Present",  late: false, isWeekend: false },
];

const MAY_BAR_BASE = [
  { day: "1",  hours: 8.75 }, { day: "2",  hours: 8.75 },
  { day: "5",  hours: 7.75 }, { day: "6",  hours: 3.82 }, { day: "7",  hours: 8.83 },
  { day: "8",  hours: 0    }, { day: "9",  hours: 8.08 },
  { day: "12", hours: 8.83 }, { day: "13", hours: 0    }, { day: "14", hours: 8.42 },
  { day: "15", hours: 8.42 }, { day: "16", hours: 8.75 },
  { day: "19", hours: 8.42 }, { day: "20", hours: 0    }, { day: "21", hours: 8.42 },
  { day: "22", hours: 8.75 }, { day: "23", hours: 8.67 },
  { day: "26", hours: 8.75 }, { day: "27", hours: 8.67 }, { day: "28", hours: 8.83 },
];

const OTHER_BAR: Record<string, { day: string; hours: number }[]> = {
  "April 2026": [
    { day: "1", hours: 8.5 }, { day: "2", hours: 8.3 }, { day: "3", hours: 8.8 }, { day: "4", hours: 0 },
    { day: "7", hours: 8.6 }, { day: "8", hours: 8.9 }, { day: "9", hours: 8.2 }, { day: "10", hours: 8.7 }, { day: "11", hours: 8.4 },
    { day: "14", hours: 8.1 }, { day: "15", hours: 8.5 }, { day: "16", hours: 0 }, { day: "17", hours: 8.3 }, { day: "18", hours: 8.6 },
    { day: "21", hours: 8.8 }, { day: "22", hours: 8.4 }, { day: "23", hours: 8.7 }, { day: "24", hours: 8.2 }, { day: "25", hours: 8.5 },
    { day: "28", hours: 8.3 }, { day: "29", hours: 8.6 }, { day: "30", hours: 8.4 },
  ],
  "March 2026": [
    { day: "2", hours: 8.6 }, { day: "3", hours: 8.4 }, { day: "4", hours: 8.7 }, { day: "5", hours: 8.3 }, { day: "6", hours: 8.5 },
    { day: "9", hours: 8.8 }, { day: "10", hours: 8.2 }, { day: "11", hours: 0 }, { day: "12", hours: 8.4 }, { day: "13", hours: 8.6 },
    { day: "16", hours: 8.5 }, { day: "17", hours: 8.7 }, { day: "18", hours: 8.3 }, { day: "19", hours: 8.6 }, { day: "20", hours: 8.4 },
    { day: "23", hours: 8.8 }, { day: "24", hours: 8.5 }, { day: "25", hours: 8.3 }, { day: "26", hours: 8.7 }, { day: "27", hours: 8.6 },
    { day: "30", hours: 8.4 }, { day: "31", hours: 8.5 },
  ],
  "February 2026": [
    { day: "2", hours: 8.3 }, { day: "3", hours: 8.5 }, { day: "4", hours: 8.7 }, { day: "5", hours: 8.2 }, { day: "6", hours: 8.4 },
    { day: "9", hours: 8.6 }, { day: "10", hours: 0 }, { day: "11", hours: 8.5 }, { day: "12", hours: 8.3 }, { day: "13", hours: 0 },
    { day: "16", hours: 8.4 }, { day: "17", hours: 8.6 }, { day: "18", hours: 8.2 }, { day: "19", hours: 8.7 }, { day: "20", hours: 8.5 },
    { day: "23", hours: 8.3 }, { day: "24", hours: 8.6 }, { day: "25", hours: 8.4 }, { day: "26", hours: 8.5 }, { day: "27", hours: 8.7 },
  ],
  "January 2026": [
    { day: "1", hours: 0 },
    { day: "5", hours: 8.5 }, { day: "6", hours: 8.7 }, { day: "7", hours: 8.3 }, { day: "8", hours: 8.6 }, { day: "9", hours: 8.4 },
    { day: "12", hours: 8.8 }, { day: "13", hours: 8.5 }, { day: "14", hours: 8.3 }, { day: "15", hours: 8.7 }, { day: "16", hours: 8.6 },
    { day: "19", hours: 8.4 }, { day: "20", hours: 8.5 }, { day: "21", hours: 8.7 }, { day: "22", hours: 8.3 }, { day: "23", hours: 8.6 },
    { day: "26", hours: 8.5 }, { day: "27", hours: 8.4 }, { day: "28", hours: 8.7 }, { day: "29", hours: 8.6 }, { day: "30", hours: 8.5 },
  ],
};

const JUNE_BAR_BASE = [
  { day: "1", hours: 9.17 }, { day: "2", hours: 8.83 },
  { day: "3", hours: 9.17 }, { day: "4", hours: 8.50 },
];

const monthSummary: Record<string, { present: number; absent: number; halfDay: number; avgHours: string }> = {
  "June 2026":     { present: 4,  absent: 0, halfDay: 0, avgHours: "8.9h" },
  "May 2026":      { present: 21, absent: 1, halfDay: 1, avgHours: "8.4h" },
  "April 2026":    { present: 20, absent: 0, halfDay: 2, avgHours: "8.3h" },
  "March 2026":    { present: 21, absent: 1, halfDay: 0, avgHours: "8.5h" },
  "February 2026": { present: 18, absent: 2, halfDay: 1, avgHours: "8.1h" },
  "January 2026":  { present: 22, absent: 0, halfDay: 0, avgHours: "8.6h" },
};

const SHORT_MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const DAY_ABBR    = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];

function getTodayDateStr(): string {
  const d = new Date();
  return `${SHORT_MONTHS[d.getMonth()]} ${String(d.getDate()).padStart(2,"0")}, ${d.getFullYear()}`;
}
function getTodayDayStr(): string { return DAY_ABBR[new Date().getDay()]; }
function isTodayWeekend(): boolean { const day = new Date().getDay(); return day === 0 || day === 6; }
function getTodayMonthLabel(): string {
  const d = new Date();
  return `${d.toLocaleString("en-US", { month: "long" })} ${d.getFullYear()}`;
}

function fmt(secs: number, showSeconds = false) {
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  return showSeconds ? `${h}h ${m}m ${s}s` : `${h}h ${m}m`;
}

function StatusBadge({ status }: { status: AttStatus }) {
  const map: Record<AttStatus, { cls: string; icon: React.ReactNode; label: string }> = {
    Present:   { cls: "bg-green-100 text-green-700",   icon: <CheckCircle size={11} />,  label: "Present"  },
    Absent:    { cls: "bg-red-100 text-red-700",       icon: <XCircle size={11} />,      label: "Absent"   },
    "Half Day":{ cls: "bg-yellow-100 text-yellow-700", icon: <AlertCircle size={11} />,  label: "Half Day" },
    Leave:     { cls: "bg-blue-100 text-blue-700",     icon: <Clock size={11} />,        label: "Leave"    },
    "Week Off":{ cls: "bg-gray-100 text-gray-500",     icon: null,                       label: "Week Off" },
  };
  const { cls, icon, label } = map[status];
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium ${cls}`}>
      {icon}{label}
    </span>
  );
}

const HR_API    = "/api/regularization";
const CLOCK_API = "/api/clock";
const EMP_ID    = "EMP001";
const EMP_NAME  = "Arjun Sharma";
const EMP_DEPT  = "Engineering";

function todayISO() { return new Date().toISOString().slice(0, 10); }
function fmtTime(ts: number) {
  return new Date(ts).toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });
}

export default function AttendancePage() {
  const [requests, setRequests] = useState<RegRequest[]>([]);
  const [showReqModal, setShowReqModal] = useState(false);
  const [reqTarget, setReqTarget] = useState<AttEntry | null>(null);
  const [reqForm, setReqForm] = useState({ actualArrival: "", reason: "", selectedDate: "" });
  const [reqToast, setReqToast] = useState<string | null>(null);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [clockInTime, setClockInTime] = useState<string | null>(null);
  const [clockOutTime, setClockOutTime] = useState<string | null>(null);
  const [clockInTimestamp, setClockInTimestamp] = useState<number | null>(null);
  const [workingSeconds, setWorkingSeconds] = useState(0);
  const [finalSeconds, setFinalSeconds] = useState<number | null>(null);
  const [currentTime, setCurrentTime] = useState("");
  const [currentDate, setCurrentDate] = useState("");
  const [isLate, setIsLate] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(getTodayMonthLabel);

  // Restore today's clock state from API on mount (survives page navigation)
  useEffect(() => {
    fetch(`${CLOCK_API}/${EMP_ID}`)
      .then((r) => r.json())
      .then((rec) => {
        if (!rec || rec.date !== todayISO()) return;
        setClockInTime(rec.clockInStr);
        setClockInTimestamp(rec.clockInTs);
        setIsLate(rec.isLate ?? false);
        if (rec.status === "clocked-in") {
          setIsClockedIn(true);
        } else if (rec.status === "clocked-out") {
          setClockOutTime(rec.clockOutStr ?? null);
          setFinalSeconds(rec.totalSeconds ?? null);
          setIsClockedIn(false);
        }
      })
      .catch(() => {});
  }, []);

  // Load this employee's requests from the shared API and poll every 10s for HR updates
  function loadRequests() {
    fetch(HR_API)
      .then((r) => r.json())
      .then((all: RegRequest[]) => {
        const mine = all.filter((r) => r.empId === EMP_ID);
        setRequests(mine);
      })
      .catch(() => {});
  }

  useEffect(() => {
    loadRequests();
    const interval = setInterval(loadRequests, 10000); // poll every 10s for HR decisions
    return () => clearInterval(interval);
  }, []);

  function getRequestForDate(date: string) {
    return requests.find((r) => r.date === date);
  }

  async function submitRequest() {
    if (!reqTarget || !reqForm.actualArrival || !reqForm.reason.trim()) return;
    const newReq: RegRequest = {
      id: Date.now().toString(),
      date: reqTarget.date,
      day: reqTarget.day,
      reason: reqForm.reason.trim(),
      actualArrival: reqForm.actualArrival,
      status: "Pending",
      empId: EMP_ID,
      empName: EMP_NAME,
    };
    // Optimistic update
    setRequests((prev) => [...prev.filter((r) => r.date !== reqTarget.date), newReq]);
    // POST to shared API
    try {
      await fetch(HR_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(newReq),
      });
    } catch {
      // API unreachable — fall back to localStorage so at least local state persists
      localStorage.setItem("hrpulse_reg_requests", JSON.stringify([...requests, newReq]));
    }
    setShowReqModal(false);
    setReqForm({ actualArrival: "", reason: "", selectedDate: "" });
    setReqTarget(null);
    setReqToast("Regularization request submitted to HR!");
    setTimeout(() => setReqToast(null), 4000);
  }

  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true }));
      setCurrentDate(now.toLocaleDateString("en-IN", { weekday: "long", year: "numeric", month: "long", day: "numeric" }));
      if (clockInTimestamp && isClockedIn) {
        setWorkingSeconds(Math.floor((Date.now() - clockInTimestamp) / 1000));
      }
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [clockInTimestamp, isClockedIn]);

  async function handleClockToggle() {
    const now = new Date();
    const ts = now.getTime();
    const timeStr = fmtTime(ts);
    const date = todayISO();

    if (!isClockedIn) {
      const late = now.getHours() >= 10;
      setClockInTime(timeStr);
      setClockInTimestamp(ts);
      setClockOutTime(null);
      setFinalSeconds(null);
      setWorkingSeconds(0);
      setIsLate(late);
      setIsClockedIn(true);
      // Persist to shared API so HR + main dashboard can read it
      fetch(CLOCK_API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          empId: EMP_ID, empName: EMP_NAME, department: EMP_DEPT,
          date, clockInTs: ts, clockInStr: timeStr, isLate: late, status: "clocked-in",
        }),
      }).catch(() => {});
    } else {
      const total = workingSeconds;
      setClockOutTime(timeStr);
      setFinalSeconds(total);
      setClockInTimestamp(null);
      setIsClockedIn(false);
      // Persist clock-out to shared API
      fetch(`${CLOCK_API}/${EMP_ID}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ date, clockOutTs: ts, clockOutStr: timeStr, totalSeconds: total }),
      }).catch(() => {});
    }
  }

  const displayedSecs = finalSeconds ?? (isClockedIn ? workingSeconds : 0);

  // Today's entry — fully dynamic: uses real current date, day, and clock state
  const todayEntry = useMemo<AttEntry>(() => {
    const weekend = isTodayWeekend();
    return {
      date:     getTodayDateStr(),
      day:      getTodayDayStr(),
      clockIn:  clockInTime  ?? "—",
      clockOut: clockOutTime ?? (isClockedIn ? "Ongoing" : "—"),
      hours:    clockInTime  ? fmt(displayedSecs, isClockedIn) : "—",
      hoursVal: displayedSecs / 3600,
      status:   weekend ? "Week Off" : clockInTime ? "Present" : "Absent",
      late:     isLate && !!clockInTime && !weekend,
      isWeekend: weekend,
    };
  }, [clockInTime, clockOutTime, isClockedIn, displayedSecs, isLate]);

  const fullLog = useMemo<AttEntry[]>(() => [...PAST_LOG, todayEntry], [todayEntry]);

  // Stats from today's-month entries only
  const currentMonthLabel = getTodayMonthLabel();
  const currentMonthEntries = fullLog.filter(e => {
    // Match entries belonging to the current month/year
    const d = new Date();
    const mStr = SHORT_MONTHS[d.getMonth()];
    return e.date.startsWith(mStr) && e.date.endsWith(String(d.getFullYear()));
  });
  const workingEntries = currentMonthEntries.filter(e => !e.isWeekend);
  const presentCount  = workingEntries.filter(e => e.status === "Present").length;
  const absentCount   = workingEntries.filter(e => e.status === "Absent").length;
  const halfDayCount  = workingEntries.filter(e => e.status === "Half Day").length;
  const lateCount     = workingEntries.filter(e => e.late).length;
  const totalWorkDays = 22; // June 2026 has 22 working days

  // Bar chart — today's hours added dynamically for current month
  const todayDayNum = String(new Date().getDate());
  const barData = (() => {
    if (selectedMonth === currentMonthLabel) {
      const base = selectedMonth === "June 2026" ? JUNE_BAR_BASE
                 : selectedMonth === "May 2026"  ? MAY_BAR_BASE
                 : OTHER_BAR[selectedMonth] ?? [];
      const withoutToday = base.filter(b => b.day !== todayDayNum);
      return [...withoutToday, { day: todayDayNum, hours: parseFloat(todayEntry.hoursVal.toFixed(2)) }];
    }
    return selectedMonth === "May 2026" ? MAY_BAR_BASE
         : OTHER_BAR[selectedMonth] ?? [];
  })();

  const summary = monthSummary[selectedMonth] ?? monthSummary["June 2026"];

  return (
    <>
    {reqToast && (
      <div className="fixed top-5 right-5 z-50 bg-[#4F3CC9] text-white px-5 py-3 rounded-2xl shadow-xl text-sm font-medium flex items-center gap-2">
        <CheckCircle size={16} /> {reqToast}
      </div>
    )}

    {showReqModal && (
      <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center p-4" onClick={() => setShowReqModal(false)}>
        <div className="bg-white rounded-2xl w-full max-w-md shadow-xl" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
            <div>
              <h3 className="font-bold text-gray-900">Request Attendance Correction</h3>
              <p className="text-xs text-gray-400 mt-0.5">Submit to HR for review</p>
            </div>
            <button onClick={() => setShowReqModal(false)}><XCircle size={20} className="text-gray-400" /></button>
          </div>
          <div className="p-6 space-y-4">
            <div className="bg-orange-50 rounded-xl px-4 py-3 text-sm text-orange-700 flex items-start gap-2">
              <AlertCircle size={15} className="mt-0.5 shrink-0" />
              <span>Were you present but marked <strong>Absent</strong>? Select the date, enter your actual arrival time, and describe the reason.</span>
            </div>

            {/* Date selector — shows all absent working days */}
            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Select Date</label>
              <select
                value={reqForm.selectedDate}
                onChange={(e) => {
                  const selected = fullLog.find((d) => d.date === e.target.value) ?? null;
                  setReqTarget(selected);
                  setReqForm({ ...reqForm, selectedDate: e.target.value });
                }}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]"
              >
                <option value="">— Select an absent date —</option>
                {fullLog
                  .filter((e) => e.status === "Absent" && !e.isWeekend && !getRequestForDate(e.date))
                  .map((e) => (
                    <option key={e.date} value={e.date}>{e.date} ({e.day})</option>
                  ))}
              </select>
            </div>

            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Actual Arrival Time</label>
              <input
                type="time"
                value={reqForm.actualArrival}
                onChange={(e) => setReqForm({ ...reqForm, actualArrival: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9]"
              />
            </div>

            <div>
              <label className="text-xs font-medium text-gray-600 block mb-1">Reason</label>
              <textarea
                rows={3}
                placeholder="e.g. Heavy traffic on outer ring road, metro suspended, medical emergency..."
                value={reqForm.reason}
                onChange={(e) => setReqForm({ ...reqForm, reason: e.target.value })}
                className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F3CC9] resize-none"
              />
            </div>

            <div className="flex gap-3 pt-1">
              <button onClick={() => setShowReqModal(false)} className="flex-1 border border-gray-200 text-gray-600 rounded-xl py-2.5 text-sm font-medium hover:bg-gray-50">Cancel</button>
              <button
                onClick={submitRequest}
                disabled={!reqForm.selectedDate || !reqForm.actualArrival || !reqForm.reason.trim()}
                className="flex-1 bg-[#4F3CC9] text-white rounded-xl py-2.5 text-sm font-semibold disabled:opacity-50 hover:bg-[#3d2fa3]"
              >
                Submit to HR
              </button>
            </div>
          </div>
        </div>
      </div>
    )}

    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Attendance</h1>
        <p className="text-gray-500 text-sm mt-1">Track your daily attendance and working hours.</p>
      </div>

      {/* Clock In/Out */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex flex-col items-center gap-3">
            <button
              onClick={handleClockToggle}
              className={`w-36 h-36 rounded-full text-white text-lg font-bold shadow-lg transition-all duration-300 ${
                isClockedIn ? "bg-red-500 hover:bg-red-600" : "bg-[#4F3CC9] hover:bg-[#3d2fa3]"
              }`}
            >
              {isClockedIn ? "Clock Out" : "Clock In"}
            </button>
            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
              isClockedIn ? "bg-green-100 text-green-700" : clockOutTime ? "bg-gray-200 text-gray-600" : "bg-gray-100 text-gray-600"
            }`}>
              <CheckCircle size={12} />
              {isClockedIn ? "Present" : clockOutTime ? "Clocked Out" : "Not Started"}
            </span>
          </div>

          <div className="flex-1 space-y-4 w-full">
            <div>
              <p className="text-xs text-gray-400 mb-1">Current Date & Time</p>
              <p className="text-base font-semibold text-gray-900">{currentDate}</p>
              <p className="text-3xl font-bold text-[#4F3CC9] tabular-nums mt-1">{currentTime}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#F5F3FF] rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Clock In Time</p>
                <p className="text-lg font-bold text-gray-900">{clockInTime ?? "—"}</p>
              </div>
              <div className="bg-[#F5F3FF] rounded-xl p-4">
                <p className="text-xs text-gray-500 mb-1">Working Hours</p>
                <p className="text-lg font-bold text-gray-900 tabular-nums">
                  {isClockedIn ? fmt(workingSeconds, true) : finalSeconds != null ? fmt(finalSeconds) : "—"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        {[
          { label: "Present Days",   val: presentCount,  sub: `Out of ${totalWorkDays} working days`, icon: <CheckCircle size={18} className="text-green-600" />,  bg: "bg-green-50"  },
          { label: "Absent Days",    val: absentCount,   sub: "Unmarked absences",                     icon: <XCircle size={18} className="text-red-500" />,        bg: "bg-red-50"    },
          { label: "Half Days",      val: halfDayCount,  sub: "Partial attendance",                    icon: <AlertCircle size={18} className="text-yellow-500" />, bg: "bg-yellow-50" },
          { label: "Late Logins",    val: lateCount,     sub: "After 10:00 AM",                        icon: <Clock size={18} className="text-[#4F3CC9]" />,        bg: "bg-purple-50" },
        ].map(({ label, val, sub, icon, bg }) => (
          <div key={label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-gray-500">{label}</span>
              <div className={`w-9 h-9 rounded-xl ${bg} flex items-center justify-center`}>{icon}</div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{val}</p>
            <p className="text-xs text-gray-400 mt-1">{sub}</p>
          </div>
        ))}
      </div>

      {/* Request Attendance Correction */}
      <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border border-orange-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center shrink-0">
            <AlertCircle size={20} className="text-orange-600" />
          </div>
          <div>
            <p className="font-semibold text-gray-900 text-sm">Attendance marked incorrectly?</p>
            <p className="text-xs text-gray-500 mt-0.5">If you were present but marked Absent, raise a correction request and HR will review it.</p>
          </div>
        </div>
        <button
          onClick={() => {
            const absentDays = fullLog.filter((e) => e.status === "Absent" && !e.isWeekend && e.date !== getTodayDateStr());
            if (absentDays.length > 0) {
              setReqTarget(absentDays[0]);
              setReqForm({ actualArrival: "", reason: "", selectedDate: absentDays[0].date });
              setShowReqModal(true);
            }
          }}
          className="shrink-0 bg-orange-500 hover:bg-orange-600 text-white rounded-xl px-5 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap"
        >
          + Request Attendance
        </button>
      </div>

      {/* My Requests */}
      {requests.length > 0 && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h2 className="font-semibold text-gray-900">My Attendance Requests</h2>
            <span className="text-xs bg-[#EDE9FF] text-[#4F3CC9] px-2 py-0.5 rounded-full font-semibold">{requests.length} submitted</span>
          </div>
          <div className="divide-y divide-gray-50">
            {requests.map((req) => (
              <div key={req.id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`w-2 h-2 rounded-full mt-2 shrink-0 ${req.status === "Pending" ? "bg-yellow-400" : req.status === "Approved" ? "bg-green-500" : "bg-red-400"}`} />
                  <div>
                    <p className="text-sm font-medium text-gray-900">{req.date} <span className="text-gray-400 font-normal">· {req.day}</span></p>
                    <p className="text-xs text-gray-500 mt-0.5">Actual arrival: <span className="font-medium text-gray-700">{req.actualArrival}</span></p>
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-1">{req.reason}</p>
                    {req.hrComment && <p className="text-xs text-[#4F3CC9] mt-1">HR: {req.hrComment}</p>}
                  </div>
                </div>
                <span className={`shrink-0 px-3 py-1 rounded-full text-xs font-semibold ${
                  req.status === "Pending"  ? "bg-yellow-100 text-yellow-700" :
                  req.status === "Approved" ? "bg-green-100 text-green-700" :
                  "bg-red-100 text-red-600"
                }`}>
                  {req.status === "Pending" ? "⏳ Pending" : req.status === "Approved" ? "✓ Approved" : "✗ Rejected"}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Attendance History */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Attendance History</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#F5F3FF]">
                {["Date", "Clock In", "Clock Out", "Working Hours", "Status", "Late"].map((h) => (
                  <th key={h} className="text-left text-xs font-semibold text-gray-500 px-6 py-3 uppercase tracking-wide">{h}</th>
                ))}
                <th className="text-left text-xs font-semibold text-gray-500 px-6 py-3 uppercase tracking-wide">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {fullLog.map((row, i) => (
                <tr key={i} className={`transition-colors ${row.isWeekend ? "bg-gray-50/60" : "hover:bg-[#F5F3FF]"} ${row.date === getTodayDateStr() ? "bg-[#EDE9FF]/30 font-medium" : ""}`}>
                  <td className="px-6 py-4">
                    <p className="text-sm font-medium text-gray-900">{row.date}</p>
                    <p className="text-xs text-gray-400">{row.day}</p>
                  </td>
                  <td className={`px-6 py-4 text-sm ${row.late ? "text-orange-600 font-medium" : "text-gray-700"}`}>{row.clockIn}</td>
                  <td className="px-6 py-4 text-sm text-gray-700">{row.clockOut}</td>
                  <td className="px-6 py-4 text-sm text-gray-700 tabular-nums">{row.hours}</td>
                  <td className="px-6 py-4"><StatusBadge status={row.status} /></td>
                  <td className="px-6 py-4">
                    {row.isWeekend ? (
                      <span className="text-xs text-gray-300">—</span>
                    ) : row.late ? (
                      <span className="inline-flex px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 text-xs font-medium">Yes</span>
                    ) : (
                      <span className="inline-flex px-2 py-0.5 rounded-full bg-gray-100 text-gray-500 text-xs font-medium">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    {row.status === "Absent" && !row.isWeekend && (() => {
                      const req = getRequestForDate(row.date);
                      if (!req) return (
                        <button
                          onClick={() => { setReqTarget(row); setReqForm({ actualArrival: "", reason: "", selectedDate: row.date }); setShowReqModal(true); }}
                          className="text-xs bg-orange-100 text-orange-700 hover:bg-orange-200 px-3 py-1.5 rounded-full font-medium transition-colors whitespace-nowrap"
                        >
                          Raise Request
                        </button>
                      );
                      if (req.status === "Pending") return (
                        <span className="text-xs bg-yellow-100 text-yellow-700 px-3 py-1.5 rounded-full font-medium">⏳ Pending</span>
                      );
                      if (req.status === "Approved") return (
                        <span className="text-xs bg-green-100 text-green-700 px-3 py-1.5 rounded-full font-medium">✓ Approved</span>
                      );
                      return (
                        <span className="text-xs bg-red-100 text-red-600 px-3 py-1.5 rounded-full font-medium">✗ Rejected</span>
                      );
                    })()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Monthly Report */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-semibold text-gray-900">Monthly Report</h2>
          <div className="relative">
            <select
              className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2 pr-10 text-sm font-medium text-gray-700 focus:outline-none focus:border-[#4F3CC9] cursor-pointer"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            >
              {Object.keys(monthSummary).map((m) => <option key={m}>{m}</option>)}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 mb-6">
          <div className="bg-green-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-green-700">{summary.present}</p>
            <p className="text-xs text-green-600 mt-1">Present</p>
          </div>
          <div className="bg-red-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-red-600">{summary.absent}</p>
            <p className="text-xs text-red-500 mt-1">Absent</p>
          </div>
          <div className="bg-yellow-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-yellow-600">{summary.halfDay}</p>
            <p className="text-xs text-yellow-500 mt-1">Half Days</p>
          </div>
          <div className="bg-purple-50 rounded-xl p-4 text-center">
            <p className="text-2xl font-bold text-[#4F3CC9]">{summary.avgHours}</p>
            <p className="text-xs text-purple-500 mt-1">Avg Hours</p>
          </div>
        </div>

        <p className="text-sm text-gray-500 mb-3">Hours Worked — {selectedMonth}</p>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={barData} barSize={20}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F3F4F6" />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
            <YAxis domain={[0, 10]} axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "#9CA3AF" }} />
            <Tooltip
              contentStyle={{ borderRadius: "12px", border: "none", boxShadow: "0 4px 20px rgba(0,0,0,0.1)" }}
              formatter={(value) => [`${value}h`, "Hours Worked"]}
            />
            <Bar dataKey="hours" fill="#4F3CC9" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
    </>
  );
}

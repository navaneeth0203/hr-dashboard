// Shared in-memory store — single source of truth for leave requests.
// Module-level variable persists across API calls within the same server process.

export type LeaveStatus = "Pending" | "Approved" | "Rejected";

export interface LeaveRequest {
  id: string;
  empId: string;
  empName: string;
  leaveType: string;
  startDate: string;  // ISO "YYYY-MM-DD"
  endDate: string;
  days: number;
  reason: string;
  status: LeaveStatus;
  appliedOn: string;  // ISO "YYYY-MM-DD"
  hrComment?: string;
}

// Seeded with realistic data matching both HR and employee dashboards
const seed: LeaveRequest[] = [
  { id: "LR001", empId: "EMP001", empName: "Arjun Sharma",   leaveType: "Casual",    startDate: "2026-05-26", endDate: "2026-05-27", days: 2, reason: "Personal work",       status: "Pending",  appliedOn: "2026-05-22" },
  { id: "LR002", empId: "EMP002", empName: "Priya Patel",    leaveType: "Sick",      startDate: "2026-05-20", endDate: "2026-05-22", days: 3, reason: "Fever and cold",       status: "Approved", appliedOn: "2026-05-19" },
  { id: "LR003", empId: "EMP005", empName: "Vikram Mehta",   leaveType: "Emergency", startDate: "2026-05-18", endDate: "2026-05-18", days: 1, reason: "Family emergency",     status: "Approved", appliedOn: "2026-05-17" },
  { id: "LR004", empId: "EMP006", empName: "Kavya Reddy",    leaveType: "Casual",    startDate: "2026-06-02", endDate: "2026-06-04", days: 3, reason: "Travel plans",         status: "Pending",  appliedOn: "2026-05-21" },
  { id: "LR005", empId: "EMP007", empName: "Suresh Nair",    leaveType: "Paid",      startDate: "2026-05-28", endDate: "2026-06-01", days: 5, reason: "Annual leave",         status: "Approved", appliedOn: "2026-05-15" },
  { id: "LR006", empId: "EMP008", empName: "Deepa Krishnan", leaveType: "Sick",      startDate: "2026-05-24", endDate: "2026-05-24", days: 1, reason: "Medical appointment",  status: "Pending",  appliedOn: "2026-05-23" },
  { id: "LR007", empId: "EMP009", empName: "Mohit Agarwal",  leaveType: "Emergency", startDate: "2026-05-10", endDate: "2026-05-11", days: 2, reason: "Hospital visit",       status: "Rejected", appliedOn: "2026-05-09", hrComment: "Prior notice required" },
  { id: "LR008", empId: "EMP004", empName: "Ananya Singh",   leaveType: "Casual",    startDate: "2026-06-10", endDate: "2026-06-12", days: 3, reason: "Holiday",              status: "Pending",  appliedOn: "2026-05-22" },
  { id: "LR009", empId: "EMP003", empName: "Ravi Kumar",     leaveType: "Paid",      startDate: "2026-05-05", endDate: "2026-05-08", days: 4, reason: "Vacation",             status: "Approved", appliedOn: "2026-04-28" },
  // Arjun's historical approved leaves (shown on employee side)
  { id: "LR011", empId: "EMP001", empName: "Arjun Sharma",   leaveType: "Annual Leave", startDate: "2026-05-20", endDate: "2026-05-25", days: 4, reason: "Family vacation", status: "Approved", appliedOn: "2026-05-12" },
  { id: "LR012", empId: "EMP001", empName: "Arjun Sharma",   leaveType: "Sick Leave",   startDate: "2026-04-15", endDate: "2026-04-16", days: 2, reason: "Fever and cold",  status: "Approved", appliedOn: "2026-04-15" },
  { id: "LR013", empId: "EMP001", empName: "Arjun Sharma",   leaveType: "Annual Leave", startDate: "2026-03-05", endDate: "2026-03-06", days: 2, reason: "Travel",           status: "Rejected", appliedOn: "2026-02-28", hrComment: "Overlaps with sprint deadline" },
];

// eslint-disable-next-line prefer-const
let store: LeaveRequest[] = [...seed];

export function getAll(): LeaveRequest[] {
  return store;
}

export function getByEmpId(empId: string): LeaveRequest[] {
  return store.filter((r) => r.empId === empId);
}

export function upsert(req: LeaveRequest): void {
  const idx = store.findIndex((r) => r.id === req.id);
  if (idx !== -1) store[idx] = req;
  else store.push(req);
}

export function patch(id: string, update: Partial<LeaveRequest>): boolean {
  const idx = store.findIndex((r) => r.id === id);
  if (idx === -1) return false;
  store[idx] = { ...store[idx], ...update };
  return true;
}

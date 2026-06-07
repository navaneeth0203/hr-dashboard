import {
  collection, doc, addDoc, updateDoc, deleteDoc,
  getDocs, getDoc, query, where, orderBy, onSnapshot,
  serverTimestamp, Timestamp
} from "firebase/firestore";
import { db } from "./firebase";
import { Employee, AttendanceRecord, LeaveRequest, Candidate, Goal, PayrollRecord, Notification } from "./types";

// ─── Employees ───────────────────────────────────────────────
export async function getEmployees(): Promise<Employee[]> {
  const snap = await getDocs(collection(db, "employees"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Employee));
}

export async function addEmployee(data: Omit<Employee, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "employees"), { ...data, createdAt: serverTimestamp() });
  return ref.id;
}

export async function updateEmployee(id: string, data: Partial<Employee>): Promise<void> {
  await updateDoc(doc(db, "employees", id), data);
}

export async function deleteEmployee(id: string): Promise<void> {
  await deleteDoc(doc(db, "employees", id));
}

// ─── Attendance ───────────────────────────────────────────────
export async function getAttendance(date?: string): Promise<AttendanceRecord[]> {
  const col = collection(db, "attendance");
  const q = date ? query(col, where("date", "==", date)) : col;
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as AttendanceRecord));
}

export async function addAttendance(data: Omit<AttendanceRecord, "id">): Promise<void> {
  await addDoc(collection(db, "attendance"), data);
}

export async function updateAttendance(id: string, data: Partial<AttendanceRecord>): Promise<void> {
  await updateDoc(doc(db, "attendance", id), data);
}

// ─── Leave Requests ────────────────────────────────────────────
export async function getLeaveRequests(): Promise<LeaveRequest[]> {
  const snap = await getDocs(collection(db, "leaveRequests"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as LeaveRequest));
}

export async function addLeaveRequest(data: Omit<LeaveRequest, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "leaveRequests"), data);
  return ref.id;
}

export async function updateLeaveStatus(id: string, status: "Approved" | "Rejected", approvedBy?: string): Promise<void> {
  await updateDoc(doc(db, "leaveRequests", id), { status, approvedBy: approvedBy || "" });
}

// ─── Candidates ────────────────────────────────────────────────
export async function getCandidates(): Promise<Candidate[]> {
  const snap = await getDocs(collection(db, "candidates"));
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Candidate));
}

export async function addCandidate(data: Omit<Candidate, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "candidates"), { ...data, createdAt: serverTimestamp() });
  return ref.id;
}

export async function updateCandidateStatus(id: string, status: string): Promise<void> {
  await updateDoc(doc(db, "candidates", id), { status });
}

// ─── Goals ─────────────────────────────────────────────────────
export async function getGoals(employeeId?: string): Promise<Goal[]> {
  const col = collection(db, "goals");
  const q = employeeId ? query(col, where("employeeId", "==", employeeId)) : col;
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Goal));
}

export async function addGoal(data: Omit<Goal, "id">): Promise<string> {
  const ref = await addDoc(collection(db, "goals"), data);
  return ref.id;
}

export async function updateGoal(id: string, data: Partial<Goal>): Promise<void> {
  await updateDoc(doc(db, "goals", id), data);
}

export async function deleteGoal(id: string): Promise<void> {
  await deleteDoc(doc(db, "goals", id));
}

// ─── Payroll ────────────────────────────────────────────────────
export async function getPayroll(month?: string): Promise<PayrollRecord[]> {
  const col = collection(db, "payroll");
  const q = month ? query(col, where("month", "==", month)) : col;
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as PayrollRecord));
}

export async function addPayrollRecord(data: Omit<PayrollRecord, "id">): Promise<void> {
  await addDoc(collection(db, "payroll"), data);
}

// ─── Notifications ──────────────────────────────────────────────
export async function getNotifications(targetRole?: string): Promise<Notification[]> {
  const col = collection(db, "notifications");
  const q = targetRole ? query(col, where("targetRole", "in", [targetRole, "all"])) : col;
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as Notification));
}

export async function addNotification(data: Omit<Notification, "id">): Promise<void> {
  await addDoc(collection(db, "notifications"), data);
}

export async function markNotificationRead(id: string): Promise<void> {
  await updateDoc(doc(db, "notifications", id), { read: true });
}

// ─── Real-time listeners ────────────────────────────────────────
export function listenToLeaveRequests(callback: (data: LeaveRequest[]) => void) {
  return onSnapshot(collection(db, "leaveRequests"), (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() } as LeaveRequest)));
  });
}

export function listenToAttendance(date: string, callback: (data: AttendanceRecord[]) => void) {
  const q = query(collection(db, "attendance"), where("date", "==", date));
  return onSnapshot(q, (snap) => {
    callback(snap.docs.map(d => ({ id: d.id, ...d.data() } as AttendanceRecord)));
  });
}

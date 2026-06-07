// Shared in-memory store for today's clock-in / clock-out events.
// Keyed by empId — one active record per employee per day.

export interface ClockRecord {
  empId: string;
  empName: string;
  department: string;
  date: string;       // ISO "YYYY-MM-DD"
  clockInTs: number;  // epoch ms
  clockInStr: string; // "09:02 AM"
  clockOutTs?: number;
  clockOutStr?: string;
  totalSeconds?: number; // set when clocked out
  status: "clocked-in" | "clocked-out";
  isLate: boolean;
}

// eslint-disable-next-line prefer-const
let records: ClockRecord[] = [];

export function getAll(): ClockRecord[] { return records; }

export function getByEmpId(empId: string): ClockRecord | undefined {
  return records.find((r) => r.empId === empId);
}

export function upsert(rec: ClockRecord): void {
  const idx = records.findIndex((r) => r.empId === rec.empId && r.date === rec.date);
  if (idx !== -1) records[idx] = rec;
  else records.push(rec);
}

export function patch(empId: string, date: string, update: Partial<ClockRecord>): boolean {
  const idx = records.findIndex((r) => r.empId === empId && r.date === date);
  if (idx === -1) return false;
  records[idx] = { ...records[idx], ...update };
  return true;
}

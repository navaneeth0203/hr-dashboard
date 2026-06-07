import { NextRequest, NextResponse } from "next/server";
import { getAll, upsert, ClockRecord } from "@/lib/clockStore";

function cors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

// GET /api/clock          → all records for today
// GET /api/clock?empId=x  → specific employee today
export async function GET(req: NextRequest) {
  const empId = req.nextUrl.searchParams.get("empId");
  const all = getAll();
  const data = empId ? all.filter((r) => r.empId === empId) : all;
  return cors(NextResponse.json(data));
}

// POST /api/clock  → clock in (creates record)
export async function POST(req: NextRequest) {
  const body = (await req.json()) as ClockRecord;
  if (!body.empId || !body.date || !body.clockInTs) {
    return cors(NextResponse.json({ error: "empId, date, clockInTs required" }, { status: 400 }));
  }
  upsert({ ...body, status: "clocked-in" });
  return cors(NextResponse.json({ ok: true }));
}

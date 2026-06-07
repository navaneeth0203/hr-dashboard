import { NextRequest, NextResponse } from "next/server";
import { getAll, getByEmpId, upsert, LeaveRequest } from "@/lib/leaveStore";

function cors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

export async function GET(req: NextRequest) {
  const empId = req.nextUrl.searchParams.get("empId");
  const data = empId ? getByEmpId(empId) : getAll();
  return cors(NextResponse.json(data));
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as LeaveRequest;
  if (!body.id || !body.empId || !body.empName) {
    return cors(NextResponse.json({ error: "id, empId, empName required" }, { status: 400 }));
  }
  upsert(body);
  return cors(NextResponse.json({ ok: true }));
}

import { NextRequest, NextResponse } from "next/server";
import { getByEmpId, patch } from "@/lib/clockStore";

function cors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET,PATCH,OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

// GET /api/clock/:empId → today's record for that employee
export async function GET(_req: NextRequest, { params }: { params: Promise<{ empId: string }> }) {
  const { empId } = await params;
  const rec = getByEmpId(empId);
  return cors(NextResponse.json(rec ?? null));
}

// PATCH /api/clock/:empId → clock out  { date, clockOutTs, clockOutStr, totalSeconds }
export async function PATCH(req: NextRequest, { params }: { params: Promise<{ empId: string }> }) {
  const { empId } = await params;
  const body = await req.json();
  const ok = patch(empId, body.date, {
    ...body,
    status: "clocked-out",
  });
  if (!ok) return cors(NextResponse.json({ error: "Record not found" }, { status: 404 }));
  return cors(NextResponse.json({ ok: true }));
}

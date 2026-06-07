import { NextRequest, NextResponse } from "next/server";
import { patch } from "@/lib/leaveStore";

function cors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "PATCH,OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const body = await req.json(); // { status, hrComment? }
  const ok = patch(id, body);
  if (!ok) return cors(NextResponse.json({ error: "Not found" }, { status: 404 }));
  return cors(NextResponse.json({ ok: true }));
}

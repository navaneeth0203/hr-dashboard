import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "..", "shared-data", "regularization.json");

function cors(res: NextResponse) {
  res.headers.set("Access-Control-Allow-Origin", "*");
  res.headers.set("Access-Control-Allow-Methods", "GET,POST,PATCH,OPTIONS");
  res.headers.set("Access-Control-Allow-Headers", "Content-Type");
  return res;
}

function readAll() {
  try {
    if (!fs.existsSync(DATA_FILE)) return [];
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8")) as Record<string, unknown>[];
  } catch {
    return [];
  }
}

function writeAll(data: unknown) {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

export async function OPTIONS() {
  return cors(new NextResponse(null, { status: 204 }));
}

export async function GET() {
  return cors(NextResponse.json(readAll()));
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const all = readAll();
  // Replace existing request for same date from same employee, or append
  const idx = all.findIndex(
    (r) => r.id === body.id || (r.date === body.date && r.empId === body.empId)
  );
  if (idx !== -1) all[idx] = body;
  else all.push(body);
  writeAll(all);
  return cors(NextResponse.json({ ok: true }));
}

export async function PATCH(req: NextRequest) {
  const body = await req.json(); // { id, status, hrComment }
  const all = readAll();
  const idx = all.findIndex((r) => r.id === body.id);
  if (idx !== -1) all[idx] = { ...all[idx], ...body };
  writeAll(all);
  return cors(NextResponse.json({ ok: true }));
}

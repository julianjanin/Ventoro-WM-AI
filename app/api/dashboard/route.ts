import { NextResponse } from "next/server";
import { getDashboardSnapshot } from "../../../lib/wealth-engine";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getDashboardSnapshot());
}

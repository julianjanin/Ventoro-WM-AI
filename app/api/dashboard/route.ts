import { NextResponse } from "next/server";
import { getDashboardSnapshot } from "../../../lib/insurance-engine";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(getDashboardSnapshot());
}

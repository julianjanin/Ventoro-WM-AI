import { NextResponse } from "next/server";
import { getDashboardSnapshot } from "../../../lib/wealth-engine";
import { requireApiUser } from "../../chatgpt-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  return NextResponse.json(getDashboardSnapshot(user.userId));
}

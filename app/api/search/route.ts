import { NextResponse } from "next/server";
import { searchRecords } from "../../../lib/wealth-engine";
import { requireApiUser } from "../../chatgpt-auth";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? "";
  return NextResponse.json(searchRecords(query, user.userId));
}

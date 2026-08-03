import { NextResponse } from "next/server";
import { searchRecords } from "../../../lib/insurance-engine";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? "";
  return NextResponse.json(searchRecords(query));
}

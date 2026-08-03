import { NextResponse } from "next/server";
import { isMachineId, runMachine } from "../../../../lib/insurance-engine";

export const dynamic = "force-dynamic";

export async function POST(
  _request: Request,
  { params }: { params: { machine: string } },
) {
  const { machine } = params;

  if (!isMachineId(machine)) {
    return NextResponse.json(
      { error: "Unknown machine requested." },
      { status: 404 },
    );
  }

  return NextResponse.json(runMachine(machine));
}

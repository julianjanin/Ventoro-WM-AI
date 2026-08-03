import { NextResponse } from "next/server";
import { isWorkflowId, runWorkflow } from "../../../../lib/wealth-engine";

export const dynamic = "force-dynamic";

export async function POST(
  _request: Request,
  { params }: { params: { machine: string } },
) {
  const { machine } = params;

  if (!isWorkflowId(machine)) {
    return NextResponse.json(
      { error: "Unknown workflow requested." },
      { status: 404 },
    );
  }

  return NextResponse.json(runWorkflow(machine));
}

import { NextResponse } from "next/server";
import {
  isWorkflowId,
  runWorkflow,
  PUBLIC_WORKSPACE,
} from "../../../../lib/wealth-engine";
import { getChatGPTUser } from "../../../chatgpt-auth";

export const dynamic = "force-dynamic";

export async function POST(
  _request: Request,
  { params }: { params: Promise<{ machine: string }> },
) {
  // The public homepage runs these cycles against the shared demo workspace.
  // Signed-in advisors run them against their own isolated book.
  const user = await getChatGPTUser();
  const workspaceId = user?.userId ?? PUBLIC_WORKSPACE;

  const { machine } = await params;

  if (!isWorkflowId(machine)) {
    return NextResponse.json(
      { error: "Unknown workflow requested." },
      { status: 404 },
    );
  }

  return NextResponse.json(runWorkflow(machine, workspaceId));
}

import { NextResponse } from "next/server";
import {
  acknowledgeAlert,
  addHouseholdNote,
  advanceTask,
  isPortalActionType,
  refreshDocument,
  type PortalActionResult,
} from "../../../../lib/wealth-engine";
import { requireApiUser } from "../../../chatgpt-auth";

export const dynamic = "force-dynamic";

type ActionBody = {
  type?: unknown;
  id?: unknown;
  body?: unknown;
};

export async function POST(request: Request) {
  const { user, response } = await requireApiUser();
  if (!user) return response;

  let payload: ActionBody;
  try {
    payload = (await request.json()) as ActionBody;
  } catch {
    return NextResponse.json(
      { ok: false, error: "Expected a JSON body." },
      { status: 400 },
    );
  }

  const type = typeof payload.type === "string" ? payload.type : "";
  if (!isPortalActionType(type)) {
    return NextResponse.json(
      { ok: false, error: "Unknown portal action." },
      { status: 400 },
    );
  }

  const id = typeof payload.id === "string" ? payload.id : "";
  if (!id) {
    return NextResponse.json(
      { ok: false, error: "A record id is required." },
      { status: 400 },
    );
  }

  let result: PortalActionResult;

  switch (type) {
    case "advance-task":
      result = advanceTask(user.userId, id);
      break;
    case "acknowledge-alert":
      result = acknowledgeAlert(user.userId, id);
      break;
    case "refresh-document":
      result = refreshDocument(user.userId, id);
      break;
    case "add-note":
      result = addHouseholdNote(
        user.userId,
        id,
        typeof payload.body === "string" ? payload.body : "",
        user.displayName,
      );
      break;
  }

  if (!result.ok) {
    return NextResponse.json(result, { status: 422 });
  }

  return NextResponse.json(result);
}

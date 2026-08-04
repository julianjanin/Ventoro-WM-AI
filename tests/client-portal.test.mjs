import assert from "node:assert/strict";
import test from "node:test";

const ENV = {
  ASSETS: {
    fetch: async () => new Response("Not found", { status: 404 }),
  },
};

const CTX = {
  waitUntil() {},
  passThroughOnException() {},
};

let counter = 0;

async function call(pathname, { headers = {}, method = "GET", body } = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${counter++}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  const init = { method, headers: { accept: "text/html", ...headers } };
  if (body !== undefined) {
    init.body = typeof body === "string" ? body : JSON.stringify(body);
    init.headers["content-type"] = "application/json";
  }

  return worker.fetch(new Request(`http://localhost${pathname}`, init), ENV, CTX);
}

/** Identity headers as Dispatch injects them in production. */
function asUser(id) {
  return {
    "oai-authenticated-user-id": id,
    "oai-authenticated-user-email": `${id}@firm.example`,
  };
}

function action(userId, payload) {
  return call("/api/portal/actions", {
    method: "POST",
    headers: { ...asUser(userId), accept: "application/json" },
    body: payload,
  });
}

test("anonymous visitors are sent to sign-in, not into the portal", async () => {
  const response = await call("/portal");
  assert.equal(response.status, 307);
  assert.match(
    response.headers.get("location") ?? "",
    /\/signin-with-chatgpt\?return_to=%2Fportal$/,
  );
});

test("portal data endpoints reject anonymous callers", async () => {
  const search = await call("/api/search?q=rowan", {
    headers: { accept: "application/json" },
  });
  assert.equal(search.status, 401);

  const dashboard = await call("/api/dashboard", {
    headers: { accept: "application/json" },
  });
  assert.equal(dashboard.status, 401);

  const write = await call("/api/portal/actions", {
    method: "POST",
    headers: { accept: "application/json" },
    body: { type: "advance-task", id: "TASK-41" },
  });
  assert.equal(write.status, 401);

  // No client record should appear in any anonymous response body.
  for (const response of [search, dashboard, write]) {
    assert.doesNotMatch(await response.text(), /Rowan Family Office/);
  }
});

test("a signed-in advisor gets the portal with working controls", async () => {
  const response = await call("/portal", { headers: asUser("advisor-render") });
  assert.equal(response.status, 200);

  const html = await response.text();
  assert.match(html, /Welcome back,/);
  assert.match(html, /advisor-render@firm\.example/);
  assert.match(html, /Household search/);
  assert.match(html, /Advisor notes/);
  assert.match(html, /Acknowledge</);
  assert.match(html, /Advance</);
  assert.match(html, /Refresh</);
});

test("advancing a task moves it through the pipeline and stops at completed", async () => {
  const user = "advisor-tasks";
  const seen = [];
  let task;

  // Walk the pipeline to its terminal stage without hardcoding its length.
  for (let i = 0; i < 10; i += 1) {
    const response = await action(user, { type: "advance-task", id: "TASK-47" });
    assert.equal(response.status, 200);

    const payload = await response.json();
    task = payload.snapshot.tasks.find((item) => item.id === "TASK-47");
    seen.push(task.status);
    if (task.status === "Completed") break;
  }

  assert.equal(task.status, "Completed", `stages seen: ${seen.join(" -> ")}`);
  assert.ok(seen.length > 1, "task should pass through intermediate stages");

  const again = await action(user, { type: "advance-task", id: "TASK-47" });
  assert.equal(again.status, 422);
  assert.match((await again.json()).error, /already completed/i);
});

test("acknowledging an alert clears it once and only once", async () => {
  const user = "advisor-alerts";

  const first = await action(user, { type: "acknowledge-alert", id: "AL-11" });
  assert.equal(first.status, 200);
  const alert = (await first.json()).snapshot.alerts.find(
    (item) => item.id === "AL-11",
  );
  assert.equal(alert.severity, "Low");
  assert.equal(alert.action, "Acknowledged by advisor");

  const second = await action(user, { type: "acknowledge-alert", id: "AL-11" });
  assert.equal(second.status, 422);
});

test("notes are validated and attached to a real household", async () => {
  const user = "advisor-notes";

  const saved = await action(user, {
    type: "add-note",
    id: "HH-1024",
    body: "Confirm the capital call schedule before Thursday.",
  });
  assert.equal(saved.status, 200);
  const notes = (await saved.json()).snapshot.notes;
  assert.equal(notes.length, 1);
  assert.equal(notes[0].household, "Rowan Family Office");
  assert.match(notes[0].body, /capital call schedule/);

  const blank = await action(user, {
    type: "add-note",
    id: "HH-1024",
    body: "   ",
  });
  assert.equal(blank.status, 422);

  const unknownHousehold = await action(user, {
    type: "add-note",
    id: "HH-0000",
    body: "orphan note",
  });
  assert.equal(unknownHousehold.status, 422);

  const tooLong = await action(user, {
    type: "add-note",
    id: "HH-1024",
    body: "x".repeat(501),
  });
  assert.equal(tooLong.status, 422);
});

test("refreshing a document updates freshness and confidence", async () => {
  const response = await action("advisor-docs", {
    type: "refresh-document",
    id: "DOC-15",
  });
  assert.equal(response.status, 200);

  const document = (await response.json()).snapshot.documents.find(
    (item) => item.id === "DOC-15",
  );
  assert.equal(document.freshness, "Now");
  assert.equal(document.confidence, "99%");
});

test("malformed portal actions are rejected", async () => {
  const badType = await action("advisor-bad", { type: "drop-table", id: "x" });
  assert.equal(badType.status, 400);

  const missingId = await action("advisor-bad", { type: "advance-task" });
  assert.equal(missingId.status, 400);

  const notJson = await call("/api/portal/actions", {
    method: "POST",
    headers: { ...asUser("advisor-bad"), accept: "application/json" },
    body: "{definitely not json",
  });
  assert.equal(notJson.status, 400);
});

test("one advisor's actions never touch another advisor's book", async () => {
  await action("advisor-alpha", { type: "acknowledge-alert", id: "AL-08" });
  await action("advisor-alpha", {
    type: "add-note",
    id: "HH-1024",
    body: "Alpha only",
  });

  const beta = await call("/api/dashboard", {
    headers: { ...asUser("advisor-beta"), accept: "application/json" },
  });
  assert.equal(beta.status, 200);

  const snapshot = await beta.json();
  assert.deepEqual(snapshot.notes, []);
  const alert = snapshot.alerts.find((item) => item.id === "AL-08");
  assert.notEqual(alert.action, "Acknowledged by advisor");
});

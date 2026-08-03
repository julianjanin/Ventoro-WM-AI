import assert from "node:assert/strict";
import test from "node:test";

async function render(pathname) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: { accept: "text/html" },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the request access page", async () => {
  const response = await render("/request-access");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Request access \| Ventoro Tech<\/title>/i);
  assert.match(html, /Firm access/);
  assert.match(html, /Give your advisors a sharper way to show the client story\./);
  assert.match(html, /What firms get/);
  assert.match(html, /How access works/);
  assert.match(html, /Security and governance first/);
  assert.match(html, /Request access/);
});

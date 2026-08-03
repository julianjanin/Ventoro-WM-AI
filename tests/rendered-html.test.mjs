import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

async function render(pathname, headers = {}) {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${pathname}`, {
      headers: {
        accept: "text/html",
        ...headers,
      },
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

test("server-renders the wealth management homepage", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Ventoro Tech \| Wealth management intelligence workspace<\/title>/i,
  );
  assert.match(html, /Private-client intelligence/);
  assert.match(html, /See the household before the meeting\./);
  assert.match(html, /Unified household data/);
  assert.match(html, /A clearer picture is a better client conversation\./);
  assert.match(html, /The household workspace is part of the product/);
  assert.doesNotMatch(html, /react-loading-skeleton/);
  assert.doesNotMatch(html, /codex-preview/);
  assert.doesNotMatch(html, new RegExp(["insur", "ance operations"].join(""), "i"));
});

test("server-renders the strategy brief", async () => {
  const response = await render("/strategy");
  assert.equal(response.status, 200);
  const html = await response.text();

  assert.match(html, /<title>Strategy brief \| Ventoro Tech<\/title>/i);
  assert.match(html, /Unified client and household data foundation/);
  assert.match(html, /Agentic advisor co-pilot/);
  assert.match(html, /Implementation priorities/);
  assert.match(html, /Governed intelligence/);
  assert.doesNotMatch(html, new RegExp(["insur", "ance operations"].join(""), "i"));
});

test("removes the starter preview scaffold", async () => {
  const [page, layout, packageJson, files] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    readdir(new URL("../app", import.meta.url)),
  ]);

  assert.doesNotMatch(page, /SkeletonPreview/);
  assert.doesNotMatch(page, /codex-preview|Metadata/);
  assert.match(layout, /Wealth management intelligence workspace/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview|_sites-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.ok(!files.includes("_sites-preview"));
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});

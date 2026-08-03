import assert from "node:assert/strict";
import { access, readFile, readdir } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", {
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

test("server-renders the WM landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>Ventoro Tech \| Wealth management intelligence workspace<\/title>/i,
  );
  assert.match(html, /Private-client intelligence/);
  assert.match(html, /See the household before the meeting\./);
  assert.match(html, /Whitaker Family/);
  assert.match(html, /Advisor-controlled/);
  assert.match(html, /More clarity\. Less assembly\./);
  assert.match(html, /Governance/);
  assert.match(html, /A clearer picture is a better client conversation\./);
  assert.doesNotMatch(html, /react-loading-skeleton/);
  assert.doesNotMatch(html, /codex-preview/);
  assert.doesNotMatch(html, /Your site is taking shape/);
  assert.doesNotMatch(html, /Building your site/);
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
  assert.match(layout, /Ventoro Tech \| Wealth management intelligence workspace/);
  assert.doesNotMatch(layout, /Starter Project|codex-preview|_sites-preview/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.ok(!files.includes("_sites-preview"));
  await assert.rejects(access(new URL("../app/_sites-preview", import.meta.url)));
});

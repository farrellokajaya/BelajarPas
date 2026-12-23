import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

test("HTML loads the stylesheet and application script", async () => {
  const html = await readFile(
    new URL("../public/index.html", import.meta.url),
    "utf8",
  );

  assert.match(html, /href="\.\/style\.css"/);
  assert.match(html, /src="\.\/app\.js"/);
  assert.match(html, /id="description"/);
});

test("Application displays the learning quiz description", async (t) => {
  const description = {};

  globalThis.document = {
    querySelector(selector) {
      assert.equal(selector, "#description");
      return description;
    },
  };

  t.after(() => {
    delete globalThis.document;
  });

  await import("../public/app.js");

  assert.equal(
    description.textContent,
    "Temukan gaya belajar yang sesuai untukmu.",
  );
});

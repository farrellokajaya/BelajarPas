import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const html = await readFile(
  new URL("../public/index.html", import.meta.url),
  "utf8",
);

test("Landing page loads the required application assets", async () => {
  assert.match(html, /href="\.\/style\.css"/);
  assert.match(html, /src="\.\/app\.js"/);
  assert.match(html, /src="\.\/assets\/buku-ceria\.svg"/);

  const svg = await readFile(
    new URL("../public/assets/buku-ceria.svg", import.meta.url),
    "utf8",
  );

  assert.match(svg, /<svg\b/);
  assert.match(svg, /viewBox="0 0 500 460"/);
});

test("Landing page displays the quiz introduction", () => {
  assert.match(html, /BelajarPas/);
  assert.match(html, /Belajar lebih <em>pas<\/em> buatmu\./);
  assert.match(html, /id="start-quiz"/);
  assert.match(html, /Kuis gaya belajar/i);
  assert.match(html, /8 soal/i);
  assert.match(html, /Mulai kuis/i);
  assert.match(html, /nama dan email contoh/i);
});

test("Landing page displays all learning style categories", () => {
  const footer = html.match(/<footer\b[^>]*>(.*?)<\/footer>/s)?.[1];
  assert.match(footer, /Visual/);
  assert.match(footer, /Auditori/);
  assert.match(footer, /Kinestetik/);
});

test("Question preview contains three answer choices", () => {
  const answers = html.match(/type="radio"/g);

  assert.equal(answers?.length, 3);
  assert.match(html, /id="quiz-preview"/);
  assert.match(html, /method="dialog"/);
});

test("Landing page opens and resets the quiz preview", async (t) => {
  const startButton = new EventTarget();
  const quizPreview = new EventTarget();

  startButton.disabled = true;

  const showModal = t.mock.fn();
  const reset = t.mock.fn();

  quizPreview.showModal = showModal;
  quizPreview.querySelector = (selector) => {
    assert.equal(selector, "form");
    return { reset };
  };

  const elements = {
    "#start-quiz": startButton,
    "#quiz-preview": quizPreview,
  };

  globalThis.document = {
    querySelector(selector) {
      return elements[selector];
    },
  };

  t.after(() => {
    delete globalThis.document;
  });

  await import("../public/app.js");

  assert.equal(startButton.disabled, false);

  startButton.dispatchEvent(new Event("click"));

  assert.equal(showModal.mock.callCount(), 1);

  quizPreview.dispatchEvent(new Event("close"));

  assert.equal(reset.mock.callCount(), 1);
});

import test from "node:test";
import { questions } from "../public/questions.js";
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
  assert.match(html, /mengubah pilihanmu/i);
});

test("Landing page displays all learning style categories", () => {
  const footer = html.match(/<footer\b[^>]*>(.*?)<\/footer>/s)?.[1];
  assert.match(footer, /Visual/);
  assert.match(footer, /Auditori/);
  assert.match(footer, /Kinestetik/);
});

test("Eight distinct questions each offer one choice per category", () => {
  assert.equal(questions.length, 8);
  assert.equal(new Set(questions.map(({ id }) => id)).size, 8);
  assert.equal(new Set(questions.map(({ prompt }) => prompt)).size, 8);
  for (const { options } of questions) {
    assert.deepEqual(Object.keys(options).sort(), ["A", "K", "V"]);
    assert.equal(new Set(Object.values(options)).size, 3);
  }
  assert.equal(html.match(/type="radio"/g)?.length, 3);
  assert.match(html, /<progress id="progress" max="8"/);
});

test("Quiz validates each step, preserves edits and resets on exit", async (t) => {
  const elements = new Map();
  function querySelector(selector) {
    if (!elements.has(selector)) {
      const element = new EventTarget();
      element.focus = t.mock.fn();
      elements.set(selector, element);
    }
    return elements.get(selector);
  }
  const radios = Array.from({ length: 3 }, () => ({
    focus: t.mock.fn(), nextElementSibling: {},
  }));
  const quiz = querySelector("#quiz");
  const form = querySelector("#questions");
  const start = querySelector("#start-quiz");
  const progress = querySelector("#progress");
  const complete = querySelector("#complete");
  const error = querySelector("#error");
  const click = (element) => element.dispatchEvent(new Event("click"));
  const next = () => form.dispatchEvent(new Event("submit"));
  function choose(code) {
    form.value = code;
    form.dispatchEvent(new Event("change"));
  }

  quiz.showModal = t.mock.fn();
  quiz.close = () => quiz.dispatchEvent(new Event("close"));
  form.reset = t.mock.fn();
  complete.querySelector = querySelector;
  globalThis.document = { querySelector, querySelectorAll: () => radios };
  t.after(() => {
    delete globalThis.document;
  });
  await import("../public/app.js");
  assert.equal(start.disabled, false);
  click(start);
  assert.equal(quiz.showModal.mock.callCount(), 1);
  assert.equal(querySelector("#back").hidden, true);
  assert.ok(radios.every((radio) => !radio.checked));
  choose("invalid");
  next();
  assert.equal(progress.value, 1);
  assert.equal(error.hidden, false);
  choose("V");
  next();
  click(querySelector("#back"));
  assert.equal(radios.find((radio) => radio.checked).value, "V");
  choose("K");
  next();

  for (let i = 1; i < questions.length; i++) {
    assert.equal(progress.value, i + 1);
    assert.equal(querySelector("legend").textContent, questions[i].prompt);
    next();
    assert.equal(error.hidden, false);
    assert.equal(complete.hidden, true);
    choose("A");
    assert.equal(error.hidden, true);
    next();
  }
  assert.equal(complete.hidden, false);
  assert.equal(form.hidden, true);
  click(querySelector("#review"));
  assert.equal(radios.find((radio) => radio.checked).value, "K");
  for (let i = 0; i < 8; i++) next();
  assert.equal(complete.hidden, false);
  click(querySelector("#finish"));
  click(start);
  assert.ok(radios.every((radio) => !radio.checked));
  click(querySelector(".exit"));
  assert.equal(form.reset.mock.callCount(), 2);
});

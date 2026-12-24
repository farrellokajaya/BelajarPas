import test from "node:test";
import { questions } from "../public/questions.js";
import { results } from "../public/results.js";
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

test("Each category has an Indonesian description and its approved activity", () => {
  assert.deepEqual(Object.keys(results).sort(), ["A", "K", "V"]);
  for (const [code, label, activity] of [
    ["V", "Visual", "Gambar siklus air"],
    ["A", "Auditori", "Jelaskan proses hujan"],
    ["K", "Kinestetik", "kartu terpisah"],
  ]) {
    assert.equal(results[code].label, label);
    assert.ok(results[code].description.includes("cenderung"));
    assert.ok(results[code].tip.includes(activity));
  }
  assert.match(html, /Coba hari ini/);
  assert.match(html, /id="complete"[^>]* hidden/);
});

test("Contact fields are required and excluded from native form submission", () => {
  const contact = html.match(/<form id="contact".*?<\/form>/s)[0];
  assert.match(contact, /Gunakan nama dan email contoh\. Isian tidak disimpan\./);
  assert.match(contact, /id="sample-name" type="text" required/);
  assert.match(contact, /id="sample-email" type="email" required/);
  assert.doesNotMatch(contact, /\sname=/);
  assert.match(contact, /type="submit" disabled/);
  assert.match(html, /<noscript>Aktifkan JavaScript/);
});

test("Quiz and contact errors are linked to their controls", () => {
  for (const [control, message] of [
    ["fieldset", "error"],
    ['input id="sample-name"', "name-error"],
    ['input id="sample-email"', "email-error"],
  ]) {
    const tag = html.split(`<${control}`)[1].split(">")[0];
    assert.ok(tag.includes(`aria-describedby="${message}"`));
    assert.ok(html.includes(`id="${message}" role="alert"`));
  }
});

test("Quiz and contact form validate in order, preserve edits and reset on exit", async (t) => {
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
  const contact = querySelector("#contact");
  const name = querySelector("#sample-name");
  const email = querySelector("#sample-email");
  const submit = () => contact.dispatchEvent(new Event("submit", { cancelable: true }));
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
  contact.querySelector = querySelector;
  contact.reset = () => {
    name.value = "";
    email.value = "";
  };
  complete.hidden = true;
  globalThis.document = { querySelector, querySelectorAll: () => radios };
  t.after(() => {
    delete globalThis.document;
  });
  const app = await import("../public/app.js");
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
  assert.equal(complete.hidden, true);
  assert.equal(form.hidden, true);
  assert.equal(contact.hidden, false);
  assert.equal(querySelector("#show-result").disabled, false);
  name.value = "   ";
  email.validity = { valid: false };
  assert.equal(submit(), false);
  assert.equal(name.focus.mock.callCount(), 1);
  assert.equal(querySelector("#name-error").hidden, false);
  name.value = "Demo";
  name.dispatchEvent(new Event("input"));
  assert.equal(querySelector("#name-error").hidden, true);
  submit();
  assert.equal(email.focus.mock.callCount(), 1);
  assert.equal(querySelector("#email-error").hidden, false);
  assert.equal(app.getResult(), null);
  assert.equal(complete.hidden, true);
  click(querySelector("#edit-answers"));
  assert.equal(contact.hidden, true);
  assert.equal(name.value, "");
  assert.equal(radios.find((radio) => radio.checked).value, "K");
  for (let i = 0; i < 8; i++) next();
  name.value = "Demo";
  email.value = "demo@example.com";
  email.validity.valid = true;
  email.dispatchEvent(new Event("input"));
  // Simulate a corrupted answer after the form has opened.
  choose("invalid");
  submit();
  assert.equal(app.getResult(), null);
  assert.equal(error.hidden, false);
  assert.equal(progress.value, 8);
  choose("A");
  next();
  name.value = "Demo";
  email.value = "demo@example.com";
  assert.equal(submit(), false);
  assert.deepEqual(app.getResult(), { category: "A", scores: { V: 0, A: 7, K: 1 } });
  const category = querySelector("#category");
  assert.equal(category.textContent, "Auditori");
  assert.equal(category.focus.mock.callCount(), 1);
  assert.equal(querySelector("#description").textContent, results.A.description);
  assert.equal(querySelector("#tip").textContent, results.A.tip);
  assert.equal(contact.hidden, true);
  assert.equal(name.value, "");
  assert.equal(email.value, "");
  assert.equal(complete.hidden, false);
  assert.equal(submit(), false);
  assert.equal(complete.hidden, false);
  assert.deepEqual(app.getResult().scores, { V: 0, A: 7, K: 1 });
  click(querySelector("#review"));
  assert.equal(app.getResult(), null);
  assert.equal(complete.hidden, true);
  assert.equal(category.textContent, "Hasil kuis");
  assert.equal(radios.find((radio) => radio.checked).value, "K");
  for (const code of "KVAAVKAV") {
    choose(code);
    next();
  }
  assert.equal(contact.hidden, false);
  name.value = "Demo";
  email.value = "demo@example.com";
  submit();
  assert.deepEqual(app.getResult().scores, { V: 3, A: 3, K: 2 });
  assert.equal(category.textContent, "Visual");
  assert.equal(querySelector("#tip").textContent, results.V.tip);
  click(querySelector("#finish"));
  assert.equal(complete.hidden, true);
  assert.equal(querySelector("#tip").textContent, "");
  assert.equal(app.getResult(), null);
  click(start);
  assert.ok(radios.every((radio) => !radio.checked));
  for (const code of "KKVAKKVK") {
    choose(code);
    next();
  }
  name.value = "Demo";
  email.value = "demo@example.com";
  click(querySelector(".exit"));
  assert.equal(name.value, "");
  assert.equal(email.value, "");
  assert.equal(contact.hidden, true);
  assert.equal(app.getResult(), null);
  assert.equal(form.reset.mock.callCount(), 2);
});

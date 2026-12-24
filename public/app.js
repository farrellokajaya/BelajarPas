import { questions } from "./questions.js";
import { scoreQuiz } from "./scoring.js";
import { results } from "./results.js";

const start = document.querySelector("#start-quiz");
const quiz = document.querySelector("#quiz");
const form = document.querySelector("#questions");
const title = document.querySelector("legend");
const radios = document.querySelectorAll('input[name="answer"]');
const position = document.querySelector("#position");
const progress = document.querySelector("#progress");
const back = document.querySelector("#back");
const next = document.querySelector('#questions button[type="submit"]');
const contact = document.querySelector("#contact");
const sampleName = document.querySelector("#sample-name");
const email = document.querySelector("#sample-email");
const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const error = document.querySelector("#error");
const complete = document.querySelector("#complete");
const category = document.querySelector("#category");
const description = document.querySelector("#description");
const tip = document.querySelector("#tip");
const answers = new Map();
let result = null;
let index = 0;

export function getResult() {
  return result;
}

function clearResult() {
  result = null;
  complete.hidden = true;
  category.textContent = "Hasil kuis";
  description.textContent = "";
  tip.textContent = "";
}

function showQuestion(number) {
  index = number;
  const question = questions[index];
  form.hidden = false;
  error.hidden = true;
  progress.value = index + 1;
  position.textContent = `Soal ${String(index + 1).padStart(2, "0")} dari 08`;
  title.textContent = question.prompt;
  back.hidden = index === 0;
  next.textContent = index === questions.length - 1 ? "Lanjut ke formulir" : "Lanjut →";

  Object.entries(question.options).forEach(([code, text], i) => {
    const radio = radios[i];
    radio.value = code;
    radio.checked = answers.get(question.id) === code;
    radio.nextElementSibling.textContent = text;
  });
  title.focus();
}

function isAnswered(question) {
  return Object.hasOwn(question.options, answers.get(question.id));
}

function showMissingAnswer(number) {
  showQuestion(number);
  error.hidden = false;
  radios[0].focus();
}

start.addEventListener("click", () => {
  answers.clear();
  quiz.showModal();
  showQuestion(0);
});

form.addEventListener("change", (event) => {
  answers.set(questions[index].id, event.target.value);
  error.hidden = true;
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (isAnswered(questions[index]) && index < questions.length - 1) {
    showQuestion(index + 1);
    return;
  }

  const missing = questions.findIndex((question) => !isAnswered(question));
  if (missing !== -1) {
    showMissingAnswer(missing);
    return;
  }

  form.hidden = true;
  contact.hidden = false;
  position.textContent = "8 dari 8 selesai";
  contact.querySelector("h2").focus();
});

function clearContact() {
  contact.hidden = true;
  contact.reset();
  nameError.hidden = true;
  emailError.hidden = true;
  sampleName.ariaInvalid = null;
  email.ariaInvalid = null;
}

function markInvalid(field, message, invalid) {
  message.hidden = !invalid;
  field.ariaInvalid = String(invalid);
}

sampleName.addEventListener("input", () => markInvalid(sampleName, nameError, false));
email.addEventListener("input", () => markInvalid(email, emailError, false));
contact.addEventListener("submit", (event) => {
  event.preventDefault();
  if (contact.hidden) return;

  markInvalid(sampleName, nameError, !sampleName.value.trim());
  markInvalid(email, emailError, !email.validity.valid);
  if (!nameError.hidden || !emailError.hidden) {
    const firstInvalid = nameError.hidden ? email : sampleName;
    firstInvalid.focus();
    return;
  }

  result = scoreQuiz(answers);
  clearContact();
  if (!result) {
    const missing = questions.findIndex((question) => !isAnswered(question));
    showMissingAnswer(Math.max(0, missing));
    return;
  }
  const content = results[result.category];
  category.textContent = content.label;
  description.textContent = content.description;
  tip.textContent = content.tip;
  position.textContent = "Hasil kuis";
  complete.hidden = false;
  category.focus();
});
document.querySelector("#show-result").disabled = false;
document.querySelector("#edit-answers").addEventListener("click", () => {
  clearContact();
  showQuestion(0);
});

back.addEventListener("click", () => showQuestion(index - 1));
document.querySelector("#review").addEventListener("click", () => {
  clearResult();
  showQuestion(0);
});
document.querySelector(".exit").addEventListener("click", () => quiz.close());
document.querySelector("#finish").addEventListener("click", () => quiz.close());
quiz.addEventListener("close", () => {
  clearResult();
  answers.clear();
  form.reset();
  clearContact();
});

const ready = questions.length === 8 &&
  new Set(questions.map((question) => question.id)).size === 8 &&
  questions.every(({ id, prompt, options }) =>
    id && prompt?.trim() && options &&
    Object.keys(options).length === 3 &&
    ["V", "A", "K"].every((code) => options[code]?.trim())
  );
document.querySelector("#unavailable").hidden = ready;
start.disabled = !ready;

import { questions } from "./questions.js";

const start = document.querySelector("#start-quiz");
const quiz = document.querySelector("#quiz");
const form = document.querySelector("#questions");
const title = document.querySelector("legend");
const radios = document.querySelectorAll('input[name="answer"]');
const position = document.querySelector("#position");
const progress = document.querySelector("#progress");
const back = document.querySelector("#back");
const next = document.querySelector('button[type="submit"]');
const error = document.querySelector("#error");
const complete = document.querySelector("#complete");
const answers = new Map();
let index = 0;

function showQuestion(number) {
  index = number;
  const question = questions[index];
  complete.hidden = true;
  form.hidden = false;
  error.hidden = true;
  progress.value = index + 1;
  position.textContent = `Soal ${String(index + 1).padStart(2, "0")} dari 08`;
  title.textContent = question.prompt;
  back.hidden = index === 0;
  next.textContent = index === questions.length - 1 ? "Selesai" : "Lanjut →";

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
    showQuestion(missing);
    error.hidden = false;
    radios[0].focus();
    return;
  }

  form.hidden = true;
  complete.hidden = false;
  position.textContent = "8 dari 8 selesai";
  complete.querySelector("h2").focus();
});

back.addEventListener("click", () => showQuestion(index - 1));
document.querySelector("#review").addEventListener("click", () => showQuestion(0));
document.querySelector(".exit").addEventListener("click", () => quiz.close());
document.querySelector("#finish").addEventListener("click", () => quiz.close());
quiz.addEventListener("close", () => {
  answers.clear();
  form.reset();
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

const startButton = document.querySelector("#start-quiz");
const quizPreview = document.querySelector("#quiz-preview");

startButton.addEventListener("click", () => {
  quizPreview.showModal();
});

quizPreview.addEventListener("close", () => {
  quizPreview.querySelector("form").reset();
});

startButton.disabled = false;

import { questions } from "./questions.js";

export function scoreQuiz(answers) {
  if (!(answers instanceof Map) || answers.size !== 8 || questions.length !== 8) {
    return null;
  }

  const scores = { V: 0, A: 0, K: 0 };
  const choices = [];
  for (const { id, options } of questions) {
    const code = answers.get(id);
    if (typeof code !== "string" || !Object.hasOwn(scores, code) || !Object.hasOwn(options, code)) {
      return null;
    }
    scores[code]++;
    choices.push(code);
  }

  // Break ties by question order, even when answers were entered out of order.
  const highest = Math.max(scores.V, scores.A, scores.K);
  const category = choices.find((code) => scores[code] === highest);
  return { category, scores };
}

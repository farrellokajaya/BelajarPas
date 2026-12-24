import test from "node:test";
import assert from "node:assert/strict";
import { questions } from "../public/questions.js";
import { scoreQuiz } from "../public/scoring.js";

function answersFor(codes) {
  return new Map(questions.map(({ id }, i) => [id, codes[i]]));
}

for (const [codes, V, A, K, category] of [
  ["VVVVVVVV", 8, 0, 0, "V"],
  ["KAAVAKAA", 1, 5, 2, "A"],
  ["KKVAKKVK", 2, 1, 5, "K"],
  ["AVVAVAAV", 4, 4, 0, "A"],
  ["KVAAVKAV", 3, 3, 2, "V"],
]) {
  test(`Scores ${codes} in question order and selects ${category}`, () => {
    const answers = new Map([...answersFor(codes)].reverse());
    const expected = { category, scores: { V, A, K } };
    assert.deepEqual(scoreQuiz(answers), expected);
    assert.deepEqual(scoreQuiz(answers), expected);
  });
}

test("Rejects missing, extra, mismatched and malformed answers", () => {
  assert.equal(scoreQuiz(null), null);
  const answers = answersFor("VVVVVVVV");
  answers.set("q9", "A");
  assert.equal(scoreQuiz(answers), null);
  answers.delete("q1");
  assert.equal(scoreQuiz(answers), null);
  answers.delete("q9");
  assert.equal(scoreQuiz(answers), null);
  for (const code of ["X", "toString", ["V"], "q2-v"]) {
    answers.set("q1", code);
    assert.equal(scoreQuiz(answers), null);
  }
});

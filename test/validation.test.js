import test from "node:test";
import assert from "node:assert/strict";
import { isValidSearch } from "../src/validation.js";

test("normal search is valid", () => {
  assert.equal(isValidSearch("Security"), true);
});
test("search boundaries and type", () => {
  assert.equal(isValidSearch("A".repeat(80)), true);
  assert.equal(isValidSearch("A".repeat(81)), false);
  assert.equal(isValidSearch(""), false);
  assert.equal(isValidSearch(null), false);
});
test("legitimate punctuation and Unicode", () => {
  assert.equal(isValidSearch("O'Reilly"), true);
  assert.equal(isValidSearch("日本語"), true);
});

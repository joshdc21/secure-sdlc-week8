import test from "node:test";
import assert from "node:assert/strict";
import { canReadOrder } from "../src/authorization.js";
const alice = { id: "alice", role: "student" };
const bob = { id: "bob", role: "student" };
const admin = { id: "admin", role: "admin" };
const order = { ownerId: "alice" };

test("owner is authorized", () => {
  const user = { id: "alice", role: "student" };
  const order = { ownerId: "alice" };
  assert.equal(canReadOrder(alice, order), true);
});
test("another student is denied", () => {
  const user = { id: "bob", role: "student" };
  const order = { ownerId: "alice" };
  assert.equal(canReadOrder(bob, order), false);
});
test("administrator is authorized", () => {
  const user = { id: "admin", role: "admin" };
  const order = { ownerId: "alice" };
  assert.equal(canReadOrder(admin, order), true);
});
test("missing identity is denied", () => {
  const order = { ownerId: "alice" };
  assert.equal(canReadOrder(null, order), false);
});
test("missing resource is denied", () => {
  const user = { id: "alice", role: "student" };
  assert.equal(canReadOrder(user, null), false);
});

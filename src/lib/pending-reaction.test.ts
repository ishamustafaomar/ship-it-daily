import { test } from "node:test";
import assert from "node:assert/strict";
import { savePendingReaction, takePendingReaction } from "./pending-reaction";

function mem(): Storage {
  const m = new Map<string, string>();
  return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => void m.set(k, v), removeItem: (k) => void m.delete(k), clear: () => m.clear(), key: () => null, get length() { return m.size; } } as Storage;
}

test("pending reaction is applied once", () => {
  const s = mem();
  savePendingReaction("abc", "🔥", s);
  assert.equal(takePendingReaction(s)?.emoji, "🔥");
  assert.equal(takePendingReaction(s), null);
});

test("stale pending reaction is dropped", () => {
  const s = mem();
  savePendingReaction("abc", "🔥", s);
  assert.equal(takePendingReaction(s, Date.now() + 2 * 60 * 60 * 1000), null);
});

import assert from "node:assert/strict";
import test from "node:test";
import { capFirstFeedByAuthor } from "./feed-diversity";

const post = (id: string, author_id: string) => ({ id, author_id });

test("the first view shows at most two posts from one builder", () => {
  const items = ["1", "2", "3", "4", "5"].map((id) => post(id, "omar"));
  const result = capFirstFeedByAuthor(items);
  assert.deepEqual(result.visible.map((item) => item.id), ["1", "2"]);
  assert.equal(result.hiddenCount, 3);
});

test("deferred posts remain available to reveal", () => {
  const items = [
    post("1", "omar"),
    post("2", "omar"),
    post("3", "omar"),
    post("4", "maya"),
  ];
  const result = capFirstFeedByAuthor(items);
  assert.deepEqual(result.visible.map((item) => item.id), ["1", "2", "4"]);
  assert.equal(result.hiddenCount, 1);
});

test("the first view holds six posts while preserving feed order", () => {
  const items = [
    post("1", "omar"),
    post("2", "maya"),
    post("3", "omar"),
    post("4", "devon"),
    post("5", "maya"),
    post("6", "priya"),
    post("7", "sam"),
  ];
  const result = capFirstFeedByAuthor(items);
  assert.deepEqual(result.visible.map((item) => item.id), ["1", "2", "3", "4", "5", "6"]);
  assert.equal(result.hiddenCount, 1);
});

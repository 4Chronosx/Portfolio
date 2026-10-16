import { test } from "node:test";
import assert from "node:assert/strict";
import { findItem, getImages, getNeighbors } from "../src/js/utils/data.js";

const items = [
  { slug: "pulser", title: "Pulser" },
  { slug: "reefsight", title: "ReefSight" },
  { slug: "drain", title: "drAIn" },
];

test("findItem resolves by slug", () => {
  assert.deepEqual(findItem(items, "reefsight"), { item: items[1], index: 1 });
});

test("findItem falls back to a numeric index for legacy ?id=N links", () => {
  assert.deepEqual(findItem(items, "2"), { item: items[2], index: 2 });
});

test("findItem returns null for unknown or missing ids", () => {
  assert.equal(findItem(items, "geopoint"), null);
  assert.equal(findItem(items, "99"), null);
  assert.equal(findItem(items, null), null);
  assert.equal(findItem(undefined, "pulser"), null);
});

test("getImages normalizes images, legacy image, and empties", () => {
  assert.deepEqual(getImages({ images: ["a.png", "", "b.png"] }), ["a.png", "b.png"]);
  assert.deepEqual(getImages({ image: "c.png" }), ["c.png"]);
  assert.deepEqual(getImages({}), []);
  assert.deepEqual(getImages(undefined), []);
});

test("getNeighbors wraps around the list", () => {
  assert.deepEqual(getNeighbors(items, 0), { prev: items[2], next: items[1] });
  assert.deepEqual(getNeighbors(items, 2), { prev: items[1], next: items[0] });
  assert.deepEqual(getNeighbors([items[0]], 0), { prev: null, next: null });
});

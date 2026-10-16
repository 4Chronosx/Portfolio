import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const data = JSON.parse(readFileSync(join(root, "src/data/portfolio.json"), "utf8"));

test("projects are exactly Pulser, ReefSight, drAIn, NextStop", () => {
  assert.deepEqual(
    data.projects.items.map((p) => p.slug),
    ["pulser", "reefsight", "drain", "nextstop"]
  );
});

for (const section of ["projects", "achievements"]) {
  test(`${section}: slugs are unique and every item has a title`, () => {
    const slugs = data[section].items.map((i) => i.slug);
    assert.equal(new Set(slugs).size, slugs.length);
    for (const item of data[section].items) {
      assert.ok(item.slug && /^[a-z0-9-]+$/.test(item.slug), `bad slug: ${item.slug}`);
      assert.ok(item.title, `missing title: ${item.slug}`);
    }
  });

  test(`${section}: every referenced image exists on disk`, () => {
    for (const item of data[section].items) {
      for (const src of [...(item.images ?? []), ...(item.mobileImages ?? [])]) {
        assert.ok(existsSync(join(root, src)), `missing image: ${src}`);
      }
    }
  });
}

test("projects have tagline, description and tech", () => {
  for (const p of data.projects.items) {
    assert.ok(p.tagline, `missing tagline: ${p.slug}`);
    assert.ok(p.description, `missing description: ${p.slug}`);
    assert.ok(Array.isArray(p.tech) && p.tech.length, `missing tech: ${p.slug}`);
  }
});

test("experience and education are present", () => {
  assert.ok(data.experience.items.length >= 2);
  for (const job of data.experience.items) {
    assert.ok(job.company && job.role && job.period);
  }
  assert.ok(data.education.school);
});

test("nav links point at sections that exist in index.html", () => {
  const html = readFileSync(join(root, "index.html"), "utf8");
  for (const link of data.navbar) {
    const id = link.href.replace(/^#/, "");
    assert.ok(html.includes(`id="${id}"`), `no section for ${link.href}`);
  }
});

test("achievement coverage links are https and related projects exist", () => {
  const projectSlugs = new Set(data.projects.items.map((p) => p.slug));
  for (const a of data.achievements.items) {
    for (const link of a.links ?? []) {
      assert.ok(link.label && /^https:\/\//.test(link.href), `bad link on ${a.slug}: ${link.href}`);
    }
    if (a.project) assert.ok(projectSlugs.has(a.project), `unknown project on ${a.slug}: ${a.project}`);
  }
});

test("no phone number is published", () => {
  assert.ok(!JSON.stringify(data).includes("9611855867"));
});

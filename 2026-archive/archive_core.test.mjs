import test from "node:test";
import assert from "node:assert/strict";
import {
  GEMMA4_BENCHMARKS,
  ARCHIVE_2026_MILESTONES,
  filterMilestones,
  generateSecurityPack,
} from "./archive_core.mjs";

test("Google Gemma 4 26B-A4B benchmark winner has 100% pass rate and >50 tok/s coding", () => {
  const winner = GEMMA4_BENCHMARKS.find((b) => b.winner);
  assert.ok(winner);
  assert.equal(winner.id, "gemma-4-26b-a4b-it-4bit");
  assert.ok(winner.codingTokPerSec >= 50);
  assert.equal(winner.testsPassed, "4/4 (100%)");
});

test("filterMilestones filters by category and search query", () => {
  const gHits = filterMilestones(ARCHIVE_2026_MILESTONES, "google-ai", "");
  assert.equal(gHits.length, 1);
  assert.match(gHits[0].title, /Gemma 4/);

  const qHits = filterMilestones(ARCHIVE_2026_MILESTONES, "all", "jetson");
  assert.equal(qHits.length, 1);
  assert.equal(qHits[0].month, "2026-Q1");
});

test("generateSecurityPack produces stack-matched headers, JSON-LD, and llms.txt", () => {
  const pack = generateSecurityPack("https://renatasvc.com/pricing", "caddy");
  assert.equal(pack.domain, "renatasvc.com");
  assert.match(pack.headerConfig, /Strict-Transport-Security/);
  assert.match(pack.jsonLdTag, /application\/ld\+json/);
  assert.match(pack.llmsTxt, /sitemap\.xml/);
});

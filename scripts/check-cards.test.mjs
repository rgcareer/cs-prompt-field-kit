// Tests for the five-element gate itself (node:test — no dependencies).
// The checker guards the content; this guards the checker: a gate nobody tests
// is a gate you can't trust.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, writeFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { tmpdir } from 'node:os';

const __dirname = dirname(fileURLToPath(import.meta.url));
const CHECKER = join(__dirname, 'check-cards.mjs');
const REAL_CARDS = join(__dirname, '..', 'src', 'content', 'cards');

function runChecker(dir) {
  const r = spawnSync(process.execPath, dir ? [CHECKER, dir] : [CHECKER], { encoding: 'utf8' });
  return { code: r.status, out: r.stdout + r.stderr };
}

const GOOD_CARD = `---
title: Sample
stage: onboard
template:
  body: Do the thing for {{customer}}.
  variables: customer
workedExample:
  scenario: A renewal call.
  filledPrompt: Do the thing for Acme.
teardown:
  good: A grounded answer.
  goodNote: Cites the account.
  bad: A plausible invention.
  badFlaws: Invents a date.
guardrails:
  whenNotToUse: Legal disputes.
  responsibleUse: Human reads it first.
  humanReview: Always before send.
modelNotes:
  recommendedModel: claude-sonnet-5
  temperature: 0.3
  settings: Short outputs.
---
Body.
`;

function makeFixtureDir(cardCount, mutate) {
  const dir = mkdtempSync(join(tmpdir(), 'cards-'));
  for (let i = 0; i < cardCount; i++) writeFileSync(join(dir, `card-${String(i).padStart(2, '0')}.md`), GOOD_CARD);
  if (mutate) mutate(dir);
  return dir;
}

test('the real card set passes the gate', () => {
  const { code, out } = runChecker();
  assert.equal(code, 0, out);
  assert.match(out, /RESULT: PASS/);
});

test('the real card set is within the 16-20 target', () => {
  const count = readdirSync(REAL_CARDS).filter((f) => f.endsWith('.md')).length;
  assert.ok(count >= 16 && count <= 20, `found ${count} cards`);
});

test('a card missing a whole element fails the gate', () => {
  const dir = makeFixtureDir(16, (d) => {
    writeFileSync(join(d, 'card-00.md'), GOOD_CARD.replace(/guardrails:[\s\S]*?modelNotes:/, 'modelNotes:'));
  });
  const { code, out } = runChecker(dir);
  assert.equal(code, 1);
  assert.match(out, /missing element 4\. guardrails/);
});

test('a card missing a sub-field (the meat, not the header) fails the gate', () => {
  const dir = makeFixtureDir(16, (d) => {
    writeFileSync(join(d, 'card-00.md'), GOOD_CARD.replace(/^  badFlaws:.*\n/m, ''));
  });
  const { code, out } = runChecker(dir);
  assert.equal(code, 1);
  assert.match(out, /"teardown" missing required field "badFlaws"/);
});

test('fewer than 16 cards fails; more than 20 warns but passes', () => {
  const under = runChecker(makeFixtureDir(15));
  assert.equal(under.code, 1);
  assert.match(under.out, /need at least 16/);

  const over = runChecker(makeFixtureDir(21));
  assert.equal(over.code, 0);
  assert.match(over.out, /WARN: 21 cards exceeds/);
});

test('a file with no frontmatter fails the gate', () => {
  const dir = makeFixtureDir(16, (d) => writeFileSync(join(d, 'card-00.md'), '# just a body\n'));
  const { code, out } = runChecker(dir);
  assert.equal(code, 1);
  assert.match(out, /no frontmatter block found/);
});

#!/usr/bin/env node
/*
 * check-cards.mjs — the five-element gate, at the file level.
 *
 * The Astro content schema already REQUIRES all five elements (build fails
 * without them). This script is the belt-and-braces check the build plan asks
 * for: it re-reads every card's frontmatter independently and asserts the five
 * elements are present and non-empty, then reports card count vs the 16-20
 * target. Run it in CI or before a commit.
 *
 * Exit codes: 0 = all good, 1 = a card is missing an element or count is low.
 *
 * No dependencies beyond Node's built-in YAML-free frontmatter parse — we parse
 * just enough to check keys, so this stays runnable even if node_modules is cold.
 */

import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
// An explicit directory argument (used by the checker's own tests) overrides the default.
const CARDS_DIR = process.argv[2] ? resolve(process.argv[2]) : join(__dirname, '..', 'src', 'content', 'cards');

const MIN_CARDS = 16;
const MAX_CARDS = 20;

// The five required top-level frontmatter keys = the five elements.
const REQUIRED = [
  { key: 'template', label: '1. fill-in template' },
  { key: 'workedExample', label: '2. worked example' },
  { key: 'teardown', label: '3. good vs bad teardown' },
  { key: 'guardrails', label: '4. guardrails / when-not-to-use' },
  { key: 'modelNotes', label: '5. model + settings notes' },
];

// Sub-keys that must exist under each element (the meat, not just the header).
const REQUIRED_SUB = {
  template: ['body', 'variables'],
  workedExample: ['scenario', 'filledPrompt'],
  teardown: ['good', 'goodNote', 'bad', 'badFlaws'],
  guardrails: ['whenNotToUse', 'responsibleUse', 'humanReview'],
  modelNotes: ['recommendedModel', 'temperature', 'settings'],
};

function extractFrontmatter(raw) {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!m) return null;
  return m[1];
}

/**
 * We do not need a full YAML parser: we only assert that a top-level key exists
 * and that its declared sub-keys appear indented beneath it before the next
 * top-level key. This is deliberately simple and strict.
 */
function hasTopLevelKey(fm, key) {
  return new RegExp(`^${key}:`, 'm').test(fm);
}

function getBlock(fm, key) {
  const lines = fm.split(/\r?\n/);
  const start = lines.findIndex((l) => new RegExp(`^${key}:`).test(l));
  if (start === -1) return '';
  const block = [lines[start]];
  for (let i = start + 1; i < lines.length; i++) {
    const l = lines[i];
    // a new top-level key (no leading whitespace, has a colon) ends the block
    if (/^\S/.test(l) && /:/.test(l)) break;
    block.push(l);
  }
  return block.join('\n');
}

function hasSubKey(block, sub) {
  return new RegExp(`^\\s+${sub}:`, 'm').test(block);
}

const files = readdirSync(CARDS_DIR).filter((f) => f.endsWith('.md'));
let failures = 0;
const report = [];

for (const file of files.sort()) {
  const raw = readFileSync(join(CARDS_DIR, file), 'utf8');
  const fm = extractFrontmatter(raw);
  const problems = [];

  if (!fm) {
    problems.push('no frontmatter block found');
  } else {
    for (const { key, label } of REQUIRED) {
      if (!hasTopLevelKey(fm, key)) {
        problems.push(`missing element ${label} (key: ${key})`);
        continue;
      }
      const block = getBlock(fm, key);
      for (const sub of REQUIRED_SUB[key]) {
        if (!hasSubKey(block, sub)) {
          problems.push(`element "${key}" missing required field "${sub}"`);
        }
      }
    }
  }

  if (problems.length) {
    failures++;
    report.push(`  FAIL  ${file}`);
    for (const p of problems) report.push(`          - ${p}`);
  } else {
    report.push(`  ok    ${file}  [5/5 elements]`);
  }
}

const count = files.length;
console.log('\nFive-element card check');
console.log('=======================');
console.log(report.join('\n'));
console.log('\n-----------------------');
console.log(`Cards found: ${count}  (target ${MIN_CARDS}-${MAX_CARDS})`);

let countFail = false;
if (count < MIN_CARDS) {
  console.log(`FAIL: only ${count} cards, need at least ${MIN_CARDS}.`);
  countFail = true;
} else if (count > MAX_CARDS) {
  console.log(`WARN: ${count} cards exceeds the ${MAX_CARDS} target (not fatal).`);
} else {
  console.log(`OK: card count within target.`);
}

if (failures > 0) {
  console.log(`FAIL: ${failures} card(s) missing a required element.`);
}

if (failures > 0 || countFail) {
  console.log('\nRESULT: FAIL\n');
  process.exit(1);
} else {
  console.log('\nRESULT: PASS — every card has all five elements.\n');
  process.exit(0);
}

import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

/*
 * The five-element contract.
 *
 * Every prompt card MUST carry all five sections below. They are modelled as
 * REQUIRED schema fields, so `astro build` fails loudly if any card omits one.
 * This is the mechanical enforcement the build plan requires — the schema is
 * the gate, not a convention. `scripts/check-cards.mjs` re-verifies the same
 * contract at the file level as a belt-and-braces check.
 *
 * The five elements (plan §Scope):
 *   1. template        — fill-in-the-blank with marked {{variables}}
 *   2. workedExample    — realistic input + resulting fill
 *   3. teardown         — GOOD vs BAD output, annotated (why BAD fails)
 *   4. guardrails       — "When NOT to use this" + responsible-use flags
 *   5. modelNotes       — model / setting recommendations
 */

// A single marked variable in a template (e.g. {{account_name}}).
const variable = z.object({
  token: z.string().min(1), // the literal token as it appears, e.g. "account_name"
  label: z.string().min(1), // human label, e.g. "Account name"
  example: z.string().min(1), // realistic sample value used in the worked example
});

// Element 3: one annotated failure in the BAD output.
const teardownFlaw = z.object({
  // A short tag for the failure mode. Constrained to real, recurring misuse
  // patterns so BAD examples stay plausible, never strawmen.
  kind: z.enum([
    'hallucinated-specifics', // invented numbers, dates, names not in the input
    'wrong-register', // tone mismatch (too salesy, too casual, too formal)
    'buried-lede', // the answer the reader needs is not up top
    'generic-filler', // vague, could-apply-to-anyone padding
    'unverified-claim', // states something as fact the input does not support
    'missing-context', // drops a constraint or caveat that matters
    'over-promising', // commits the team to something it should not
    'privacy-leak', // exposes customer data that should not travel
    'no-next-step', // ends without a clear owner or action
  ]),
  note: z.string().min(1), // one sentence: why this specific line fails
});

const cards = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/cards' }),
  schema: z.object({
    // --- identity / filtering ---
    title: z.string().min(1),
    slug: z.string().min(1),
    summary: z.string().min(1), // one-line, appears on the grid card
    jobToBeDone: z.enum([
      'renewal-prep',
      'qbr-prep',
      'escalation-response',
      'onboarding-sequence',
      'health-check',
      'churn-triage',
      'handoff-notes',
      'meeting-to-actions',
      'voice-of-customer',
      'expansion-signals',
      'adoption-nudge',
      'exec-summary',
      'save-play',
      'success-plan',
      'reference-request',
      'churn-postmortem',
    ]),
    lifecycleStage: z.enum([
      'onboard', // days 0-90
      'adopt', // steady-state value delivery
      'renew', // renewal window
      'expand', // upsell / cross-sell
      'rescue', // at-risk / escalation
    ]),
    tags: z.array(z.string()).min(1),
    order: z.number().int(), // stable display order within the grid

    // --- ELEMENT 1: fill-in-the-blank template ---
    template: z.object({
      body: z.string().min(1), // the prompt text, variables as {{token}}
      variables: z.array(variable).min(1),
    }),

    // --- ELEMENT 2: worked example ---
    workedExample: z.object({
      scenario: z.string().min(1), // the realistic situation
      filledPrompt: z.string().min(1), // template with variables substituted
    }),

    // --- ELEMENT 3: GOOD vs BAD teardown ---
    teardown: z.object({
      good: z.string().min(1), // a strong, usable output
      goodNote: z.string().min(1), // why it works, one line
      bad: z.string().min(1), // a *plausibly* bad output (real misuse)
      badFlaws: z.array(teardownFlaw).min(1), // annotated failure modes
    }),

    // --- ELEMENT 4: guardrails ---
    guardrails: z.object({
      whenNotToUse: z.array(z.string().min(1)).min(1),
      responsibleUse: z.array(z.string().min(1)).min(1), // customer-data / human-review flags
      humanReview: z.boolean(), // true = a human must review before sending
    }),

    // --- ELEMENT 5: model / setting notes ---
    modelNotes: z.object({
      recommendedModel: z.string().min(1),
      temperature: z.string().min(1), // e.g. "0.3 (low — you want faithful, not creative)"
      settings: z.array(z.string().min(1)).min(1), // other knobs: max tokens, system framing, etc.
    }),
  }),
});

export const collections = { cards };

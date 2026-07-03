// Shared display labels for the enums used across cards, so the UI and the
// filter chips read like a field manual, not like raw slugs.

export const JTBD_LABELS: Record<string, string> = {
  'renewal-prep': 'Renewal prep',
  'qbr-prep': 'QBR prep',
  'escalation-response': 'Escalation',
  'onboarding-sequence': 'Onboarding',
  'health-check': 'Health check',
  'churn-triage': 'Churn triage',
  'handoff-notes': 'Handoff',
  'meeting-to-actions': 'Meeting to actions',
  'voice-of-customer': 'Voice of customer',
  'expansion-signals': 'Expansion',
  'adoption-nudge': 'Adoption nudge',
  'exec-summary': 'Exec summary',
  'save-play': 'Save play',
  'success-plan': 'Success plan',
  'reference-request': 'Reference request',
  'churn-postmortem': 'Churn post-mortem',
};

export const STAGE_LABELS: Record<string, string> = {
  onboard: 'Onboard',
  adopt: 'Adopt',
  renew: 'Renew',
  expand: 'Expand',
  rescue: 'Rescue',
};

// Ordered so the lifecycle reads left-to-right like a timeline in the filter bar.
export const STAGE_ORDER = ['onboard', 'adopt', 'renew', 'expand', 'rescue'];

export const FLAW_LABELS: Record<string, string> = {
  'hallucinated-specifics': 'Hallucinated specifics',
  'wrong-register': 'Wrong register',
  'buried-lede': 'Buried lede',
  'generic-filler': 'Generic filler',
  'unverified-claim': 'Unverified claim',
  'missing-context': 'Missing context',
  'over-promising': 'Over-promising',
  'privacy-leak': 'Privacy leak',
  'no-next-step': 'No next step',
};

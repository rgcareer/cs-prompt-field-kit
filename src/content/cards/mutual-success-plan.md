---
title: Mutual Success Plan
slug: mutual-success-plan
summary: Draft a joint success plan with the outcomes, milestones, and owners both sides sign up to, not a vendor wish-list.
jobToBeDone: success-plan
lifecycleStage: onboard
tags: [success-plan, onboarding, outcomes, alignment]
order: 47
template:
  body: |
    Draft a one-page mutual success plan for a new customer. It has to be
    something the customer will co-own, not a vendor to-do list.

    Customer: {{customer_name}}
    The outcome they bought, in their words: {{business_outcome}}
    How they will measure it: {{success_metric}}
    Timeline they expect: {{timeline}}
    Known risks to the outcome: {{known_risks}}
    Who owns what on their side: {{stakeholders}}

    Produce:
    1. The business outcome, stated in the customer's language, not our features.
    2. Three or four milestones toward it. Each has a date and a named owner.
    3. The metric that proves each milestone is actually done.
    4. The top risks, each with a named mitigation and who holds it.

    Rules:
    - At least half the milestones are owned by the CUSTOMER, by name or role.
    - Measure their business outcome, not our license utilization.
    - Name each risk with a real mitigation. Do not paper over the hard ones.
    - One page. A success plan nobody can hold in their head is decoration.
  variables:
    - token: customer_name
      label: Customer name
      example: Bellwether Retail
    - token: business_outcome
      label: The outcome they bought, their words
      example: get store managers off spreadsheets and into live inventory dashboards before the holidays
    - token: success_metric
      label: How the customer measures success
      example: all 9 store managers building their own dashboards weekly
    - token: timeline
      label: Expected timeline
      example: live before the holiday season, about 8 weeks
    - token: known_risks
      label: Known risks to the outcome
      example: POS data integration stalls teams; only a regional lead is engaged so far
    - token: stakeholders
      label: Who owns what on their side
      example: regional ops lead sponsors; store managers are the daily users; IT owns the POS connection
workedExample:
  scenario: >
    A CSM is onboarding an account that bought a specific, dated outcome. She has
    watched too many onboardings die because the plan was really the vendor's
    plan, so nobody on the customer side felt accountable. This time she wants a
    plan the customer co-signs, with their own name on half the milestones.
  filledPrompt: |
    Customer: Bellwether Retail
    The outcome they bought, in their words: get store managers off spreadsheets and into live inventory dashboards before the holidays
    How they will measure it: all 9 store managers building their own dashboards weekly
    Timeline they expect: live before the holiday season, about 8 weeks
    Known risks to the outcome: POS data integration stalls teams; only a regional lead is engaged so far
    Who owns what on their side: regional ops lead sponsors; store managers are the daily users; IT owns the POS connection
teardown:
  good: |
    OUTCOME (their words): Store managers off spreadsheets and into live inventory
    dashboards, live before the holiday rush.
    SUCCESS METRIC: 9 of 9 managers building their own dashboards weekly.

    MILESTONES:
    1. POS data connected (week 2). Owner: their IT lead. Proof: live data in one
       test store.
    2. Pilot store live (week 3). Owner: us + the regional lead. Proof: the pilot
       manager builds a dashboard unaided.
    3. Half the fleet live (week 5). Owner: their regional lead. Proof: 5 of 9
       managers active weekly.
    4. Full fleet live (week 8). Owner: their regional lead. Proof: 9 of 9 active
       before the season.

    RISKS:
    - POS integration stalls (the usual killer). Mitigation: IT books the 15-minute
      connection session in week 1, not week 2. Held by their IT lead.
    - Single-threaded on the regional lead. Mitigation: name a manager champion by
      week 3 so it survives one person being out. Held by us.
  goodNote: >
    States the outcome in the customer's words and metric, puts the customer's own
    name on the majority of milestones, and names the two real risks with a
    mitigation and an owner instead of hiding them.
  bad: |
    BELLWETHER RETAIL SUCCESS PLAN

    Goals: Drive product adoption and maximize value realization.
    Milestones:
    - Week 1: Complete onboarding and training.
    - Week 2: Achieve 80% license utilization.
    - Week 4: Full adoption across all users.
    - Week 8: Identify expansion opportunities.

    Our team will provide best-in-class support and ensure Bellwether achieves
    full value from the platform. We are committed to your success!
  badFlaws:
    - kind: generic-filler
      note: '"Drive product adoption and maximize value realization" could be pasted onto any account; it says nothing about Bellwether or the holiday deadline they actually bought.'
    - kind: missing-context
      note: 'Every milestone is owned by "our team" with no customer name on any of them, so nobody on the customer side is accountable and the plan is not mutual.'
    - kind: wrong-register
      note: 'Measures "80% license utilization," a vendor metric, instead of the customer''s own metric of managers off spreadsheets and building dashboards.'
    - kind: over-promising
      note: '"Ensure Bellwether achieves full value" commits the vendor to an outcome it cannot deliver alone, which is exactly why the customer never picks up their half.'
guardrails:
  whenNotToUse:
    - Do not build a formal mutual plan for a small, self-serve, or transactional account; the ceremony outweighs the value and nobody will maintain it.
    - Skip it if you cannot get a customer owner to accept at least one milestone; a plan only you signed is your to-do list, not a mutual plan.
  responsibleUse:
    - The customer must see and agree to their half before you call it mutual. An internally-drafted plan presented as joint is a quiet fiction.
    - Keep internal revenue targets and expansion math out of the shared document; the customer's copy is about their outcome, not your quota.
  humanReview: true
modelNotes:
  recommendedModel: Claude Sonnet handles this well; it is structured drafting, not deep reasoning.
  temperature: 0.4 (moderate, you want clean structure with some phrasing help)
  settings:
    - 'Feed it the customer''s own words for the outcome, or it will default to your feature list and adoption metrics.'
    - 'Require a customer owner on at least half the milestones; if the model cannot assign one, that is a real gap to fix, not a formatting quirk.'
---

A success plan is mutual only when the customer owns half of it. The version that
works states the outcome in the customer's own words, puts their name on real
milestones, and names the risks out loud instead of burying them under "we are
committed to your success."

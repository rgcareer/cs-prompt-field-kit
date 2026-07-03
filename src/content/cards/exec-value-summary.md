---
title: Executive Value Summary
slug: exec-value-summary
summary: Compress a quarter of work into three lines an executive sponsor will actually read and forward.
jobToBeDone: exec-summary
lifecycleStage: renew
tags: [executive, value, roi, summary]
order: 120
template:
  body: |
    Write a short executive value summary for a customer's economic buyer. This
    person is busy, skeptical of vendor claims, and will forward it up if it is
    good. Three short paragraphs maximum. Lead with outcome, not activity.

    Customer: {{customer}}
    The business outcome they care about: {{business_outcome}}
    Defensible results this period: {{results}}
    What it cost them to get there (their effort): {{their_effort}}
    What is next / the ask: {{next}}

    Rules:
    - Lead with the business outcome in their language, not our feature names.
    - Every number must be one they can verify. No invented ROI multiples.
    - Name the effort THEY put in; executives distrust "we did it all for you" claims.
    - No adjectives doing the work of evidence. Cut "significant," "dramatic," "game-changing."
  variables:
    - token: customer
      label: Customer
      example: Meridian Health Systems
    - token: business_outcome
      label: Business outcome they care about
      example: getting new clinics generating revenue faster
    - token: results
      label: Defensible results
      example: new-clinic onboarding down from 6.2 to 4.1 weeks across 8 clinics this quarter
    - token: their_effort
      label: Their effort
      example: their ops team ran the pilot and trained 40 staff
    - token: next
      label: What's next / the ask
      example: extend to the remaining 12 clinics; a 30-minute exec review
workedExample:
  scenario: >
    A CSM needs to give the customer's VP of Clinical Ops something to forward to
    the CFO ahead of a renewal. The VP is credible internally but only if the
    numbers hold up and the summary does not read like vendor marketing. The real
    result is a two-week reduction in clinic onboarding time.
  filledPrompt: |
    Customer: Meridian Health Systems
    The business outcome they care about: getting new clinics generating revenue faster
    Defensible results this period: new-clinic onboarding down from 6.2 to 4.1 weeks across 8 clinics this quarter
    What it cost them to get there: their ops team ran the pilot and trained 40 staff
    What is next / the ask: extend to the remaining 12 clinics; a 30-minute exec review
teardown:
  good: |
    New clinics are reaching revenue faster. Across eight clinics this quarter,
    onboarding time dropped from 6.2 weeks to 4.1 weeks, roughly two weeks of
    earlier operation per clinic.

    This was your team's work as much as ours: your ops group ran the pilot and
    trained 40 staff members. The tooling made the process repeatable; your people
    made it real. That is why it held across eight sites and not just one.

    The same playbook is ready for your remaining twelve clinics. If the pattern
    holds, that is a meaningful block of clinic capacity brought online sooner. I'd
    like 30 minutes with you and the team to plan the rollout.
  goodNote: >
    Leads with the outcome in the buyer's language, uses only verifiable numbers,
    credits the customer's own effort (which makes the claim credible), and lands
    a clear, small ask.
  bad: |
    We're thrilled to share the incredible impact our platform has delivered for
    Meridian Health Systems this quarter! Through our best-in-class solution,
    Meridian has achieved a dramatic 34% improvement in onboarding efficiency,
    unlocking an estimated $2.4M in accelerated revenue and delivering a 5x ROI.
    Our partnership has been a game-changer, and we're confident this is just the
    beginning of a transformative journey together. Let's connect to explore how
    we can drive even more value!
  badFlaws:
    - kind: hallucinated-specifics
      note: '"$2.4M in accelerated revenue" and "5x ROI" are invented, nothing in the input supports them. A skeptical CFO will ask for the model and the claim collapses.'
    - kind: wrong-register
      note: '"Thrilled", "incredible", "best-in-class", "game-changer", "transformative journey" is vendor-marketing voice; an economic buyer distrusts it instantly and will not forward it.'
    - kind: over-promising
      note: '"Our platform has delivered" erases the customer''s own team, which is exactly the "vendor takes all the credit" framing executives roll their eyes at.'
    - kind: no-next-step
      note: '"Let''s connect to explore how we can drive even more value" is a vague vendor ask, not the concrete "30-minute rollout planning" the CSM actually wanted.'
guardrails:
  whenNotToUse:
    - Do not use it to dress up a weak quarter for an executive. Economic buyers have long memories for inflated claims, and it poisons the renewal.
    - Skip if you do not have a defensible number. An exec summary with no verifiable result is just noise in their inbox.
  responsibleUse:
    - Every figure must trace to a source you can produce on request. If you cannot, cut it. Invented ROI is the fastest way to lose a skeptical buyer.
    - Credit the customer's effort honestly. Overclaiming vendor impact is both inaccurate and strategically dumb.
  humanReview: true
modelNotes:
  recommendedModel: Claude Opus for a high-stakes economic buyer; Sonnet for routine sponsor updates.
  temperature: 0.4 (moderate, you want clean prose, but the numbers and framing stay disciplined)
  settings:
    - 'The "no invented ROI multiples" and "name their effort" rules are what make this credible. Do not drop them.'
    - Ask it to cut any adjective that is standing in for evidence; make it justify claims with numbers or remove them.
---

An executive summary is forwarded when it is credible, and credible means
verifiable numbers, the customer's own effort acknowledged, and zero vendor
adjectives doing the work that evidence should. Inflated ROI is how you lose the
one reader who can save the renewal.

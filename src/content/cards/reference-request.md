---
title: Reference and Advocacy Request
slug: reference-request
summary: Ask a happy customer to be a reference without over-asking or spending relationship capital you will want at renewal.
jobToBeDone: reference-request
lifecycleStage: expand
tags: [reference, advocacy, relationship, expand]
order: 105
template:
  body: |
    Help me ask a happy customer for advocacy without being presumptuous. Match
    the size of the ask to the strength of the relationship, and make it easy to
    say a small yes or a graceful no.

    Contact and role: {{contact_name}}
    The relationship (how strong, what they have already given): {{relationship_context}}
    The specific win they got: {{win}}
    What I would love, in priority order: {{ask_options}}
    Their known constraints: {{constraint}}

    Write a short message that:
    - Opens by acknowledging their result and their effort, not our product.
    - Offers a menu of options, smallest first, and lets them pick one or none.
    - Respects their constraints without making them explain.
    - Gives a clean, face-saving out.

    Rules:
    - Ask for the smallest useful thing first, not the biggest.
    - Never imply the relationship or their pricing depends on a yes.
    - Do not offer them "exposure" or "profile" as if the favor runs the other way.
    - Keep it under 150 words. A wall of text reads as a heavy ask.
  variables:
    - token: contact_name
      label: Contact and role
      example: Priya, VP Operations at Atlas Logistics
    - token: relationship_context
      label: Relationship strength and history
      example: strong 18-month relationship; she already gave a quote for our website
    - token: win
      label: The specific result they got
      example: cut new-hire onboarding time 40% in two quarters
    - token: ask_options
      label: What you would love, in priority order
      example: a 20-minute reference call for a prospect; or a written quote; or a case study
    - token: constraint
      label: Their known constraints
      example: their legal team does not allow public logos or press
workedExample:
  scenario: >
    A CSM has a genuinely delighted champion who just hit a standout result. She
    wants to ask for advocacy, but she also wants this relationship intact at
    renewal in four months, so she cannot afford to make the ask feel like a
    withdrawal from the account.
  filledPrompt: |
    Contact and role: Priya, VP Operations at Atlas Logistics
    The relationship (how strong, what they have already given): strong 18-month relationship; she already gave a quote for our website
    The specific win they got: cut new-hire onboarding time 40% in two quarters
    What I would love, in priority order: a 20-minute reference call for a prospect; or a written quote; or a case study
    Their known constraints: their legal team does not allow public logos or press
teardown:
  good: |
    Subject: A quick ask (and a real thank-you)

    Hi Priya,

    Watching your team cut onboarding time 40% in two quarters has been one of the
    highlights of my year, and that was your work, not our software.

    If you are open to it, I have a prospect in logistics wrestling with the exact
    onboarding problem you solved. Would a short reference call be OK? If a live
    call is too much right now, a couple of sentences I could share, or nothing at
    all, are all completely fine. I know public logos are off the table on your
    side, so anything here would stay anonymized to "a national logistics firm."

    No pressure either way. Either answer keeps us exactly where we are.
  goodNote: >
    Leads with their result and their effort, offers a menu smallest-first, honors
    the known legal constraint without making them raise it, and makes a no the
    easiest possible answer to give.
  bad: |
    Subject: Partner with us on marketing!

    Hi Priya,

    Since you have had such amazing success with us, we would love for you to be a
    featured customer! We are thinking a video case study, a press release, and a
    keynote slot at our user conference. This is a fantastic opportunity to raise
    your profile and position Atlas as an industry leader.

    Let me know which of these works, our marketing team is ready to go. Given
    everything we have delivered for you, I know you will be excited to partner on
    this!
  badFlaws:
    - kind: wrong-register
      note: 'Frames the vendor''s marketing needs as a favor to the customer ("raise your profile"), when a reference is the customer doing the vendor a favor, not the reverse.'
    - kind: missing-context
      note: 'Pitches a press release and a public keynote to a contact whose legal team bans public logos and press; it ignores the one constraint that was stated.'
    - kind: over-promising
      note: '"Position Atlas as an industry leader" promises an outcome the vendor cannot control and the contact never asked for.'
    - kind: no-next-step
      note: 'Three big public asks at once, with "given everything we have delivered" implying a debt, leaves no easy small yes and no graceful way to decline.'
guardrails:
  whenNotToUse:
    - Do not ask right after an escalation, an outage, or a rough renewal; the timing reads as tone-deaf and can undo the repair.
    - Do not ask a contact with no authority to speak for their company publicly; you put them in a spot with their own legal or comms team.
  responsibleUse:
    - Respect their company's PR and legal limits. If they say no or go quiet, take it gracefully and do not re-ask for months.
    - Never trade a reference for a discount or a roadmap promise. The moment advocacy has a price, it stops being credible for either of you.
  humanReview: true
modelNotes:
  recommendedModel: Claude Sonnet is plenty; the value is calibration and warmth, not horsepower.
  temperature: 0.6 (a bit higher, you want genuine warmth, not a form letter)
  settings:
    - 'Give it the specific result and the relationship history, or it defaults to generic flattery any customer can smell.'
    - 'Tell it the customer''s constraints up front so it does not ask for something they legally cannot give.'
---

A reference ask spends relationship capital, so ask for the smallest useful thing
and make it easy to say no. The requests that land acknowledge what the customer
already gave, respect their constraints, and never imply the partnership hangs on
a yes.

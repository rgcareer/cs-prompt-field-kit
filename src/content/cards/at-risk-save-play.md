---
title: At-Risk Save Play
slug: at-risk-save-play
summary: Turn a red account signal into a time-boxed recovery plan with owners, dates, and a stop rule, not a panic email.
jobToBeDone: save-play
lifecycleStage: rescue
tags: [rescue, save-play, recovery, at-risk]
order: 62
template:
  body: |
    An account just went red and I need a save play, not a pep talk. Using only
    what I give you, produce a recovery plan a manager would approve.

    Account: {{account_name}}
    ARR: {{arr}}
    What went red (the trigger): {{red_signal}}
    What I actually know about why: {{root_cause_known}}
    What I can realistically commit (people, fixes, exec time): {{internal_capacity}}
    Time to renewal: {{time_to_renewal}}

    Produce:
    1. A root-cause hypothesis, with a confidence label (low / medium / high).
    2. The 2-3 highest-leverage moves. Each move names an owner and a date.
    3. What "recovered" looks like in 30 days, in one measurable line.
    4. Kill-criteria: the signal that means stop investing and let it go.

    Rules:
    - Every move has an owner and a date, or it is not a move, it is a wish.
    - Do not promise a fix you cannot staff from the capacity I gave you.
    - Separate the root cause from the symptom. Usage down is a symptom.
    - Include the kill-criteria. A save with no stop rule becomes a money pit.
  variables:
    - token: account_name
      label: Account name
      example: Meridian Health
    - token: arr
      label: Annual recurring revenue
      example: $140,000
    - token: red_signal
      label: What triggered the red status
      example: exec sponsor left; weekly active users down 30% in 6 weeks
    - token: root_cause_known
      label: What you actually know about the cause
      example: the sponsor drove the rollout; without her, two departments stalled
    - token: internal_capacity
      label: What you can realistically commit
      example: one eng fix, one exec intro, my time; no custom work
    - token: time_to_renewal
      label: Time to renewal
      example: 60 days
workedExample:
  scenario: >
    A CSM opens Monday to a red account: the executive sponsor who drove the
    rollout has left, usage has fallen off a cliff, and renewal is 60 days out.
    She has goodwill for exactly one engineering fix and one executive
    introduction. She needs a plan she can defend, not a flurry of activity.
  filledPrompt: |
    Account: Meridian Health
    ARR: $140,000
    What went red (the trigger): exec sponsor left; weekly active users down 30% in 6 weeks
    What I actually know about why: the sponsor drove the rollout; without her, two departments stalled
    What I can realistically commit (people, fixes, exec time): one eng fix, one exec intro, my time; no custom work
    Time to renewal: 60 days
teardown:
  good: |
    ROOT-CAUSE HYPOTHESIS (medium confidence): The value was tied to one person,
    not built into the team's workflow. When the sponsor left, so did the reason
    two departments logged in. The usage drop is the symptom; single-threading is
    the cause.

    MOVES:
    1. Re-anchor the sponsor gap. Owner: me. By Friday. Get a warm intro to the
       sponsor's replacement or her manager. If none exists in 2 weeks, that is a
       kill signal (see below).
    2. Ship the one fix that removes a live reason to leave. Owner: Eng (Dana),
       scoped call Thursday, fix by day 21. Spend the single fix on the blocker
       the stalled departments named, nothing else.
    3. Rebuild a second thread. Owner: me. By day 14. Find one power user in each
       stalled department and make them the local reason to stay.

    RECOVERED IN 30 DAYS = weekly active users back above 80% of the pre-drop
    baseline in at least one stalled department, plus a named replacement sponsor
    who has taken one meeting.

    KILL-CRITERIA: no replacement sponsor identified in 2 weeks AND usage still
    falling at day 21. If both hold, stop the fix, protect the eng goodwill for a
    winnable account, and manage this to a soft landing.
  goodNote: >
    Names a root cause and labels its confidence, staffs three moves that fit the
    stated capacity, defines recovery in one measurable line, and says in advance
    what would make you walk away.
  bad: |
    We can absolutely turn Meridian around. Here is the plan: schedule a QBR to
    re-engage stakeholders, loop in our leadership to show commitment, build a
    custom success roadmap, and deliver a value-realization deck. We will get
    engineering to prioritize their requests and demonstrate the ROI they are
    missing. With the right proactive outreach and a renewed focus on the
    relationship, we can rebuild engagement and secure the renewal.
  badFlaws:
    - kind: over-promising
      note: 'Commits engineering to "prioritize their requests" and a "custom success roadmap" when the stated capacity was one fix and no custom work; it promises what it cannot staff.'
    - kind: no-next-step
      note: 'Not one action has an owner or a date, so nobody actually does anything Monday; it is a list of nouns, not a plan.'
    - kind: generic-filler
      note: '"Proactive outreach and a renewed focus on the relationship" is the platitude a manager has read a hundred times; it does no recovery work.'
    - kind: missing-context
      note: 'Ignores the 60-day clock and offers no kill-criteria, so a doomed save could burn the scarce eng goodwill for weeks.'
guardrails:
  whenNotToUse:
    - Do not run a save play on an account that has already signed a cancellation; that is theater, and the team can smell it.
    - Not a substitute for the direct conversation with the customer about what actually went wrong; a plan built on a guess just fails faster.
  responsibleUse:
    - The model cannot commit your colleagues' time. Confirm every named owner agreed before the plan leaves your desk.
    - A save play is a hypothesis under pressure. The account team owns the call to keep investing or let go, not the model.
  humanReview: true
modelNotes:
  recommendedModel: Claude Sonnet for most saves, Opus for a flagship account where the readout goes to leadership.
  temperature: 0.3 (low, you want a disciplined plan, not optimism)
  settings:
    - 'Reject any output where a move lacks an owner or a date. That constraint is the whole value; an ownerless plan is a wish list.'
    - 'Make it state kill-criteria every time, so a doomed save gets cut early instead of quietly draining your quarter.'
---

A save play is not a promise to win, it is a disciplined bet with a stop rule.
The plays that work name a root cause, staff two or three real moves against the
capacity you actually have, and say in advance what would make you walk away.

# Bonus · 0450 Crew multi-agent workflow

The crew defines a controlled handoff among four roles. It does not auto-send customer messages or place orders.

## Handoff
1. Researcher receives inspection notes and open questions; returns sourced part candidates, observed condition and uncertainty.
2. Quote Writer uses only owner-approved supplier and labour figures; returns an itemized estimate and missing inputs.
3. Checker reviews arithmetic, links, fitment evidence, scope, dates, unsupported claims and privacy. It returns pass or revise with reasons.
4. Delivery prepares a WhatsApp/email draft and internal job record only after checker pass and owner approval.

Every handoff uses handoff-schema.json with jobId, stage, facts, sources, unknowns, decisionsNeeded and nextOwner. Assumptions must never become facts.

## Stop conditions
Stop and return to the owner if inspection is incomplete, safety is unresolved, fitment is uncertain, prices are missing, totals do not reconcile, customer approval is absent or an irreversible action is proposed. The owner approves quotes, schedules work and sends final messages.

See agent-prompts.md for role instructions.

# Day 4 · Quote Skill and connectors

The Skill file defines how to turn inspection notes into the 0450 three-part quote. The Quote Builder page formats figures entered by the owner and can print/save a PDF.

## Manual flow
1. Complete inspection notes and owner decisions.
2. Confirm supplier fitment and actual parts costs.
3. Enter approved parts, labour/paint, 0450 fee, any inspection credit, tax (where applicable) and payment stages.
4. Review the internal missing-information checklist from SKILL.md.
5. Print the draft for owner review. Send only after approval.

## Connector flow to configure later
- Google Sheets: write the quote/job record after the owner approves it.
- Gmail: create a draft email from the approved quote.
- Google Calendar: create an inspection/work event only after the customer confirms the slot.

No Google connection is configured in this repository. Do not put OAuth tokens in code or the public site. Select credentials in the connector or n8n instance when ready.

# Day 7 · 0450 Parts Hunter\n\nOpen [Parts Hunter workspace](index.html) in a browser to add requests, open model-specific search links, record source evidence and export a daily report. Requests remain in local browser storage until cleared or exported.

Parts Hunter is a daily research assistant for hard-to-source requests. It keeps a tracker, creates model-specific search tasks, records candidate sources and prepares a digest for the owner.

## Request tracker
Import parts-requests.csv into a private Google Sheet. Use one row per part. Status values: open, checking, found, no-lead, ordered. Add vendor URLs you trust; the agent must never order parts or contact sellers.

## Daily run
1. Confirm make, model, year, engine/frame details and original/reproduction preference.
2. Search the exact part phrase and part number, prioritizing manufacturer catalogs, established suppliers and known dismantlers.
3. Record URL, seller, fitment statement, condition, price/currency, shipping, evidence date and confidence.
4. Flag conflicts and missing fitment details. A search snippet is not proof.
5. Draft the daily digest. The owner verifies every source and fitment claim before replying.

agent-prompt.md contains the research guardrails and report format. The repo does not run a scheduled browser or send reports until a search provider, spreadsheet and notification account are selected and connected.

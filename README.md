# 0450 Garage · AI Challenge Builds

A set of practical tools for 0450 Garage, a classic car and motorcycle restoration and spare-parts sourcing business. The goal is one owner-reviewed workflow:

**Enquiry → vehicle brief → inspection → quote → parts sourcing → confirmed work → handover**

The official Garage site and brand are in [0450garage-restoration](https://github.com/dharmatejav-lab/0450garage-restoration). These tools use its cream (#F4E9E3) and espresso (#331C10) palette, line-art logo, Bebas Neue headings and Outfit body text.

## Roadmap and build status

| Day | Build | Status |
|---|---|---|
| 0 | [Restoration Advisor](day-0-restoration-advisor/) — one-question interview and inspection-ready brief | Built; customer-facing brand pass prepared |
| 1 | [Parts Finder](day-1-parts-finder/) — symptom and vehicle input matched against the Garage's 41-part catalog; prepares a WhatsApp enquiry | MVP built; matching is a transparent rules-based shortlist, not diagnosis or live stock |
| 2 | [Lead Desk](day-2-lead-desk/) — enquiry prompt, Garage knowledge file and Gmail/n8n workflow | Challenge build already present; configure accounts and labels locally |
| 3 | [Restoration Visualiser](day-3-restoration-visualiser/) — photo reference, image prompt, reel storyboard and voice-over draft | MVP built; image generation itself uses a separately connected image tool |
| 4 | [Quote Skill and Builder](day-4-quote-skill/) — quote-writing guardrails and printable three-part estimate | MVP built; Sheets, Gmail and Calendar connectors require account setup |
| 5 | [Polish and release checklist](day-5-polish/release-checklist.md) | Checklist prepared; complete it before customer launch |
| 6 | [Lead Pipeline](day-6-lead-pipeline/) — webhook validation and Google Sheets intake workflow | Inactive n8n starter prepared; credentials and confirmed-slot process required |
| 7 | [Parts Hunter](day-7-parts-hunter/) — local sourcing workspace, request tracker and research prompt | Local research workspace built; automatic scheduled search needs a provider and account |
| Bonus | [0450 Crew](bonus-0450-crew/) — researcher, quote writer, checker and delivery handoffs | Workflow design and prompt pack prepared; no autonomous sends or orders |

These are reviewable starting builds. External accounts are not connected in this repository, so the n8n, Calendar, Gmail, image generation and scheduled web research steps are not live. No customer messages are sent and no parts are ordered by these starters.

## Vercel deployments

The customer-facing and owner-only browser tools are deployed from the review branch. The Garage homepage is a separate project.

| Tool | URL | Access |
|---|---|---|
| Garage homepage | https://0450garage-restoration.vercel.app | Public; confirm the marked business details before customer use |
| Restoration Advisor | https://day-0-restoration-advisor-f87vpfjyk-dharmatejav-lab.vercel.app | Public preview; chat needs `ANTHROPIC_API_KEY` |
| Parts Finder | https://0450garage-parts-finder.vercel.app | Public |
| Restoration Visualiser | https://0450garage-restoration-visualiser.vercel.app | Public; creates prompts/storyboards, not image renders |
| Quote Builder | https://0450garage-quote-builder.vercel.app | Vercel team sign-in required |
| Parts Hunter | https://0450garage-parts-hunter.vercel.app | Vercel team sign-in required |

Quote Builder and Parts Hunter are owner tools and have Vercel Authentication enabled. Keep them off any future custom domain unless a separate access control is added. Day 2, Day 5, Day 6 and Bonus are prompt, checklist or workflow files rather than standalone web apps; Gmail, Sheets, Calendar, n8n, image generation and scheduled research still need account setup.

## Build plan

### Day 0 · Restoration Advisor
Keep the existing CoStar interview flow. Present it as a Garage customer tool, keep the brand consistent and make the final brief easy to take to an inspection. Confirm the Garage's town, service terms and price-related wording before launch. **Current output:** existing advisor app with the customer-facing header prepared in this branch.

### Day 1 · Parts Finder
Use the same 41-part catalog as the Garage website. Ask for vehicle type, make/model/year and symptom; return a small likely-parts shortlist with typical sourcing route. Explain that the list is not a diagnosis or live availability. Prepare a WhatsApp message containing the customer's vehicle and symptom so 0450 can confirm fitment and price. **Current output:** branded single-page MVP with simple, inspectable symptom-to-category rules and a confirmation link.

### Day 2 · Lead Desk
Use the existing enquiry prompt and knowledge file for restoration and parts leads. Keep generated replies as drafts; add real contact/price facts to the knowledge file only after confirming them. Import the workflow into the owner's n8n instance, choose the business Gmail and labels, run the sample enquiries and review drafts before enabling. **Current output:** existing prompt and workflow exports; local account configuration remains.

### Day 3 · Restoration Visualiser
Let the owner/customer upload a reference photo, pick a restoration direction and list features to preserve. Create a copyable image-generation brief and a short before/after reel/voice-over draft. Treat renders as concepts, preserve the original vehicle identity and require human approval. **Current output:** branded local photo preview and prompt/storyboard builder; connect a chosen image model for actual renders.

### Day 4 · Quote Skill
Turn inspection notes and confirmed supplier/labour figures into three visible sections: parts at cost, labour/paint and 0450 fee. Keep unknowns marked “To confirm”; do not invent prices, dates, availability, tax or warranty. Print a customer estimate and an internal missing-items checklist. **Current output:** quote-writing Skill and browser quote builder; the owner enters and checks figures. Sheets/Gmail/Calendar are integration steps after account connection.

### Day 5 · Polish, fix and write up
Review each page on mobile and desktop; confirm contact and service details; review accessibility, privacy, source links, WhatsApp prefill, empty states and all safety/price wording. Keep automations inactive until credentials, tests and a human review path are in place. Record version, limitations and the next review date in the [release checklist](day-5-polish/release-checklist.md).

### Day 6 · Lead Pipeline
Accept an enquiry through a private server-side webhook, validate it, and add it to a private Google Sheet. The owner checks the calendar and confirms the inspection slot before creating an event or messaging the customer. **Current output:** inactive n8n webhook/Sheets starter plus sample payload. Calendar and customer confirmation are intentionally left for configuration after the real account and slot-confirmation path are selected.

### Day 7 · Parts Hunter
Track one row per open sourcing request. Confirm exact vehicle identifiers, search model-specific queries, record source URL/fitment/condition/price/date/confidence, and prepare a daily owner-reviewed digest. Never contact vendors, place orders or share customer contact details. **Current output:** browser workspace with local save/export, Google search links, evidence fields, tracker template and research prompt. Scheduled source checks require a selected provider and credential.

### Bonus · 0450 Crew
Pass structured facts between a Researcher, Quote Writer, Checker and Delivery role. The Checker returns pass/revise and the owner approves before any customer message, calendar booking or order. **Current output:** handoff schema and role prompts; this is a controlled workflow design, not autonomous agents connected to customer systems.

## Run the apps

Day 0 requires Node 24 and an Anthropic API key:

```bash
cd day-0-restoration-advisor
npm install
cp .env.example .env
# Add ANTHROPIC_API_KEY to .env
npm start
```

Day 1 and Day 3 are static pages and can be opened in a browser. Day 4's Quote Builder is a static page; use Print / Save PDF. The local pages reference the official public logo and Google Fonts.

## Setup and release notes

- Never commit API keys, OAuth tokens, customer photos or private enquiry data.
- Set API spend limits before sharing any AI-backed page.
- The catalog availability labels are typical sourcing routes, not live inventory.
- Keep workflows inactive until credentials and test data are configured in your own n8n instance.
- Confirm the real town, inspection fee, payment schedule, warranty and service details in the Garage site before sending estimates.
- Use the [Day 5 checklist](day-5-polish/release-checklist.md) before a customer launch.

# Day 2 · 0450 Lead Desk

**Sessions:** Agentic AI (Vaibhav Sisinty) and AI automations with n8n (7-Day AI Challenge, 29 Nov 2026)

Every 0450 Garage job starts with an enquiry, and most enquiries say too little: "how much to restore my bike?". Day 2 turns that first reply into a system with two parts:

1. **Activity 4, the Enquiry Desk bot** (a Custom GPT or Gemini Gem). Paste in any WhatsApp, Instagram or email enquiry and get a send-ready reply that asks for the one or two things still missing, plus a lead card to file.
2. **Activity 5, the Lead Desk automation** (n8n). New Gmail message → AI sorts it into five buckets → customer enquiries get labelled and a reply is **saved as a draft** in the same thread, ready for me to check and send.

| File | What it is |
|---|---|
| [`gem-prompt.md`](gem-prompt.md) | The bot's instructions in the workbook's markdown structure: Role, Objective, Context, Instructions, Notes. Paste it into the GPT or Gem builder. |
| [`knowledge/0450-garage-knowledge.md`](knowledge/0450-garage-knowledge.md) | The knowledge file to upload. It is the bot's only source of facts about 0450. Fill in the `[ ]` items. |
| [`test-inputs.md`](test-inputs.md) | Three test enquiries (easy, vague, edge case) and what a pass looks like. |
| [`n8n/0450-lead-desk.json`](n8n/0450-lead-desk.json) | The n8n workflow, exported from the live, published version. Import it with **Import from file**. Replies are signed `0450garage` only, with no personal name. |
| [`n8n/0450-lead-desk-error-alert.json`](n8n/0450-lead-desk-error-alert.json) | The error workflow. If a Lead Desk run fails, it emails an alert with the failed step, the error and a link to the run. **Set your own alert address after import** (see setup step 7). |

## What Day 2 taught, and where it is here

| Session idea | In this build |
|---|---|
| **Agentic AI = brain + briefing + tools + SOPs + memory + routine** | Brain: the model. Briefing: `gem-prompt.md`. Tools: Gmail. SOP: the five-step 0450 process in the knowledge file. Routine: the Gmail trigger polling every minute. |
| **A bot is only as good as its instructions** (Role, Objective, Context, Instructions, Notes) | `gem-prompt.md` follows the structure exactly, with real guardrails in the Notes. |
| **Every automation is trigger → logic → action** | Trigger: Gmail message received. Logic: the AI text classifier. Actions: label, write reply, save draft, archive. |
| **Map it on paper before opening n8n** | The block diagram below. |
| **Draft, don't auto-send** | The workflow never sends an email. Every reply waits in Drafts for me. |
| **Connect the work inbox, not the one tied to your money** | The setup note in the workflow says to use the 0450 business inbox only. |

## The workflow on paper

```
Gmail: new message (every minute)
        │
        ▼
AI classifier (GPT-4.1 mini via OpenRouter): from + subject + body
        │
        ├── Restoration enquiry ─┐
        ├── Parts request ───────┴─► label "0450 Lead" ─► AI writes reply ─► save as draft in thread
        ├── Existing job update ───► label "0450 Jobs" (no reply, I handle it)
        ├── Promotion / newsletter ► archive (out of the inbox, not deleted)
        └── Other ─────────────────► no action
```

![The Lead Desk workflow in n8n](n8n/canvas.png)

I changed two things from the live demo on purpose: promotions are **archived, not deleted** (reversible if the AI gets one wrong), and replies are **drafts, not sends**.

## Set up the n8n workflow

1. Run n8n locally (`npx n8n`, then open http://localhost:5678) or use n8n cloud.
2. **Workflows → Import from file →** `n8n/0450-lead-desk.json`.
3. Add credentials: **Gmail** (the 0450 business inbox) on the trigger and the four Gmail nodes, and **OpenRouter** on both model nodes. Any other chat model node works too.
4. In Gmail, create two labels: `0450 Lead` and `0450 Jobs`. Pick them in the *Label: 0450 Lead* and *Label: 0450 Jobs* nodes.
5. Send yourself a test enquiry from [`test-inputs.md`](test-inputs.md), click **Fetch test event** on the trigger, and run node by node.
6. When the drafts look right, **Publish**. Local n8n only runs while the laptop is on.
7. **Failure alerts:** import `n8n/0450-lead-desk-error-alert.json`, add the Gmail credential to *Email failure alert*, and replace `YOUR_ALERT_EMAIL@example.com` in its **To** field with your own address. Use a personal inbox, not the 0450 business inbox, so the Lead Desk does not classify its own alerts. Publish it, then in the Lead Desk go to **Settings → Error workflow** and pick *0450 Lead Desk - Error alert*.

The exported files still hold my Gmail label IDs and credential names. After import, re-pick the labels in the two label nodes and select your own credentials.

## Build the bot (Activity 4)

**Gemini Gem (free):** gemini.google.com → Gems → Create → paste `gem-prompt.md` into the instructions → add the knowledge file → test → Save.

**Custom GPT (paid ChatGPT):** Explore GPTs → + Create → Configure → paste the config below → upload the knowledge file → test in Preview → Publish (Only me or Anyone with the link).

---

## My workbook answers

### Worksheet 0 · My bot idea
- **Repetitive task:** replying to every new 0450 Garage enquiry and collecting the details I need before an inspection.
- **Who uses it:** me (the founder) first. Later, whoever helps me answer WhatsApp.
- **A good output looks like:** a WhatsApp-ready reply under 80 words that asks only what's missing and ends with one next step, plus a lead card I can file.
- **Knowledge it needs:** the 0450 process, restoration levels, quote structure, parts labels and the questions to ask (`knowledge/0450-garage-knowledge.md`).

### Worksheet 1 · Sanity check of the prompt
- [x] Role names a clear identity, expertise and voice: the 0450 Enquiry Desk, a calm local mechanic.
- [x] Objective is one outcome: a send-ready reply that moves the customer towards a booked inspection.
- [x] Instructions are concrete steps I could follow myself: classify, find what's missing, write the reply, fill the lead card.
- [x] Notes contain real guardrails: no fixed prices, dates or availability; no invented facts; no legal or RC advice; nothing is sent without me.

### Worksheet 2 · Custom GPT config
- **Name:** 0450 Enquiry Desk
- **Description:** Turns any 0450 Garage enquiry into a WhatsApp-ready reply and a lead card.
- **Knowledge files:** `0450-garage-knowledge.md`
- **Conversation starters:**
  1. "Customer on WhatsApp: hi, how much to restore my old Yezdi?"
  2. "Email: need a clutch plate for a 2004 Splendor, original if possible."
  3. "Instagram DM: can you paint my car matte black by Sunday?"
  4. "Turn this enquiry into a lead card only."

### Worksheet 3 · Gem quick capture
- **Gem name:** 0450 Enquiry Desk
- **Platform:** Gemini Gem (free) first; the same prompt works unchanged as a Custom GPT.

### Worksheet 4 · Iteration log
Run the three tests in [`test-inputs.md`](test-inputs.md) and record each one here.

| Test input | What was wrong | Prompt section I changed |
|---|---|---|
| Easy: Yezdi restoration enquiry | | |
| Vague: "how much for bike restore" | | |
| Edge: matte black paint by Sunday, wants a fixed price | | |

### Worksheet 5 · My next bot
- **Bot:** 0450 Quote Writer
- **Role:** a careful restoration estimator for 0450 Garage
- **Objective:** turn my inspection notes into the three-part quote (parts at cost + labour + 0450 fee) for the customer to approve
- **Build by:** 1 Dec 2026 (Day 4, MCP and skills)

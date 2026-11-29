# 0450 Garage × 7-Day AI Challenge

One build a day for the GrowthSchool **7-Day AI Challenge** (27 Nov – 5 Dec 2026). Each day's session becomes a working tool for **0450 Garage**, my classic car and bike restoration and spare-parts business. Over the week the tools add up to one AI-assisted workflow: **lead → brief → inspection → quote → parts → handover**.

Related repo: [0450garage-restoration](https://github.com/dharmatejav-lab/0450garage-restoration), the business's landing site with the parts catalogue and WhatsApp enquiry forms.

## The 7-day roadmap

| Day | Session | 0450 Garage build | Status |
|---|---|---|---|
| **0** · 27 Nov | Gen AI Foundations: how LLMs work, prompting, system prompts | **[Restoration Advisor](day-0-restoration-advisor/)**: a chat advisor driven by a CoStar system prompt that interviews the customer one question at a time and writes an inspection-ready restoration brief. It also has a bad-vs-CoStar prompt lab and a token meter. | ✅ Built |
| **1** · 28 Nov | Workflows, vibe coding, product building | **Parts Finder**: the customer describes a symptom ("bike won't idle") and gets the likely parts, matched against the 41-part catalogue, plus a research chain that drafts sourcing options. | Planned |
| **2** · 29 Nov | Agentic AI, Custom GPTs and n8n automations | **[Lead Desk](day-2-lead-desk/)**: an Enquiry Desk bot (Custom GPT or Gemini Gem, Role/Objective/Context/Instructions/Notes prompt plus a knowledge file) that turns any enquiry into a WhatsApp-ready reply and a lead card, and an n8n workflow that sorts the Gmail inbox and saves AI replies to enquiries as drafts. | ✅ Built |
| **3** · 30 Nov | Image, audio and video | **Restoration Visualiser**: upload a photo of the vehicle and get an AI "after restoration" render, plus a before/after reel script and voice-over for Instagram. | Planned |
| **4** · 1 Dec | MCP and skills | **0450 Quote skill**: a Claude skill that turns an inspection note into the three-part quote (parts at cost + labour + 0450 fee). Connectors log it to Sheets, draft the email in Gmail and book the inspection in Calendar. | Planned |
| 5 · 2 Dec | Break and live Q&A | Polish, fix and write up. | |
| **6** · 3 Dec | Automating workflows (n8n) | **Lead pipeline**: WhatsApp or form lead → Google Sheet → inspection slot on Calendar → confirmation message, built one node at a time. | Planned |
| **7** · 4 Dec | Build your agent | **Parts Hunter agent**: remembers open part requests, checks sources on a schedule and sends a daily report. | Planned |
| Bonus · 5 Dec | Multi-agent systems | **0450 crew**: researcher, quote writer, checker and delivery agents wired into one system. | Planned |

## Run Day 0

```bash
cd day-0-restoration-advisor
npm install
cp .env.example .env   # then put your Anthropic API key in .env
npm start              # http://localhost:4500
```

Needs Node 22+. The API key stays on the server and is never sent to the browser.

To deploy on Vercel, see [day-0-restoration-advisor/README.md](day-0-restoration-advisor/README.md#deploy-on-vercel).

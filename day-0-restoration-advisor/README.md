# Day 0 · 0450 Restoration Advisor

**Session:** Foundations of Generative AI (7-Day AI Challenge, 27 Nov 2026)

A customer messages "I want to restore my old bike, how much?" An AI with no context can only guess. This advisor asks one question at a time (vehicle, condition, goal, original parts to keep, budget, timeline, town), then writes a restoration brief that is ready for the on-site inspection:

- the recommended level (Revive / Refresh / Full Restore / Custom Build)
- a work list with the parts likely needed and their availability (Local / Wholesale / On order / Rare hunt)
- what to check at the inspection
- a rough budget band, clearly marked as an estimate
- the next step: book the inspection on WhatsApp

## What Day 0 taught, and where it is in the code

| Session idea | In this project |
|---|---|
| **AI is a context engine, not a search engine.** Without context it assumes. | **Prompt lab** tab: the same message goes to a bare prompt and to the CoStar prompt, side by side. |
| **System prompt vs user prompt** (the Iron Man analogy) | [`prompts.mjs`](prompts.mjs): one fixed system prompt for every customer; each customer's messages are the user prompts. |
| **The CoStar framework**: Context, Objective, Steps, Tools/format, Audience, Reflection | The system prompt follows CoStar, including a **Reflection** check before the final brief. |
| **"Ask me one question at a time"** (the fitness-coach demo and the coffee-shop analogy) | Step 1 of the prompt. |
| **Tokenization and cost**: you pay per token | **Token meter** tab: counts tokens with Claude's tokenizer (`countTokens`). The chat shows tokens and cost for every turn. |
| **Boundaries come from the system prompt** | The advisor politely declines anything that isn't about restoration. |

## Files

```
public/index.html  The UI in the 0450 brand: chat, prompt lab, token meter
api/chat.mjs       POST /api/chat    one advisor turn   (Vercel function)
api/tokens.mjs     POST /api/tokens  token count + cost (Vercel function)
api/config.mjs     GET  /api/config  model + prompts    (Vercel function)
lib/advisor.mjs    Shared logic: Claude calls, input limits, rate limit, errors
prompts.mjs        The CoStar system prompt and the "bad prompt" baseline
scripts/dev-server.mjs  Local dev server that runs the same api/ handlers
vercel.json        Serves public/ as static files; 60 s function timeout
```

## Run locally

```bash
npm install
cp .env.example .env   # add ANTHROPIC_API_KEY
npm start              # http://localhost:4500
```

## Deploy on Vercel

1. In Vercel: **Add New → Project → Import** `dharmatejav-lab/0450garage-ai-challenge`.
2. **Root Directory:** `day-0-restoration-advisor`. Framework preset: **Other**. Leave the build settings empty.
3. **Environment Variables:** add `ANTHROPIC_API_KEY` with your key.
4. Click **Deploy**. After that, every push to `main` redeploys automatically.

**Protect your key.** The link is public and every chat is billed to your API key. The app caps message length, conversation length and reply length, and rate-limits each visitor. The only hard limit is a **monthly spend limit** on the key's workspace in the Anthropic Console, so set one before you share the link.

The model is Claude Opus 5.5 at low effort, which is quick and cheap for chat. If a request is declined, the server-side fallback setting retries it automatically on a fallback model.

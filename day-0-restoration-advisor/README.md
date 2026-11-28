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
server.mjs        Node server: /api/chat, /api/tokens; serves public/
prompts.mjs       The CoStar system prompt and the "bad prompt" baseline
public/index.html The UI in the 0450 brand: chat, prompt lab, token meter
```

## Run

```bash
npm install
cp .env.example .env   # add ANTHROPIC_API_KEY
npm start              # http://localhost:4500
```

The model is Claude Opus 5.5 at low effort, which is quick and cheap for chat. If a request is declined, the server-side fallback setting retries it automatically on a fallback model.

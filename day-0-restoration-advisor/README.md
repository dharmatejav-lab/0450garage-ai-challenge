# Day 0 · 0450 Restoration Advisor

The Garage customer page asks one question at a time about the vehicle, condition, goal, original parts to keep, budget and timeline, then prepares an inspection-ready brief. The brief includes a recommended level, likely work and parts to check, inspection questions, a rough budget band marked as an estimate, and a WhatsApp next step.

The customer view uses the official Garage logo, cream/espresso colors and Bebas Neue/Outfit type. The challenge-only Prompt Lab and Token Meter are hidden from the customer interface. The CoStar prompt, model boundary and input limits remain in the server code.

## Files
- public/index.html — branded customer interface and WhatsApp CTA
- api/chat.mjs — advisor turn endpoint
- api/tokens.mjs — token counting endpoint
- api/config.mjs — model and prompt configuration
- lib/advisor.mjs — Claude calls, input limits, rate limiting and errors
- prompts.mjs — CoStar system prompt and baseline prompt
- scripts/dev-server.mjs — local server using the same handlers
- vercel.json — static app and serverless API routes

## Run locally
```bash
npm install
cp .env.example .env
# Add ANTHROPIC_API_KEY to .env
npm start
```
Open http://localhost:4500. Requires the Node version declared in package.json.

## Deploy
Import the repository into Vercel and set the root directory to day-0-restoration-advisor. Add ANTHROPIC_API_KEY as an environment variable. Set a monthly spend cap before sharing the public link: each chat uses the configured API key.

## Customer-facing limits
- Budget bands are early estimates, not quotes.
- Fitment, current stock, exact price and restoration scope require owner confirmation.
- The customer view sends chat text to the configured server-side model. Do not paste sensitive personal information.
- The WhatsApp button opens a draft; it does not send without the customer's action.

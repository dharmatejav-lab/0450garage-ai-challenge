# Day 0 post (LinkedIn)

Challenge checklist: ✅ concept in my own words · ✅ practical task · ✅ prompt + output/screenshot · ✅ what I hope to build · ✅ @growthschoolio · ✅ #GrowthSchool #7DayAIChallenge · ✅ first comment

Tagging: on LinkedIn, type "@" and pick each person from the dropdown, or the tag won't link.
Replace [SPEAKER] with the Day 0 speaker(s) once confirmed.

---

## Option A (recommended): the customer question that started it

"I want to restore my old bike. How much will it cost?"

Almost every enquiry at 0450 Garage starts with that question. It can't be answered honestly without ten more questions.

Day 0 of the 7-Day AI Challenge with @growthschoolio taught me why AI tools struggle with it too.

An AI is a context engine, not a search engine. It turns my words into tokens, works out which parts matter most, then predicts the reply one token at a time. Give it no context and it doesn't say "I don't know". It assumes, and the answer comes out generic.

So I tried an experiment.

I sent the exact same customer question to the same model twice.

With a bare prompt ("You are a helpful assistant"), it [DESCRIBE WHAT YOUR PROMPT LAB SCREENSHOT SHOWS, e.g. "listed generic price ranges for a bike it knew nothing about"].

With a system prompt written using the CoStar framework (context, objective, steps, format, audience, reflection), it replied:

"The cost depends a lot on the bike and its condition, so I'll ask a few quick questions, one at a time, and then give you a rough estimate. Which bike is it?"

Then it asked about the condition, budget and town, one question at a time, and wrote a restoration brief: the recommended level, the parts likely needed, where each part can be sourced, and a budget range marked as an estimate until inspection.

Same model. The only change was the context I gave it.

I turned it into a small live app for my garage. Screenshot attached.

Over the next 7 days I'll turn each session into one tool for 0450 Garage: a parts finder, a lead desk, a before/after visualiser, a quote-writing skill, an automated lead pipeline and a parts-hunting agent.

Thanks [SPEAKER] for a packed first session.

If you run a small business: which question do your customers ask that can't be answered without ten more?

#GrowthSchool #7DayAIChallenge #BuildInPublic #GenerativeAI #ClaudeAI

---

## Option B: what I learned, then what I built

Day 0 of the 7-Day AI Challenge, and I already have a working app.

The idea that stuck with me from @growthschoolio's Foundations of Generative AI session: AI is a context engine, not a search engine.

Google matches your keywords. A language model reads your whole prompt, decides what matters, and predicts an answer. When you leave out the context, it fills the gap with assumptions.

My use case is 0450 Garage, my classic car and bike restoration service. Customers message "how much to restore my bike?", and a good answer needs the model, year, condition, budget and location first.

So I wrote one system prompt using the CoStar framework and built a restoration advisor around it:
→ it asks one question at a time, like a good mechanic would
→ it recommends a restoration level and lists the parts likely needed
→ it shows where each part can come from: a local shop, a wholesaler, an order, or a rare hunt
→ it gives a budget range and says clearly that the inspection confirms it

The prompt I tested: "I want to restore my old bike. How much will it cost?"
Its first reply: "Which bike is it? Please share the make, model and year."

That's the right first move, and it's the one a bare prompt skips.

This week I'll add a parts finder, a database, image generation, a Claude skill, an n8n pipeline and an agent. One build a day, all public.

Thanks [SPEAKER] for the session.

What's one question you'd want an AI to ask before it answers you?

#GrowthSchool #7DayAIChallenge #BuildInPublic #GenerativeAI #ClaudeAI

---

## Comments (post these yourself, right after publishing)

**First comment (required, paste exactly):**

Want to join the 7-Day AI Challenge?
Sign up here: https://go.getowl.ai/7day

**Second comment (your links; links in the post body reduce reach):**

Try the live app: https://day-0-restoration-advisor.vercel.app
Code (open source): https://github.com/dharmatejav-lab/0450garage-ai-challenge

---

## Image
Screenshot of the Prompt lab tab: "Run both" with the prompt above, showing both answers side by side.

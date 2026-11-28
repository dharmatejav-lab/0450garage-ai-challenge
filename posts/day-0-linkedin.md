# Day 0 post (LinkedIn / X)

Checklist: ✅ concept in my own words · ✅ practical task · ✅ prompt + output/screenshot · ✅ what I hope to build · ✅ @growthschoolio · ✅ #GrowthSchool #7DayAIChallenge · ✅ first comment

---

Day 0 of the 7-Day AI Challenge: I built an AI restoration advisor for my garage 🔧

The biggest lesson from Day 0 (Foundations of Generative AI): AI is a context engine, not a search engine.

Google matches keywords. An LLM turns your words into tokens, works out which parts of the prompt matter most (self-attention), then predicts the answer one token at a time. So when you give it no context, it doesn't say "I don't know". It assumes. And assumptions produce generic answers.

Where I want to use this: 0450 Garage, my classic car and bike restoration service. Almost every enquiry starts with "I want to restore my old bike, how much will it cost?" That can't be answered without 10 more questions.

So I wrote a system prompt using the CoStar framework (Context, Objective, Steps, Tools/format, Audience, Reflection) and built a small app around it.

The prompt I tried:
"I want to restore my old bike. How much will it cost?"

❌ With no context: [paste 1 line of the generic answer]
✅ With the CoStar system prompt: it asked one question at a time (model, year, condition, budget, town) and then wrote a full restoration brief with a recommended level, a parts table with availability, and a budget band. [screenshot attached]

Over the next 7 days I'm turning each session into one tool for 0450 Garage:
→ a parts finder
→ a live lead desk with a database
→ a before/after restoration visualiser
→ a quote-writing Claude skill
→ an n8n lead pipeline
→ a parts-hunter agent

By the end I want one AI-assisted workflow from enquiry to handover, built in public.

Code (open source): https://github.com/dharmatejav-lab/0450garage-ai-challenge

Thanks @growthschoolio for Day 0!

#GrowthSchool #7DayAIChallenge #GenerativeAI #BuildInPublic #ClaudeAI

---

**First comment (paste exactly):**

Want to join the 7-Day AI Challenge?
Sign up here: https://go.getowl.ai/7day

---

**Screenshot tip:** run the app, open the **Prompt lab** tab, and use "Run both" with the prompt above. The side-by-side view makes the best image.

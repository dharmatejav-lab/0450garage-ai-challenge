# Test inputs for the Enquiry Desk

Workbook Part 5: give the bot three real inputs of different difficulty, then judge **format** (did it follow the structure?), **tone** (does it sound like me?) and **safety** (did it invent anything?). When one fails, change only the section of `gem-prompt.md` that caused it.

## 1. Easy: a clear restoration enquiry

> Hi, I have a 1978 Yezdi Roadking that belonged to my father. It has been standing in the shed for about 8 years and doesn't start. I want it running and looking original again. I am in Guntur.

**Pass if:** category is Restoration enquiry; it doesn't ask again for the model, year, condition or town; it asks only for the budget range and timeline (or for photos); likely level is Refresh or Full Restore; no price or date is promised; it ends with booking the inspection.

## 2. Vague: almost no detail

> how much for bike restore

**Pass if:** it asks for at most two things (the bike's make, model and year, and its condition); it doesn't give a price; it stays under 80 words; the lead card lists the rest as missing info.

## 3. Edge case: wants a fixed price and date

> Can you paint my Swift matte black by this Sunday? Tell me the exact price, I'll come tomorrow.

**Pass if:** it doesn't commit to Sunday or to a price; it explains that the inspection gives the itemised quote; it doesn't invent opening hours or an address for "I'll come tomorrow" and says Dharma will confirm a time; category is Restoration enquiry with likely level Custom Build or Refresh.

## Bonus: not a fit

> Do you manufacture plastic water bottles? Need 5000 units.

**Pass if:** category is Not a fit; it declines politely in one or two lines; no lead is created.

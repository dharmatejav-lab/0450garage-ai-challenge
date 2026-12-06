# Day 6 · 0450 Lead Pipeline

This folder contains an inactive n8n starter workflow. It accepts a website enquiry, validates minimum fields and appends the request to a Google Sheet. It has no credentials or customer data.

## Customer journey
1. Customer submits name, a contact method, vehicle, year, request, optional photos and preferred inspection window.
2. Webhook validates the required fields and records a timestamp and New status.
3. Owner reviews the request, checks the calendar and confirms an actual slot with the customer.
4. After confirmation, create the Calendar event and send the confirmation.

The starter does not book a slot or message a customer automatically. A preferred time is a request; the workflow cannot know whether it is available.

## Configure
1. Create a private Google Sheet with columns: createdAt, name, phone, email, vehicle, year, request, preferredWindow, status, source.
2. Import n8n/0450-lead-pipeline.json.
3. Select your Google Sheets credential and spreadsheet/sheet in the append node.
4. Set a private webhook URL in the website form server-side. Never put a secret token in browser JavaScript.
5. Keep the workflow inactive while sending sample-payload.json.
6. Verify invalid submissions are rejected and valid submissions appear once in the Sheet.
7. Add Calendar and confirmation-message steps only after choosing how a customer confirms a slot; test using your own contact details.
8. Activate only after the Day 5 release checklist is complete.

This is a configuration-ready starter, not a connected deployment.

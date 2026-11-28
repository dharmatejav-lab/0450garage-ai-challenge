// Shared logic for the advisor. Used by the Vercel functions in api/ and by
// the local dev server (server.mjs). Each handler takes the parsed JSON body
// and returns { status, body }.

import Anthropic from "@anthropic-ai/sdk";
import { PROMPTS } from "../prompts.mjs";

export const MODEL = "claude-opus-5-5";
const PRICE_PER_MTOK = { input: 4, output: 20 }; // USD, Claude Opus 5.5

// Limits, because the live link is public and every call is billed to your key.
const LIMITS = {
  maxMessages: 30,          // turns per conversation
  maxMessageChars: 2000,    // per customer message
  maxTokenTextChars: 5000,  // token meter input
  maxOutputTokens: 2500,    // per reply
  requestsPerMinute: 15,    // per IP, per server instance (best effort)
};

let client;
const getClient = () => (client ??= new Anthropic()); // reads ANTHROPIC_API_KEY

const costUsd = (inTok, outTok) =>
  (inTok * PRICE_PER_MTOK.input + outTok * PRICE_PER_MTOK.output) / 1_000_000;

const fail = (status, error) => ({ status, body: { error } });

// Best-effort rate limit. Serverless instances don't share memory, so this
// slows down casual abuse; the hard cap is the spend limit on your API key.
const hits = new Map();
export function rateLimited(ip = "unknown") {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > LIMITS.requestsPerMinute;
}

function validMessages(messages) {
  if (!Array.isArray(messages) || messages.length === 0) return "messages must be a non-empty list.";
  if (messages.length > LIMITS.maxMessages) return "This conversation is too long. Start a new one.";
  for (const [i, m] of messages.entries()) {
    if (!m || typeof m.content !== "string") return "Each message needs text content.";
    if (m.role !== (i % 2 === 0 ? "user" : "assistant")) return "Messages must alternate user / assistant, starting with user.";
    if (m.content.length > LIMITS.maxMessageChars) return `Keep each message under ${LIMITS.maxMessageChars} characters.`;
  }
  return null;
}

export async function chat({ mode = "costar", messages } = {}) {
  const prompt = PROMPTS[mode];
  if (!prompt) return fail(400, "Unknown mode.");
  const problem = validMessages(messages);
  if (problem) return fail(400, problem);

  const response = await getClient().beta.messages.create({
    model: MODEL,
    max_tokens: LIMITS.maxOutputTokens,
    system: prompt.system,
    messages: messages.map(({ role, content }) => ({ role, content })),
    output_config: { effort: "low" }, // chat: fast and cheap is fine
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default", // if a request is declined, the API retries on a fallback model
  });

  if (response.stop_reason === "refusal") {
    return { status: 200, body: { text: "Sorry, I can't help with that one. Ask me about your vehicle's restoration instead.", usage: null } };
  }
  const text = response.content.filter((b) => b.type === "text").map((b) => b.text).join("\n").trim();
  const { input_tokens, output_tokens } = response.usage;
  return { status: 200, body: { text, usage: { input_tokens, output_tokens, cost_usd: costUsd(input_tokens, output_tokens) } } };
}

export async function countTokens({ text = "" } = {}) {
  if (typeof text !== "string") return fail(400, "text must be a string.");
  if (text.length > LIMITS.maxTokenTextChars) return fail(400, `Keep the text under ${LIMITS.maxTokenTextChars} characters.`);
  const { input_tokens } = await getClient().messages.countTokens({
    model: MODEL,
    messages: [{ role: "user", content: text || " " }],
  });
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return { status: 200, body: { words, tokens: input_tokens, input_cost_usd: costUsd(input_tokens, 0) } };
}

export function config() {
  return { status: 200, body: { model: MODEL, prompts: PROMPTS } };
}

export function errorResponse(err) {
  console.error(err);
  if (/authentication method/i.test(err?.message)) return fail(500, "The server has no API key. Set ANTHROPIC_API_KEY (in .env locally, or in Vercel's Environment Variables) and redeploy.");
  if (err instanceof Anthropic.AuthenticationError) return fail(500, "The server's API key is invalid.");
  if (err instanceof Anthropic.RateLimitError) return fail(429, "Too many requests right now. Wait a moment and try again.");
  if (err instanceof Anthropic.BadRequestError) return fail(400, `Bad request: ${err.message}`);
  if (err instanceof Anthropic.APIError) return fail(502, `Claude API error ${err.status}. Try again.`);
  if (err instanceof SyntaxError) return fail(400, "Request body was not valid JSON.");
  return fail(500, "Something went wrong.");
}

// Runs a handler for a Web-standard Request (Vercel functions).
export async function handle(request, handler) {
  try {
    const ip = (request.headers.get("x-forwarded-for") || "").split(",")[0].trim();
    if (rateLimited(ip)) return Response.json({ error: "Slow down a little: too many requests in a minute." }, { status: 429 });
    const body = request.method === "POST" ? await request.json() : {};
    const { status, body: out } = await handler(body);
    return Response.json(out, { status });
  } catch (err) {
    const { status, body } = errorResponse(err);
    return Response.json(body, { status });
  }
}

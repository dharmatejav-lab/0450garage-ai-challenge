// 0450 Garage Restoration Advisor: Day 0 of the 7-Day AI Challenge.
// A tiny Node server that keeps the API key on the server (never in the browser)
// and exposes two endpoints:
//   POST /api/chat    -> one turn of the advisor chat (system prompt + history)
//   POST /api/tokens  -> token count and cost for a piece of text (Day 0: tokenization)

import http from "node:http";
import { readFile } from "node:fs/promises";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import Anthropic from "@anthropic-ai/sdk";
import { PROMPTS } from "./prompts.mjs";

const MODEL = "claude-opus-5-5";
const PRICE_PER_MTOK = { input: 4, output: 20 }; // USD, Claude Opus 5.5
const PORT = Number(process.env.PORT) || 4500;
const PUBLIC_DIR = join(fileURLToPath(new URL(".", import.meta.url)), "public");

const client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment

const costUsd = (inTok, outTok) =>
  (inTok * PRICE_PER_MTOK.input + outTok * PRICE_PER_MTOK.output) / 1_000_000;

async function chat({ mode = "costar", messages = [] }) {
  const prompt = PROMPTS[mode] ?? PROMPTS.costar;
  const response = await client.beta.messages.create({
    model: MODEL,
    max_tokens: 4000,
    system: prompt.system,
    messages,
    output_config: { effort: "low" }, // chat: fast and cheap is fine
    betas: ["server-side-fallback-2026-07-01"],
    fallbacks: "default", // if a request is declined, the API retries on a fallback model
  });

  if (response.stop_reason === "refusal") {
    return { text: "Sorry, I can't help with that one. Ask me about your vehicle's restoration instead.", usage: null };
  }
  const text = response.content
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n")
    .trim();
  const { input_tokens, output_tokens } = response.usage;
  return {
    text,
    usage: { input_tokens, output_tokens, cost_usd: costUsd(input_tokens, output_tokens) },
  };
}

async function countTokens({ text = "" }) {
  const { input_tokens } = await client.messages.countTokens({
    model: MODEL,
    messages: [{ role: "user", content: text || " " }],
  });
  const words = text.trim() ? text.trim().split(/\s+/).length : 0;
  return { words, tokens: input_tokens, input_cost_usd: costUsd(input_tokens, 0) };
}

function errorMessage(err) {
  if (err instanceof Anthropic.AuthenticationError) return [401, "API key missing or invalid. Put ANTHROPIC_API_KEY in .env and restart."];
  if (err instanceof Anthropic.RateLimitError) return [429, "Rate limited. Wait a moment and try again."];
  if (err instanceof Anthropic.BadRequestError) return [400, `Bad request: ${err.message}`];
  if (err instanceof Anthropic.APIError) return [502, `Claude API error ${err.status}: ${err.message}`];
  if (/authentication method/i.test(err?.message)) return [401, "No API key found. Copy .env.example to .env, add your ANTHROPIC_API_KEY and restart."];
  if (err instanceof SyntaxError) return [400, "Request body was not valid JSON."];
  return [500, err?.message || "Unknown error"];
}

const MIME = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".png": "image/png", ".svg": "image/svg+xml" };

async function readJson(req) {
  let body = "";
  for await (const chunk of req) {
    body += chunk;
    if (body.length > 200_000) throw new Error("Body too large");
  }
  return JSON.parse(body || "{}");
}

function send(res, status, data) {
  res.writeHead(status, { "content-type": "application/json" });
  res.end(JSON.stringify(data));
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.method === "POST" && req.url === "/api/chat") return send(res, 200, await chat(await readJson(req)));
    if (req.method === "POST" && req.url === "/api/tokens") return send(res, 200, await countTokens(await readJson(req)));
    if (req.method === "GET" && req.url === "/api/config") {
      return send(res, 200, { model: MODEL, prompts: Object.fromEntries(Object.entries(PROMPTS).map(([k, v]) => [k, v])) });
    }
    if (req.method === "GET") {
      const path = normalize(req.url.split("?")[0] === "/" ? "/index.html" : req.url.split("?")[0]);
      const file = join(PUBLIC_DIR, path);
      if (!file.startsWith(PUBLIC_DIR)) return send(res, 403, { error: "Forbidden" });
      const data = await readFile(file).catch(() => null);
      if (!data) return send(res, 404, { error: "Not found" });
      res.writeHead(200, { "content-type": MIME[extname(file)] || "application/octet-stream" });
      return res.end(data);
    }
    send(res, 405, { error: "Method not allowed" });
  } catch (err) {
    const [status, error] = errorMessage(err);
    console.error(error);
    send(res, status, { error });
  }
});

server.listen(PORT, () => {
  console.log(`0450 Restoration Advisor running at http://localhost:${PORT}`);
  if (!process.env.ANTHROPIC_API_KEY) console.warn("Warning: ANTHROPIC_API_KEY is not set. Copy .env.example to .env and add your key.");
});

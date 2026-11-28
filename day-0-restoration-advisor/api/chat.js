import { chat, handle } from "../lib/advisor.js";

export function POST(request) {
  return handle(request, chat);
}

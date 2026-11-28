import { buildSystemPrompt } from "@/lib/siteContext";

export type ChatMessage = { role: "user" | "assistant"; content: string };

/** Only the last few turns go to the model, to keep requests small. */
const HISTORY_LIMIT = 10;

/**
 * Streams a DeepSeek reply via the same-origin /api/chat proxy
 * (the Vercel Function in api/chat.ts in production, the Vite proxy in dev). Calls onToken per chunk.
 */
export async function streamChat(
  history: ChatMessage[],
  onToken: (text: string) => void,
  signal: AbortSignal,
): Promise<void> {
  const res = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    signal,
    body: JSON.stringify({
      model: "deepseek-chat",
      stream: true,
      max_tokens: 600,
      temperature: 0.3,
      messages: [
        { role: "system", content: buildSystemPrompt() },
        ...history.slice(-HISTORY_LIMIT),
      ],
    }),
  });

  if (!res.ok || !res.body) {
    if (res.status === 429) {
      throw new Error("Too many questions at once. Try again in a minute.");
    }
    throw new Error("The assistant is unavailable right now.");
  }

  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";

  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });

    // Server-sent events: one "data: {...}" per line.
    const lines = buffer.split("\n");
    buffer = lines.pop() ?? "";
    for (const line of lines) {
      const data = line.trim();
      if (!data.startsWith("data:")) continue;
      const payload = data.slice(5).trim();
      if (payload === "[DONE]") return;
      try {
        const json = JSON.parse(payload) as {
          choices?: { delta?: { content?: string } }[];
        };
        const token = json.choices?.[0]?.delta?.content;
        if (token) onToken(token);
      } catch {
        // Ignore keep-alive or partial lines.
      }
    }
  }
}

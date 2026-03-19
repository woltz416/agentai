import Anthropic from "@anthropic-ai/sdk";

export const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

export const MODEL = "claude-opus-4-6";

/** Stream Claude's response as a plain-text ReadableStream for Next.js route handlers. */
export async function streamText(
  params: Omit<Anthropic.MessageCreateParamsNonStreaming, "stream">
): Promise<Response> {
  let sdkStream;
  try {
    sdkStream = await anthropic.messages.create({ ...params, stream: true });
  } catch (err) {
    const message = err instanceof Error ? err.message : "API error";
    return new Response(message, { status: 500, headers: { "Content-Type": "text/plain" } });
  }

  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const event of sdkStream) {
          if (
            event.type === "content_block_delta" &&
            event.delta.type === "text_delta"
          ) {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

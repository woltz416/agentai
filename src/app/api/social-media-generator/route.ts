import { MODEL, anthropic } from "@/lib/anthropic";

export async function POST(req: Request) {
  const { postType, address, price, highlights, platform, includeHashtags, includeEmojis } =
    await req.json();

  const hashtagNote = includeHashtags
    ? "Include 6–10 relevant real estate hashtags at the end."
    : "Do not include any hashtags.";
  const emojiNote = includeEmojis
    ? "Use emojis naturally and sparingly throughout."
    : "Do not use any emojis.";

  const buildPrompt = (platformName: string) => `You are a real estate social media expert. Write a ${platformName} post for a real estate agent.

Post Type: ${postType}
Property Address: ${address || "Not specified"}
Price: ${price ? `$${price}` : "Not specified"}
Key Details / Highlights: ${highlights || "None provided"}

${platformName === "Facebook" ? "Write a Facebook post that is 2–4 short paragraphs. Conversational and community-focused. Include a call to action." : "Write an Instagram caption. Start with a strong first line (hook). Use line breaks for readability. 150–250 words. Include a call to action and mention 'link in bio'."}

${emojiNote}
${hashtagNote}

Write only the post content — no commentary, no labels, no platform name prefix.`;

  const needsBoth = platform === "both";

  if (!needsBoth) {
    const platformName = platform === "facebook" ? "Facebook" : "Instagram";
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          // Send a platform marker first so the client knows which block this is
          controller.enqueue(encoder.encode(`__PLATFORM:${platformName}__\n`));
          const stream = anthropic.messages.stream({
            model: MODEL,
            max_tokens: 1024,
            messages: [{ role: "user", content: buildPrompt(platformName) }],
          });
          for await (const event of stream) {
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              controller.enqueue(encoder.encode(event.delta.text));
            }
          }
        } catch (err) {
          controller.error(err);
        } finally {
          controller.close();
        }
      },
    });
    return new Response(readable, {
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }

  // Both platforms: generate in parallel and stream results separated by a delimiter
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        const [fbResult, igResult] = await Promise.all([
          anthropic.messages.create({
            model: MODEL,
            max_tokens: 1024,
            messages: [{ role: "user", content: buildPrompt("Facebook") }],
          }),
          anthropic.messages.create({
            model: MODEL,
            max_tokens: 1024,
            messages: [{ role: "user", content: buildPrompt("Instagram") }],
          }),
        ]);

        const fbText =
          fbResult.content.find((b) => b.type === "text")?.text ?? "";
        const igText =
          igResult.content.find((b) => b.type === "text")?.text ?? "";

        controller.enqueue(
          encoder.encode(`__PLATFORM:Facebook__\n${fbText}\n__PLATFORM:Instagram__\n${igText}`)
        );
      } catch (err) {
        controller.error(err);
      } finally {
        controller.close();
      }
    },
  });

  return new Response(readable, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

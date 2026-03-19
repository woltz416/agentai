import { MODEL, streamText } from "@/lib/anthropic";

export async function POST(req: Request) {
  const { leadName, leadInterest, lastContact, context, outputType, tone } =
    await req.json();

  const isText = outputType === "Text Message";

  const prompt = `You are an expert real estate agent communication specialist. Write a ${isText ? "text message" : "follow-up email"} for a real estate agent to send to a lead.

Lead Information:
- Name: ${leadName || "Not specified"}
- What they're looking for: ${leadInterest || "Not specified"}
- Last contact date: ${lastContact || "Not specified"}
- Additional context: ${context || "None"}
- Tone: ${tone}

${
  isText
    ? `Write a brief, natural text message (under 160 characters if possible, max 320 characters). Include the agent's name as [Your Name] and phone as [Your Phone]. No subject line needed. Keep it warm, personal, and include a clear next step.`
    : `Write a professional follow-up email. Include:
- Subject line (on the first line, prefixed with "Subject: ")
- A blank line after the subject
- A personalized greeting
- A brief, warm body (3–4 short paragraphs max)
- A clear call to action
- A professional sign-off with placeholders [Your Name], [Your Phone], [Your Email]
Tone: ${tone}. Keep it concise — agents are busy and so are leads.`
}

Write only the ${isText ? "text message" : "email"} — no commentary, no labels.`;

  return streamText({
    model: MODEL,
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });
}

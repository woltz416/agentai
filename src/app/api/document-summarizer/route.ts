import { MODEL, streamText } from "@/lib/anthropic";

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const docType = formData.get("docType") as string;

  if (!file) {
    return new Response("No file provided", { status: 400 });
  }

  const bytes = await file.arrayBuffer();
  const base64 = Buffer.from(bytes).toString("base64");

  return streamText({
    model: MODEL,
    max_tokens: 2048,
    messages: [
      {
        role: "user",
        content: [
          {
            type: "document",
            source: {
              type: "base64",
              media_type: "application/pdf",
              data: base64,
            },
          },
          {
            type: "text",
            text: `You are a real estate document specialist. Summarize this ${docType} in plain English for a real estate agent.

Your summary must include these sections (use these exact headings):

KEY TERMS
- List the most important dates, prices, deadlines, and numbers as bullet points

CONTINGENCIES
- List each contingency and its key requirements/deadlines

RESPONSIBILITIES
- Bullet points of what each party (buyer/seller/agent) must do

⚠️ ITEMS TO WATCH
- Flag anything unusual, time-sensitive, or potentially problematic

Keep each section concise. Use plain English — no legal jargon. End with this disclaimer on its own line:
"This is an AI-generated summary. Always consult your attorney before acting on contract terms."`,
          },
        ],
      },
    ],
  });
}

import { MODEL, streamText } from "@/lib/anthropic";

export async function POST(req: Request) {
const { address, price, bedrooms, bathrooms, sqft, propertyType, highlights, tone } =
    await req.json();

  const prompt = `You are an expert real estate copywriter. Write a compelling MLS listing description for the following property.

Property Details:
- Address: ${address || "Not specified"}
- List Price: ${price ? `$${price}` : "Not specified"}
- Property Type: ${propertyType}
- Bedrooms: ${bedrooms || "Not specified"}
- Bathrooms: ${bathrooms || "Not specified"}
- Square Footage: ${sqft || "Not specified"} sq ft
- Key Highlights: ${highlights || "None provided"}
- Tone: ${tone}

Write a professional, engaging listing description that:
1. Opens with a strong hook
2. Highlights the best features naturally
3. Paints a picture of the lifestyle the home offers
4. Ends with a clear call to action
5. Is 150–250 words
6. Matches the requested tone: ${tone}

Write only the listing description — no commentary, no labels, no headings.`;

  return streamText({
    model: MODEL,
    max_tokens: 1024,
    messages: [{ role: "user", content: prompt }],
  });
}

import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { input } = await req.json();
    if (!input?.trim()) {
      return NextResponse.json({ error: "Input is required" }, { status: 400 });
    }

    const OpenAI = (await import("openai")).default;
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.DEEPSEEK_API_KEY,
    });

    const response = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are an expert Franchise Business consultant.\n\nInclude: 1) Executive Summary 2) Business Concept & Value Proposition 3) Market Analysis 4) Unit Economics: startup cost breakdown, revenue model and pricing, monthly operating expenses, break-even timeline, projected ROI per unit (Year 1, 2, 3), franchisee ROI analysis 5) Franchisee Support & Training Plan 6) Brand Standards Overview 7) Operations Manual Outline 8) Marketing & Launch Plan 9) Competitive Differentiation 10) Risk Analysis.\n\nUse industry benchmarks. Be specific with numbers." },
        { role: "user", content: `Generate franchise business plan:\n\n${input}` },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const result = response.choices[0]?.message?.content || "No result generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Generation failed" }, { status: 500 });
  }
}

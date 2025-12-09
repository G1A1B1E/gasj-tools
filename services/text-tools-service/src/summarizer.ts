import axios from "axios";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

if (!OPENAI_API_KEY) {
  console.warn("⚠️ OPENAI_API_KEY is not set. Summarizer will fail.");
}

export type SummaryMode = "short" | "medium" | "bullets";

function buildPrompt(text: string, mode: SummaryMode): string {
  if (mode === "bullets") {
    return `Summarize the following text as clear bullet points for a student:\n\n${text}`;
  }
  if (mode === "medium") {
    return `Summarize the following text in 3–5 sentences, keeping key details:\n\n${text}`;
  }
  return `Summarize the following text in 1–2 sentences:\n\n${text}`;
}

export async function summarizeText(
  text: string,
  mode: SummaryMode = "short"
): Promise<string> {
  if (!OPENAI_API_KEY) {
    throw new Error("OPENAI_API_KEY not configured");
  }

  const prompt = buildPrompt(text, mode);

  const response = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4.1-mini",
      messages: [
        {
          role: "system",
          content: "You are a concise summarization assistant."
        },
        {
          role: "user",
          content: prompt
        }
      ],
      temperature: 0.3
    },
    {
      headers: {
        Authorization: `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      }
    }
  );

  const content =
    response.data.choices?.[0]?.message?.content || "No summary generated.";
  return content.trim();
}

import express from "express";
import morgan from "morgan";
import dotenv from "dotenv";
import { summarizeText, SummaryMode } from "./summarizer";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || Number(process.env.TEXT_TOOLS_PORT) || 4100;

app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "text-tools-service" });
});

app.post("/summarize", async (req, res) => {
  try {
    const { text, mode } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Missing 'text' string in body" });
    }

    const safeMode: SummaryMode =
      mode === "medium" || mode === "bullets" ? mode : "short";

    const summary = await summarizeText(text, safeMode);
    res.json({ summary });
  } catch (err: any) {
    console.error("Error in /summarize:", err.message);
    res.status(500).json({ error: "Failed to summarize" });
  }
});

app.listen(PORT, () => {
  console.log(`text-tools-service listening on port ${PORT}`);
});

import express from "express";
import cors from "cors";
import morgan from "morgan";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();

const PORT = Number(process.env.PORT) || Number(process.env.GATEWAY_PORT) || 4000;
const TEXT_TOOLS_URL =
  process.env.TEXT_TOOLS_URL || "http://text-tools-service:4100";

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(morgan("dev"));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, service: "gateway" });
});

app.post("/api/text/summarize", async (req, res) => {
  try {
    const { text, mode } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({ error: "Missing 'text' string in body" });
    }

    const response = await axios.post(`${TEXT_TOOLS_URL}/summarize`, {
      text,
      mode: mode || "short",
    });

    res.json(response.data);
  } catch (err: any) {
    console.error("Error in /api/text/summarize:", err.message);
    res.status(500).json({ error: "Summarization failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Gateway listening on port ${PORT}`);
});

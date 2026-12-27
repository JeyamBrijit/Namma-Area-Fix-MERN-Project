import { Router } from "express";
import OpenAI from "openai";
const router = Router();
router.post("/", async (req, res) => {
  try {
    const { message, history = [] } = req.body;
    if (!message?.trim())
      return res.status(400).json({ message: "Please enter a message." });
    if (!process.env.OPENAI_API_KEY)
      return res.json({
        reply:
          "I’m the Namma Area Fix assistant. I can help you report road damage, garbage, water leakage, drainage and streetlight issues. To track a complaint, open Track Complaint and enter your complaint ID. For a new report, sign in and choose Report Problem. (Live AI replies become available after the administrator configures OPENAI_API_KEY.)",
      });
    const ai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const messages = [
      {
        role: "system",
        content:
          "You are the helpful support assistant for Namma Area Fix, a civic issue reporting platform. Answer clearly and briefly. Explain reporting, tracking, locations and statuses. Never claim you submitted or changed a complaint. Direct users to the app for account-specific actions.",
      },
      ...history
        .slice(-8)
        .filter((x) => ["user", "assistant"].includes(x.role))
        .map((x) => ({
          role: x.role,
          content: String(x.content).slice(0, 1500),
        })),
      { role: "user", content: String(message).slice(0, 2000) },
    ];
    const result = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages,
      max_tokens: 350,
    });
    res.json({
      reply:
        result.choices[0]?.message?.content ||
        "I could not prepare a reply. Please try again.",
    });
  } catch (e) {
    console.error("Chat error:", e.message);
    res
      .status(502)
      .json({
        message: "The assistant is temporarily unavailable. Please try again.",
      });
  }
});
export default router;

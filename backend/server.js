import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import axios from "axios";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" })); // increased limit for image base64

// Helper: safely extract a readable string from a Groq/axios error
function extractErrorMessage(error) {
  const groqError = error.response?.data;
  console.error("Groq error:", JSON.stringify(groqError) || error.message);

  if (groqError?.error?.message) return groqError.error.message;
  if (typeof groqError === "string") return groqError;
  return error.message || "Unknown server error";
}

// Text-based math/geometry Q&A using Groq (Llama 3.3 70B - fast + free tier)
app.post("/ask", async (req, res) => {
  try {
    const { question } = req.body;

    if (!question || !question.trim()) {
      return res.status(400).json({ error: "Question is required." });
    }

    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "system",
            content:
              "You are a helpful math and geometry tutor. Explain step by step, and always show the final numeric answer clearly.",
          },
          {
            role: "user",
            content: question,
          },
        ],
        temperature: 0.3,
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json",
        },
      }
    );

    res.json({
      answer: response.data.choices[0].message.content,
    });
  } catch (error) {
    res.status(500).json({ error: extractErrorMessage(error) });
  }
});

// Image-based math/geometry solving using Google Gemini's vision model.
// Expects: { image: "data:image/png;base64,....", question: "optional text" }
app.post("/ask-image", async (req, res) => {
  try {
    const { image, question } = req.body;

    if (!image) {
      return res.status(400).json({ error: "Image is required." });
    }

    const userPrompt =
      question && question.trim()
        ? question
        : "Solve the math or geometry problem shown in this image. Explain step by step and give the final answer clearly.";

    // image comes in as "data:image/png;base64,AAAA..." - split off the
    // mime type and the raw base64 payload, since Gemini wants them separate.
    const match = image.match(/^data:(.+);base64,(.+)$/);
    if (!match) {
      return res.status(400).json({ error: "Invalid image format." });
    }
    const mimeType = match[1];
    const base64Data = match[2];

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              { text: userPrompt },
              {
                inline_data: {
                  mime_type: mimeType,
                  data: base64Data,
                },
              },
            ],
          },
        ],
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      }
    );

    const answer =
      response.data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "No answer returned.";

    res.json({ answer });
  } catch (error) {
    res.status(500).json({ error: extractErrorMessage(error) });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000 (Groq wired)");
});
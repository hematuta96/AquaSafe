
import express from "express";
import multer from "multer";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors({
  origin: (origin, callback) => {
    if (!origin) {
      return callback(null, true);
    }

    const allowed =
      origin === "http://localhost:5173" ||
      origin === "https://aqua-safe-two.vercel.app" ||
      (origin.startsWith("https://aqua-safe-") &&
       origin.endsWith(".vercel.app"));

    if (allowed) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
}));
const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
});

const apiKey = process.env.GEMINI_API_KEY;

if (!apiKey) {
  console.error("GEMINI_API_KEY is missing from .env");
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey });

app.get("/api/health", (req, res) => {
  res.json({ status: "AquaSafe AI server is running" });
});

app.post("/api/analyze", upload.single("image"), async (req, res) => {
  try {
    const file = req.file;
    const scanType = req.body.scanType;

    if (!file) {
      return res.status(400).json({
        error: "Please upload an image.",
      });
    }

    if (!["water", "ph"].includes(scanType)) {
      return res.status(400).json({
        error: "Invalid scan type.",
      });
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.mimetype)) {
      return res.status(400).json({
        error: "Only JPG, PNG and WEBP images are supported.",
      });
    }

    const prompt =
      scanType === "water"
        ? `You are the visual water appearance assistant for AquaSafe AI.

Examine the uploaded photograph.

Describe:
1. Visible colour.
2. Visible clarity or cloudiness.
3. Any visible particles, sediment, foam or unusual appearance.
4. Possible visual concerns.
5. Practical next steps for the user.

Be cautious. A photograph cannot reveal invisible bacteria, viruses, dissolved chemicals, heavy metals or actual potability.

Do not declare water safe or unsafe based only on appearance.
Clearly state that laboratory testing is needed to verify drinking-water safety.
If the image is unclear or does not show water, say so.`
        : `You are the pH indicator-strip image assistant for AquaSafe AI.

Examine the uploaded pH test strip photograph.

Describe:
1. Whether a pH indicator strip is clearly visible.
2. The visible colour of the indicator area.
3. Whether the colour chart is visible.
4. Whether an approximate pH interpretation is possible.

Only estimate a pH value if the strip and its matching manufacturer's colour chart are both clearly visible and can be compared reliably.

If the chart is missing, lighting is poor, or the image is unclear, explain that a reliable pH estimate cannot be made.

Do not invent a numerical pH value.
Explain that the result is approximate and should be confirmed with a proper test.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [
        {
          inlineData: {
            data: file.buffer.toString("base64"),
            mimeType: file.mimetype,
          },
        },
        prompt,
      ],
    });

    res.json({
      result: response.text || "The AI could not generate an analysis.",
    });

  } catch (error) {
    console.error("Gemini analysis error:", error);

    res.status(500).json({
      error: "Unable to analyse the image. Please try again.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`AquaSafe AI server running at http://localhost:${PORT}`);
});

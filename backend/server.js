require("dotenv").config();

const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

const OPENROUTER_API_KEY =
  process.env.OPENROUTER_API_KEY;

app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  const { brand, platform, tone } =
    req.body;

  const prompt = `
Generate a social media post for:

Brand: ${brand}
Platform: ${platform}
Tone: ${tone}

Also include hashtags.
`;

  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization:
            `Bearer ${OPENROUTER_API_KEY}`,
          "Content-Type":
            "application/json",
        },
      }
    );

    res.json({
      content:
        response.data.choices[0].message.content,
    });
  } catch (error) {
    console.log(error.response?.data);

    res.status(500).json({
      error: "AI generation failed",
    });
  }
});

app.listen(5000, () => {
  console.log(
    "Server running on port 5000"
  );
});
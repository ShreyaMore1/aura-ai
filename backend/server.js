const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/generate", async (req, res) => {
  const { brand, platform, tone } = req.body;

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
            "Bearer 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",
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
    console.log(error.response.data);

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
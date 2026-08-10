// Vercel Serverless Function
// Gemini API key is read ONLY from the server environment variable.
// Never put the key in index.html or commit it to GitHub.

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { image, mimeType, prompt } = req.body || {};

    if (!image || !mimeType || !prompt) {
      return res.status(400).json({ error: "Image, mimeType and prompt are required." });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is not configured on the server."
      });
    }

    const url =
      "https://generativelanguage.googleapis.com/v1/models/gemini-3.6-flash:generateContent";

    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey
      },
      body: JSON.stringify({
        contents: [{
          role: "user",
          parts: [
            {
              inline_data: {
                mime_type: mimeType,
                data: image
              }
            },
            { text: prompt }
          ]
        }],
        generationConfig: {
          responseMimeType: "application/json"
        }
      })
    });

    const text = await response.text();

    if (!response.ok) {
      return res.status(response.status).send(text);
    }

    return res.status(200).send(text);
  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Server-side Gemini request failed."
    });
  }
}

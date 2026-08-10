# Precision Agri-Vision

AI-powered crop disease detection using Gemini Vision.

## Security

The Gemini API key is **not** stored in `index.html`.
The browser calls `/api/analyze`, and the server reads `GEMINI_API_KEY`
from an environment variable.

## Deploy

Deploy this project to Vercel and add this environment variable:

`GEMINI_API_KEY`

Do not commit `.env` or any real API key to GitHub.

## Local development

Create `.env.local`:

```text
GEMINI_API_KEY=your_real_key
```

Then run with Vercel's local development environment.

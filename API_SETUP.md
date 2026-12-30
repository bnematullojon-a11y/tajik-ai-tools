# OpenAI API setup (backend required)

The AI translator tab is a **frontend scaffold only**. It does not call OpenAI yet. The GitHub Pages site is static HTML, so it cannot safely hold an OpenAI API key or run a private server endpoint.

## Recommended architecture

Browser (GitHub Pages) → HTTPS serverless function → OpenAI API.

Use a serverless platform such as Cloudflare Workers, Vercel Functions, or Netlify Functions. Keep the API key in that platform's encrypted secret/environment-variable store (for example, `OPENAI_API_KEY`). Never commit the key, paste it into `app.js`, put it in `config.js`, or expose it in browser requests.

## Required backend contract

The frontend is prepared to send a JSON POST request to a configured HTTPS endpoint:

```json
{
  "text": "Салом, аҳволатон чӣ хел?",
  "sourceLanguage": "Tajik",
  "targetLanguage": "Russian"
}
```

The endpoint should return:

```json
{
  "translation": "Здравствуйте, как ваши дела?"
}
```

For automatic detection, `sourceLanguage` is `auto`. The backend must validate input, enforce a sensible maximum text length, rate-limit requests, handle errors without exposing secrets, and call the OpenAI API using a server-side key. Choose an available model on the server; do not trust a model name supplied by the browser.

## Before enabling it publicly

1. Create and deploy the serverless endpoint.
2. Add the OpenAI API key as a secret in the hosting provider's dashboard.
3. Restrict CORS to `https://bnematullojon-a11y.github.io` (and your local development origin if needed).
4. Add rate limits and abuse protection to prevent unexpected API charges.
5. Set the endpoint URL in the `TRANSLATE_API_URL` constant near the bottom of `app.js`.
6. Test Tajik Cyrillic, punctuation, long paragraphs, language direction, and error handling with fluent Tajik speakers.

## Privacy and quality

Do not log submitted text or include it in analytics by default. Tell users clearly that text is sent to an external AI service once the backend is active. AI translations can be wrong, especially for dialects, idioms, names, and specialist terms; show a review warning and do not present output as certified translation.

## Current status

The translator interface is visible, but translation requests are intentionally not sent anywhere until a backend URL is configured. No API key is needed to preview the interface.

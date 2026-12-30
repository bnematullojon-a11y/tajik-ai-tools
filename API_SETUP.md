# Connect the AI translator with Cloudflare Workers

The website stays on GitHub Pages. A Cloudflare Worker calls the OpenAI Responses API, so the OpenAI key is never sent to the browser or stored in this repository.

## 1. Create the Worker

1. Sign in to [Cloudflare Dashboard](https://dash.cloudflare.com/).
2. Open **Workers & Pages**.
3. Choose **Create** → **Worker** (or **Create application** → **Start with Hello World**, depending on the dashboard).
4. Name it `tajik-ai-tools-api`.
5. Create the Worker.

## 2. Deploy this repository's Worker code

The Worker source is in `worker/index.js`; its Wrangler configuration is `worker/wrangler.toml`.

The easiest path if you use a computer with Node.js:

```bash
git clone https://github.com/bnematullojon-a11y/tajik-ai-tools.git
cd tajik-ai-tools/worker
npx wrangler login
npx wrangler secret put OPENAI_API_KEY
npx wrangler deploy
```

When prompted for `OPENAI_API_KEY`, paste your OpenAI API key into the terminal prompt. Do not paste it into GitHub, this chat, a source file, or a public issue. Wrangler uploads the value as an encrypted Worker secret. Cloudflare documents this secret workflow here: https://developers.cloudflare.com/workers/configuration/environment-variables/

If you prefer the Cloudflare dashboard editor, copy the full contents of `worker/index.js` into the Worker editor, save and deploy, then open **Settings → Variables and Secrets → Add → Secret**. Set the name to `OPENAI_API_KEY`, paste the key into the secret value field, and deploy again. Do not add it as a plain text variable.

## 3. Connect the website

After deployment, Cloudflare shows a Worker URL similar to:

`https://tajik-ai-tools-api.YOUR-SUBDOMAIN.workers.dev`

Edit `app.js` in GitHub and replace the placeholder in `TRANSLATE_API_URL` with the full endpoint URL ending in `/translate`, for example:

`https://tajik-ai-tools-api.YOUR-SUBDOMAIN.workers.dev/translate`

Commit the change. GitHub Pages will redeploy the site automatically.

## 4. Test

Open https://bnematullojon-a11y.github.io/tajik-ai-tools/ and try a short translation in both directions. The API accepts:
- sourceLanguage: `auto`, `Tajik`, `Russian`, or `English`
- targetLanguage: `Tajik`, `Russian`, or `English`
- text: up to 5,000 characters per request

## Security, privacy, and cost

- The API key belongs only in Cloudflare's encrypted secret store.
- The Worker only accepts requests from the published GitHub Pages origin and localhost development origins.
- Requests are limited to 5,000 characters. This is not a complete abuse-prevention system: before sharing the endpoint widely, configure Cloudflare rate limiting and usage alerts. A public browser app cannot keep its endpoint private.
- Each translation sends the submitted text to OpenAI for processing. Do not send passwords, private records, or sensitive personal information.
- OpenAI API usage is billed separately from a ChatGPT subscription. Set an API budget/usage alert before public launch.
- AI translations can be imperfect. Have fluent Tajik speakers review important translations.

## Troubleshooting

- **503 / service not configured:** add the `OPENAI_API_KEY` Worker secret and redeploy.
- **401 / key rejected:** check the key in Cloudflare and confirm API billing/access is active.
- **429:** check API usage limits/billing or retry later.
- **CORS error:** confirm the request comes from the exact GitHub Pages origin above.
- **Model unavailable:** update `OPENAI_MODEL` in `worker/wrangler.toml` to a model enabled for your OpenAI API project, then redeploy.

This repository contains the backend code and setup instructions. It cannot deploy into your Cloudflare account or create an API key without your account sign-in and approval.

const ALLOWED_ORIGINS = new Set([
  "https://bnematullojon-a11y.github.io",
  "http://localhost:8000",
  "http://127.0.0.1:8000"
]);
const MAX_TEXT_LENGTH = 5000;
const LANGUAGES = new Set(["auto", "Tajik", "Russian", "English"]);

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "Access-Control-Allow-Origin": origin || "null",
      "Vary": "Origin"
    }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    if (!ALLOWED_ORIGINS.has(origin)) {
      return json({ error: "Origin not allowed." }, 403, "null");
    }

    if (request.method === "OPTIONS") {
      return new Response(null, {
        status: 204,
        headers: {
          "Access-Control-Allow-Origin": origin,
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
          "Access-Control-Max-Age": "86400",
          "Vary": "Origin"
        }
      });
    }

    if (new URL(request.url).pathname !== "/translate") {
      return json({ error: "Not found." }, 404, origin);
    }
    if (request.method !== "POST") {
      return json({ error: "Method not allowed." }, 405, origin);
    }
    if (!env.OPENAI_API_KEY) {
      return json({ error: "Translation service is not configured. Add OPENAI_API_KEY as a Worker secret." }, 503, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Request body must be valid JSON." }, 400, origin);
    }

    const text = typeof body.text === "string" ? body.text.trim() : "";
    const sourceLanguage = LANGUAGES.has(body.sourceLanguage) ? body.sourceLanguage : "auto";
    const targetLanguage = ["Tajik", "Russian", "English"].includes(body.targetLanguage) ? body.targetLanguage : null;

    if (!text) return json({ error: "Enter text to translate." }, 400, origin);
    if (text.length > MAX_TEXT_LENGTH) {
      return json({ error: `Text is too long. Maximum length is ${MAX_TEXT_LENGTH} characters.` }, 413, origin);
    }
    if (!targetLanguage) return json({ error: "Choose Tajik, Russian, or English as the target language." }, 400, origin);
    if (sourceLanguage !== "auto" && sourceLanguage === targetLanguage) {
      return json({ error: "Choose two different languages, or use automatic language detection." }, 400, origin);
    }

    const instructions = [
      "You are a careful professional translator specializing in Tajik (тоҷикӣ), Russian, and English.",
      "Translate the user's text from the specified source language into the specified target language.",
      "If source language is auto, identify it before translating.",
      "Preserve meaning, tone, names, numbers, punctuation, paragraph breaks, and formatting.",
      "For Tajik, use standard modern Tajik Cyrillic unless the user explicitly requests another script.",
      "Do not summarize, explain, or add commentary. Return only the translation.",
      "If a phrase is ambiguous, choose the most contextually likely translation without inventing facts."
    ].join(" ");

    let upstream;
    try {
      upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${env.OPENAI_API_KEY}`,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-6.3-astra",
          instructions,
          input: `Source language: ${sourceLanguage}. Target language: ${targetLanguage}.\\n\\nText to translate:\\n${text}`,
          max_output_tokens: 2000
        })
      });
    } catch {
      return json({ error: "Could not reach the AI translation service. Try again later." }, 502, origin);
    }

    const result = await upstream.json().catch(() => ({}));
    if (!upstream.ok) {
      const message = upstream.status === 401 || upstream.status === 403
        ? "The server's OpenAI API key was rejected. Check the Worker secret."
        : upstream.status === 429
          ? "The AI service is busy or its usage limit was reached. Try again later."
          : "The AI translation service returned an error.";
      return json({ error: message }, upstream.status === 429 ? 429 : 502, origin);
    }

    const translation = (result.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text || "")
      .join("\\n")
      .trim();

    if (!translation) return json({ error: "The AI service returned no translation." }, 502, origin);
    return json({ translation }, 200, origin);
  }
};

# Tajik AI Tools

Open-source, offline-first utilities for working with Tajik text.

**Status: early prototype — community review needed.** The project includes a browser-based vocabulary explorer, a Tajik text utility, and an AI translator interface with a Cloudflare Worker backend scaffold. AI translation requires a separately deployed Worker and an OpenAI API key stored as a Cloudflare secret.

## Tools

### Vocabulary explorer
- Search English and Tajik words and phrases in both directions.\n- Switch display direction between English → Tajik, Tajik → English, or both.\n- Includes a growing editorial starter glossary; meanings require fluent-speaker review.
- Filter entries by category.
- Read short examples and editorial notes.
- Vocabulary is stored in JSON and can be reviewed through pull requests.

### Tajik text utility
- Normalize Unicode text to NFC.
- Remove accidental extra whitespace while preserving paragraph breaks.
- Count characters, words, and lines.
- Copy cleaned text.
- All processing happens locally in your browser; text is not uploaded.

**Important:** Unicode normalization is not spelling correction, grammar checking, or translation.

## Run locally

Open `index.html` in a modern browser. If local JSON loading is blocked, run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000. The static frontend needs no build step. The optional AI translation backend requires Cloudflare, Wrangler or the dashboard editor, and an OpenAI API key stored as a Worker secret.

## Quality and contribution

- Validate vocabulary: `node tests/validate-data.mjs`
- GitHub Actions validates data on pushes and pull requests.
- Read [CONTRIBUTING.md](CONTRIBUTING.md), [DATA_POLICY.md](DATA_POLICY.md), and [GOVERNANCE.md](GOVERNANCE.md).
- We especially welcome native Tajik speakers, teachers, linguists, translators, accessibility specialists, and developers.

Do not add unverified entries just to increase the word count. Language contributions should include a source or reviewer context where possible. Do not submit copyrighted or private material.

## Current limitations

- The vocabulary list is a small starter dataset, not a comprehensive dictionary.
- Entries have not yet undergone documented review by multiple native speakers.
- AI translation is not active until the Cloudflare Worker is deployed and configured with an OpenAI API key.
- The text utility is local-only and does not save text to a server.

## Maintainer transparency

This is a new, early-stage repository. It does not yet have established adoption or a track record of community maintenance. The maintainer should accurately report project activity, respond to issues, review contributions, and publish releases as the project matures. Do not claim users, contributors, downloads, or endorsements that have not been verified.

## License

Code is MIT-licensed. See [LICENSE](LICENSE). Vocabulary data provenance and review requirements are documented in [DATA_POLICY.md](DATA_POLICY.md).

# Tajik AI Tools

Open-source, offline-first utilities for working with Tajik text.

**Status: early prototype — community review needed.** The project currently includes a browser-based vocabulary explorer and a Tajik text utility. It has no backend, analytics, user accounts, or external API dependency.

## Tools

### Vocabulary explorer
- Search Tajik Cyrillic, English glosses, and transliteration.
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

Then visit http://localhost:8000. No build step, package installation, account, or API key is required.

## Quality and contribution

- Validate vocabulary: `node tests/validate-data.mjs`
- GitHub Actions validates data on pushes and pull requests.
- Read [CONTRIBUTING.md](CONTRIBUTING.md), [DATA_POLICY.md](DATA_POLICY.md), and [GOVERNANCE.md](GOVERNANCE.md).
- We especially welcome native Tajik speakers, teachers, linguists, translators, accessibility specialists, and developers.

Do not add unverified entries just to increase the word count. Language contributions should include a source or reviewer context where possible. Do not submit copyrighted or private material.

## Current limitations

- The vocabulary list is a small starter dataset, not a comprehensive dictionary.
- Entries have not yet undergone documented review by multiple native speakers.
- No automatic translation, AI model, grammar checker, or speech recognition is included.
- The text utility is local-only and does not save text to a server.

## Maintainer transparency

This is a new, early-stage repository. It does not yet have established adoption or a track record of community maintenance. The maintainer should accurately report project activity, respond to issues, review contributions, and publish releases as the project matures. Do not claim users, contributors, downloads, or endorsements that have not been verified.

## License

Code is MIT-licensed. See [LICENSE](LICENSE). Vocabulary data provenance and review requirements are documented in [DATA_POLICY.md](DATA_POLICY.md).

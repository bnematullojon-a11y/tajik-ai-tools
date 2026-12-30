# Tajik AI Tools

Free, open-source tools and community-maintained language resources for Tajik.

**Status:** Early prototype. The first release is a browser-based Tajik vocabulary explorer. It runs locally and does not send user text to a server.

## Why this project exists

Tajik speakers, learners, educators, translators, and developers need accessible digital resources for the Tajik language. This project aims to build practical, transparent tools and invite the community to improve them.

## First tool: Vocabulary Explorer

- Search Tajik words and English glosses.
- Filter by category.
- View example phrases and notes.
- Runs in a modern browser; no account or API key required.

The included vocabulary is a small illustrative dataset, not an authoritative dictionary. Please help review spelling, definitions, transliteration, and examples with fluent speakers.

## Run locally

Open `index.html` in a browser. If your browser blocks local JSON loading, run:

```bash
python -m http.server 8000
```

Then visit http://localhost:8000.

## Contributing

We welcome contributions from native Tajik speakers, teachers, linguists, translators, accessibility specialists, and developers. Please read [CONTRIBUTING.md](CONTRIBUTING.md). Language contributions should include a source or reviewer context where possible.

## Roadmap

- [x] Publish an initial browser-based prototype.
- [x] Define a documented vocabulary data format.
- [x] Add automated data validation.
- [ ] Review starter vocabulary with native speakers.
- [ ] Add Tajik Cyrillic search normalization and optional transliteration.
- [ ] Publish a versioned release after community review.

## Maintainer note

This repository is new and is not yet an established or widely adopted project. Its maintainer should review contributions, respond to issues, document releases, and build a real community over time. Do not claim adoption or maintenance history the project has not earned.

## License

MIT. See [LICENSE](LICENSE).

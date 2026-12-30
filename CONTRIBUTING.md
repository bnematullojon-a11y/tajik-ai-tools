# Contributing

Thank you for helping improve Tajik-language digital resources.

## Ways to contribute
- Review spelling, meanings, and example phrases.
- Add well-sourced vocabulary entries.
- Improve usability, accessibility, tests, and documentation.
- Report bugs or suggest focused features through GitHub Issues.

## Language-data quality
The starter dataset is illustrative and may contain errors. For each new or corrected entry:
1. Use standard Tajik Cyrillic spelling where applicable.
2. Check meaning and grammar with a reliable reference or fluent speaker.
3. Add a concise example when possible.
4. Explain regional, formal, informal, or context-specific usage.
5. Include a source or reviewer context in the pull request description where available.
6. Do not copy copyrighted dictionaries or submit private information.

## Entry format
Add an object to `data/vocabulary.json` with a unique id and the fields `tajik`, `transliteration`, `english`, `category`, `example`, and `notes`. Categories currently supported: greeting, everyday, people, nature.

## Before a pull request
- Keep changes focused and explain why they help.
- Run `node tests/validate-data.mjs`.
- Test the page at desktop and mobile widths.
- Describe data sources and review status honestly.

A maintainer may request clarification or native-speaker review before merging language changes.
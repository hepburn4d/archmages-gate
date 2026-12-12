# Archmages Gate

A lightweight, mobile-first character-sheet companion based on the supplied Archmages Gate Interactive Character Sheet.

The app is intended to support multiple characters and save changes automatically in the current browser using local storage. Character data stays on that device/browser unless the user exports a backup; local storage does not synchronise between devices.

## Character sheet sections

- Character details: name, origin, background, level, experience
- Appearance: face, skin, hair, speech
- Abilities: STR, DEX, CON, INT, WIS, CHA
- Combat: AC, HP, maximum HP, main hand, off hand, armour
- Inventory: 20 slots
- Reputation: factions scored from -5 to +5
- Conditions & Notes

## Project guidance

- [Agent instructions](AGENTS.md)
- [Product and architecture notes](docs/ARCHITECTURE.md)

Keep the implementation deliberately simple: static HTML, CSS, and JavaScript hosted on GitHub Pages. Do not introduce a framework, backend, analytics, or third-party scripts without an agreed reason.

## Publish with GitHub Pages

1. Open [Pages settings](https://github.com/hepburn4d/archmages-gate/settings/pages).
2. Under **Build and deployment**, set **Source** to **GitHub Actions**.
3. Run the **Deploy static site to GitHub Pages** workflow from the Actions tab if it does not start automatically.

Once the workflow succeeds, the site will be available at <https://hepburn4d.github.io/archmages-gate/>. Future pushes to `main` deploy automatically.

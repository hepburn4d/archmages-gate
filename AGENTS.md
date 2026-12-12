# Archmages Gate — Agent Instructions

## Project purpose
Archmages Gate is a lightweight, mobile-first web app for managing one or more character sheets based on the supplied Archmages Gate Interactive Character Sheet PDF.

Preserve the source sheet's terminology and core sections:
- Character details: name, origin, background, level, experience
- Appearance: face, skin, hair, speech
- Abilities: Strength (STR), Dexterity (DEX), Constitution (CON), Intelligence (INT), Wisdom (WIS), Charisma (CHA)
- Combat: AC, HP, maximum HP, main hand, off hand, armour
- Inventory: 20 numbered slots
- Reputation: factions with a score from -5 to +5
- Conditions & Notes

Do not silently add game rules, derived statistics, or mechanics that are not present in the source sheet or explicitly requested by the user.

## Working principles
1. Read the relevant existing files before changing them. Understand how the current implementation works before editing.
2. Make the smallest coherent change that satisfies the request. Avoid unnecessary rewrites and unrelated refactoring.
3. Preserve existing working behaviour unless the user explicitly asks to change it.
4. Keep the app simple. Prefer vanilla HTML, CSS, and JavaScript; do not add a framework, build system, dependency, backend, or service without a clear need and user agreement.
5. Design mobile-first. Support narrow phone screens, touch interaction, readable text, sensible spacing, and larger tap targets. Ensure the layout also works on desktop.
6. Use accessible semantic HTML, labels for form controls, visible focus states, and sufficient colour contrast.
7. Keep styling consistent with the established Archmages Gate visual identity. Avoid introducing arbitrary competing styles.
8. Keep character data separate from presentation and use a clear, documented data structure.
9. Treat user-entered character data as private. Do not add analytics, telemetry, external data transmission, or third-party scripts without explicit approval.
10. Do not overwrite or discard user data as part of an interface or data-model change. If a migration is needed, preserve existing records and handle older data safely.

## Character storage
- The initial persistence model is browser local storage; no account or cloud service is required.
- Support multiple independent character records.
- Save changes automatically and provide clear feedback that changes are saved.
- Handle unavailable, malformed, or full local storage gracefully. Never claim data has been saved if the write failed.
- Provide a user-accessible way to export and import character data as a backup before or alongside more advanced data features.
- Explain that browser-local data is tied to that browser/device and can be lost if site data is cleared. Do not imply that local storage synchronises between devices.
- Use a versioned data format so future schema changes can be migrated safely.

## Git workflow
- Treat `main` as the deployable production branch.
- For substantial work, create a focused branch from the latest `main`, make changes there, and open a pull request for review.
- Do not push unreviewed or experimental work directly to `main`.
- Before editing a file, fetch its current content and SHA. Use the latest SHA for updates.
- Keep commits focused and use descriptive commit messages.
- Never force-push, rewrite history, or delete project files unless the user explicitly asks.
- Report the branch, files changed, and commit or pull-request link after repository operations.

## Validation
- Review the complete changed file(s), not just the edited fragment.
- Check for broken HTML structure, CSS regressions, JavaScript errors, and mobile layout issues.
- Test relevant flows, especially creating, editing, switching between, exporting, importing, and deleting characters.
- Test persistence by reloading the page and reopening it in a new session where possible.
- Do not claim browser testing has happened unless it actually has. Clearly distinguish code review from live browser testing.
- Check the GitHub Pages deployment workflow when deployment behaviour is relevant.

## Communication
- Confirm the intended behaviour before making ambiguous or destructive changes.
- Explain important trade-offs in plain language.
- Keep the user informed about what changed, what was tested, and anything that still needs their verification.

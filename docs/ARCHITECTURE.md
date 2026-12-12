# Archmages Gate — Product and Architecture Notes

## Product goal
Provide a simple, mobile-friendly digital companion to the one-page Archmages Gate character sheet supplied by the user. The app should make character information quick to view and update, while retaining it between visits.

The original sheet is the source of truth for the initial feature set. Its sections are:
- Character details: name, origin, background, level, experience
- Appearance: face, skin, hair, speech
- Abilities: STR, DEX, CON, INT, WIS, CHA
- Combat: AC, HP (including maximum HP), main hand, off hand, armour
- Inventory: 20 numbered slots
- Reputation: faction rows and a score scale from -5 to +5
- Conditions & Notes

## Product decisions
- Support multiple characters, each with an independent sheet.
- Save automatically in the browser on the current device.
- Do not require sign-in, a server, or a subscription.
- Make the interface mobile-first, with a clear overview and straightforward access to each sheet section.
- Include backup/export and restore/import so users can move or protect their records.
- Cloud synchronisation is not part of the initial version.

## Initial technical direction
- Static site hosted on GitHub Pages.
- Vanilla HTML, CSS, and JavaScript unless a demonstrated need justifies a change.
- Browser local storage for persistence.
- No third-party scripts, analytics, or network transmission of character data without explicit user approval.

## Suggested data model
Use a versioned top-level document. For example:

```json
{
  "schemaVersion": 1,
  "characters": [
    {
      "id": "stable-unique-id",
      "name": "",
      "origin": "",
      "background": "",
      "level": "",
      "experience": "",
      "appearance": {
        "face": "",
        "skin": "",
        "hair": "",
        "speech": ""
      },
      "abilities": {
        "str": "",
        "dex": "",
        "con": "",
        "int": "",
        "wis": "",
        "cha": ""
      },
      "combat": {
        "ac": "",
        "hp": "",
        "maxHp": "",
        "mainHand": "",
        "offHand": "",
        "armour": ""
      },
      "inventory": ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""],
      "reputation": [],
      "conditionsAndNotes": ""
    }
  ]
}
```

This is an illustrative starting shape, not a constraint against refining the implementation. Preserve empty values and user-entered text. Reputation entries should store a faction name and a score from -5 to +5.

Use a documented local-storage key and validate parsed data before using it. Keep migrations version-aware and non-destructive.

## UX direction
The overview should surface useful at-a-glance character information. The full sheet should be easy to navigate on a phone without shrinking the original paper layout to fit a screen. Keep the original labels and groupings recognisable. Controls should be touch-friendly, and changes should save automatically with clear save-status feedback.

## Important limitation
Browser local storage belongs to the browser profile on that device. It does not automatically synchronise to another phone, tablet, or computer, and clearing browser site data may remove saved characters. Explain this clearly in the app and provide export/import backups.

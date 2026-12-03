# FocusForge AI — Study Coach

FocusForge AI turns a student's messy notes into a realistic study plan: key concepts, a day-by-day schedule sized to the time they actually have, cloze flashcards, and practice questions.

## Why

Students often have notes but no plan. Generic planners ignore the exam date and daily time budget, so plans collapse by day three. FocusForge builds the plan around both constraints.

## How it works (AI implementation)

All processing runs locally in the browser — no server, no API keys, no cost:

- **Keyword extraction (NLP):** tokenizes English/Chinese notes, removes stopwords, and ranks concepts by frequency.
- **Cloze flashcard generation:** finds sentences containing key concepts and blanks the concept term.
- **Spaced schedule generation:** distributes learn / review / self-test blocks across the days left before the exam, capped at a sustainable daily minute budget.
- **Question generation:** produces explain-and-connect prompts per concept to force active recall.

## Responsible use

- Notes never leave the device.
- The UI states plainly that generated material must be verified against course materials; the heuristics can misrank concepts on very short notes.

## Run it

Open `index.html` in any modern browser, or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Files

- `index.html` — page structure
- `styles.css` — styling
- `app.js` — NLP heuristics and plan generation

## Demo flow (2–4 min video)

1. Paste notes, set exam date and minutes per day.
2. Click “Build my study plan” — show concepts, schedule, flashcards, questions.
3. Change minutes per day and rebuild to show the plan adapting.
4. Export the Markdown plan.

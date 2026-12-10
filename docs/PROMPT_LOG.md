# Prompt Log: <project name>

Student: <name> | Student ID: <id> | Main tool: Antigravity

The log-prompt skill adds an entry after every task. Check each entry, then fill in the two STUDENT lines yourself.

<!-- Entries start below this line -->


## Entry 01 - 2026-12-10 21:49
- Tool and model: Antigravity (Gemini 4 Hydrogen (Medium))
- Goal: Interview the user and write the Recipe Box project specification in docs/SPEC.md without writing any code.
- Prompt (exact): "/grill-me I want to build a Recipe Box web app for home cooks to save and search recipes. Ask me one question at a time. When we are done, write docs/SPEC.md with 3 to 5 features. Give each feature 2 "Check" lines that say how we test it. Do not write any code yet."
- What the agent did: Asked 5 one-at-a-time questions to clarify recipe fields, search/filter behaviour, recipe actions, category options, and starter recipes. Wrote the 5-feature specification with 2 Check lines per feature to docs/SPEC.md.
- Files changed: docs/SPEC.md, docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN


## Entry 02 - 2026-12-10 22:07
- Tool and model: Antigravity (Gemini 4 Hydrogen (Medium))
- Goal: Build Feature 1 (Save a new recipe with 4 sample recipes on first load) from docs/SPEC.md.
- Prompt (exact): "/plan Build feature 1 from @docs/SPEC.md" (followed by "Approved, build it.")
- What the agent did: Created index.html, style.css, and script.js with a 5-field recipe form, input validation, on-page messages, localStorage persistence, and 4 starter sample recipes. Verified all checks in the browser and updated docs/TESTS.md.
- Files changed: index.html, style.css, script.js, docs/TESTS.md, docs/PROMPT_LOG.md
- Result: Worked
- What I checked or changed myself: STUDENT TO FILL IN
- Commit: STUDENT TO FILL IN
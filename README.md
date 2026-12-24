# Mentor AI · CodeVeda

A browser-based interview study app for software and applied ML candidates. Try the practice session, work through 30 coding problems, or search six study guides and your own PDF. No account or remote model key is required.

[Open the live demo on Render](https://mentor-ai-codeveda-hmp.onrender.com) · No sign-in required

## How to try it

1. Choose **Start practice**. Submit each answer with a confidence level. After one question per topic, confident mistakes receive the highest review priority. The six-question session ends with a topic breakdown and explanations.
2. In **Ask your mentor**, try “SQL joins”. Choose **Add PDF** to switch the source to your own document. The app accepts unlocked PDFs with selectable text up to 5 MB and 40 pages. Remove the PDF to return to the built-in library.
3. Filter **Problems** by topic or difficulty. Reveal a hint, open the original problem on LeetCode and mark completed problems.

## Engineering notes

- [React interface](frontend/src/Studio.tsx) and [practice selection](frontend/src/practice.ts). Progress is local to this browser and origin. A shared browser shares progress. Clearing site data removes it.
- [LangGraph workflow](frontend/src/tutor.ts) retrieves up to three keyword-ranked passages. With no matches it stops. With a compatible, already installed browser LanguageModel it requests a short explanation and follow-up question. Generated output can be wrong. Source passages are shown for verification. Without a model the app shows excerpts only.
- [PDF extraction](frontend/src/notes.ts) runs locally with PDF.js. No OCR, file uploads, remote inference, cloud sync or server-side accounts in this build. PDF text stays in memory until removed or reloaded.
- The separate [Spring Boot project](backend) and [account client](frontend/src/App.tsx) remain available for local development at /?account with the API on localhost:8080. The public build excludes that client and requires no database.

## Run locally

Use Node.js 24 and run these commands from the repository root.

```sh
cd frontend
npm ci --ignore-scripts
npm test
npm run build
npm run preview
```

For live editing use npm run dev. The tests exercise all 4,096 answer/confidence paths, invalid saved state, retrieval and the no-model fallback.

## Render deployment

Static site from main, root directory frontend, Node 24. Build with npm ci --ignore-scripts && npm test && npm run build and publish dist. Do not put credentials in Vite variables. Verify that the homepage opens without login, practice resumes after reload, and a text PDF returns a page citation. No other hosting service is required.

## License

MIT License

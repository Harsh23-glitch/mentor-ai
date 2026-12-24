# Mentor AI · CodeVeda

A browser-based interview study app for software and applied ML candidates. Explore four project courses and four shorter learning paths with 28 self-checks, take an adaptive quiz, or work through 30 coding problems. Search the study library and your own PDF. No account or remote model key is required.

[Open the live demo on Render](https://mentor-ai-codeveda-hmp.onrender.com) · No sign-in required

## Project courses

Each course has three worked lessons and one self-guided project. Run the project locally and compare it with the reference solution. The site records quiz progress, not code submissions.

| Course | Prerequisite | Project |
| --- | --- | --- |
| [Python essentials](https://mentor-ai-codeveda-hmp.onrender.com/#learn/python-values) | Python 3 | Score tracker |
| [JavaScript for the web](https://mentor-ai-codeveda-hmp.onrender.com/#learn/js-data) | Web browser | Lesson finder |
| [APIs with FastAPI](https://mentor-ai-codeveda-hmp.onrender.com/#learn/api-first) | Python basics | Tested course directory |
| [Generative AI and RAG](https://mentor-ai-codeveda-hmp.onrender.com/#learn/rag-chunks) | Python basics | Cited retrieval and prompt builder |

## Start a learning path

| Path | First lesson | Then explore |
| --- | --- | --- |
| Data structures and algorithms | [Trace binary search](https://mentor-ai-codeveda-hmp.onrender.com/#learn/binary-search) | Hash maps and stacks |
| Java | [Compare strings](https://mentor-ai-codeveda-hmp.onrender.com/#learn/java-equality) | Collections and snapshots |
| SQL | [Filter rows](https://mentor-ai-codeveda-hmp.onrender.com/#learn/sql-filter) | Aggregates and outer joins |
| Machine learning | [Avoid data leakage](https://mentor-ai-codeveda-hmp.onrender.com/#learn/ml-split) | Precision, recall and coverage |

Try finding 24 in the visualizer to see the search interval become empty. Pass a check to record a lesson locally. A shared link opens the lesson without sharing progress. The daily challenge rotates through the problem set using the device’s local date.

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

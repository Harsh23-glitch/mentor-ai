# Mentor AI (CodeVeda)

A learning app for students who want to ask technical questions and practise problem solving. The current client connects to a Spring Boot backend for sign-in, student profiles and mentor chat.

[Explore the client](frontend/src/App.tsx) · [Backend source](backend/src) · [Frontend dependencies](frontend/package.json) · [Backend dependencies](backend/pom.xml)

## Try a six-question interview session

<img src="docs/interview-practice.webp" alt="Binary search question with answer choices and confidence buttons" width="300" />

Run the frontend and choose **Try interview practice without signing in**. Signed-in learners can also open **Interview Prep**. This exercise runs in the browser without a backend, API key or LLM.

1. Answer one question each on binary search, SQL and model evaluation. Select an answer and submit it as **Confident** or **Unsure**.
2. Read the explanation. The remaining three questions use new examples, prioritizing confident mistakes, other misses and then uncertain correct answers. Each topic has three questions.
3. Open the revision plan to review missed and uncertain answers by topic. Progress stays in browser storage under separate guest and learner keys. Reset clears the current practice session.

The [selection rules](frontend/src/practice.ts) are deterministic. The score describes this session only. [Tests](frontend/tests/practice.test.mjs) cover all 4,096 correctness and confidence paths, saved state validation and topic selection.

## What works in the client

| User action | Request | Client behaviour |
| --- | --- | --- |
| Sign in | `POST /api/auth/login` | Reads the returned token for authenticated requests. |
| Return to the app | `GET /api/student/profile` | Loads the learner's profile when a token is available. |
| Ask the mentor | `POST /api/student/chat` | Sends a question through the backend and displays the response. |

The frontend uses React, TypeScript, Vite and Axios. The Java 21 backend includes Spring Web, Security, JPA, PostgreSQL, JWT and the Google Gen AI SDK.

## Run the frontend locally

With Node.js 24 and npm installed, run the following from the repository root.

```sh
cd frontend
npm ci
node --test tests/*.test.mjs
npm run dev
```

Open the local URL printed by Vite. Development requests go to `http://localhost:8080`. Sign-in, profile loading and chat require a running backend. The production API address is set in [App.tsx](frontend/src/App.tsx).

To check the client from the same directory, run `npm run lint` and `npm run build`. The build runs TypeScript checks before bundling with Vite.

## Adaptive tutoring roadmap

Suppose a learner repeatedly skips the last element in a binary search. A tutor could walk through a two-element array, ask the learner to predict the next bounds and then offer a similar exercise with a different target.

The proposed **Learning Twin** would track topic knowledge, confidence, quiz scores, recurring mistakes and study goals. The aim is to choose a useful next exercise and test whether the learner can solve it independently.

| Planned component | Purpose |
| --- | --- |
| Learner profile and quiz history | Track progress by topic and identify recurring mistakes. |
| Python, FastAPI, LangChain and LangGraph | Coordinate explanation, practice and revision steps. |
| Retrieval with FAISS or Qdrant | Ground answers in study materials such as notes and PDFs. |
| Revision planner and interview practice | Revisit weak topics and test transfer to new questions. |

The current practice panel uses a fixed question bank and local rules. Cross-session personalization, document retrieval and generated exercises remain planned.

## Contributing

For a UI change, include the relevant screen, steps to reproduce the behaviour and the result of the frontend checks. Use fictional learner data in examples.

## License

MIT License

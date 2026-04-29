# prompt-ai

A beginner AI engineering project that demonstrates **prompt chaining** — one of the most fundamental patterns in Agentic AI.

Built with React, Node.js, Express, and the OpenAI API.

![Prompt-ai](<Screenshot 2026-04-29 at 4.55.55 PM.png>)

---

## What is Prompt Chaining?

Instead of sending one message to an LLM, prompt chaining connects multiple AI calls together — where the **output of one call becomes the input of the next**.

This is the backbone of most AI agents you see today.

---

## How This Project Works

This project runs 3 sequential AI calls in order:

| Step | What it does |
|------|-------------|
| Step 1 | AI picks an interesting business area |
| Step 2 | AI identifies a real pain point in that industry *(uses Step 1 output)* |
| Step 3 | AI proposes a concrete Agentic AI solution *(uses Step 1 + Step 2 output)* |

Each response feeds into the next prompt — that's the chain.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React + Vite |
| Backend | Node.js + Express |
| AI | OpenAI API (gpt-4o-mini) |
| Config | dotenv |
| Security | CORS |

---

## Project Structure

```
prompt-chaining-ai/
├── backend/
│   ├── index.js        # Express server + 3 chained AI calls
│   ├── .env            # Your OpenAI API key (never commit this)
│   └── package.json
├── frontend/
│   ├── src/
│   │   └── App.jsx     # React UI — button, loading state, results
│   └── package.json
└── README.md
```

---

## Getting Started

### 1. Clone the repo

```bash
git clone https://github.com/jatt-singh/prompt-ai.git
cd prompt-ai
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend/` folder:

```
OPENAI_API_KEY=your-openai-api-key-here
```

Get your API key from [platform.openai.com](https://platform.openai.com)

Start the backend:

```bash
node index.js
```

Backend runs on `http://localhost:3000`

### 3. Set up the frontend

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

### 4. Open the app

Go to `http://localhost:5173` in your browser and click **Run the Chain**.

---

## What I Learned Building This

- How the frontend and backend communicate over HTTP
- Why API keys must stay on the server and never in the browser
- How `async/await` handles sequential AI calls in the right order
- What CORS is and how to fix it
- How to inject one AI response into the next prompt (prompt chaining)
- How React `useState` re-renders the UI when data changes

---

## What's Next

This is project #1 in my AI engineering learning journey. Next projects will cover:

- Tool use / function calling
- Retrieval-Augmented Generation (RAG)
- Multi-agent systems

---

## Author

Learning AI engineering in public. Connect with me on [LinkedIn](https://www.linkedin.com/in/jatt-singh/).

# Building Your Next.js Portfolio + Digital Twin Chat  
A beginner-friendly walkthrough of what was implemented

## 1. What We Built
We created a local **Next.js** website that includes:

- A polished personal portfolio homepage
- About section
- Career journey timeline
- Placeholder projects section
- A new **AI “Digital Twin” chat** that answers questions about your career

The AI chat uses your `OPENAI_API_KEY` from `.env` and tries:

1. `gpt-oss-120b` (your requested model)  
2. then fallbacks (`gpt-4.1-mini`, `gpt-4.1`, `gpt-4o-mini`, `gpt-4o`) if needed

---

## 2. Technology Summary (Beginner Version)

### Next.js (App Router)
Next.js is a React framework that gives you:

- Page routing
- API routes (backend endpoints)
- Production build tooling

In this project:

- `app/page.js` = homepage UI
- `app/layout.js` = shared HTML/body wrapper
- `app/api/digital-twin-chat/route.js` = backend chat endpoint

### React
React is used for interactive UI.  
The chat box is a React client component:

- `app/components/DigitalTwinChat.js`

It stores messages, sends requests to your API route, and renders responses.

### CSS (global stylesheet)
- `app/globals.css` controls the look and feel:
  - gradients
  - cards
  - responsive layout
  - chat styling

### OpenAI Responses API
Your backend route calls:

- `POST https://api.openai.com/v1/responses`

This keeps the API key **server-side only** (safer than calling directly from browser code).

---

## 3. Project File Map

Core files created/updated:

- `package.json` — scripts + dependencies
- `app/layout.js` — root layout + metadata
- `app/page.js` — main portfolio page
- `app/globals.css` — complete styling
- `app/components/DigitalTwinChat.js` — chat interface logic
- `app/api/digital-twin-chat/route.js` — OpenAI backend route
- `public/AshokL_resume_2026.pdf` and `public/AK_resume02.pdf` — downloadable assets

---

## 4. High-Level Walkthrough (How Data Flows)

When a user asks a question in chat:

1. They type in the textarea in `DigitalTwinChat.js`
2. React sends the full message history to `/api/digital-twin-chat`
3. `route.js` builds a system prompt + conversation input
4. Server calls OpenAI Responses API using `OPENAI_API_KEY`
5. If `gpt-oss-120b` is unavailable, route tries fallback models in order
6. Route returns the answer JSON
7. React appends the assistant response to the chat window

This is a standard “frontend -> own backend -> model API” architecture.

---

## 5. Detailed Code Review (with samples)

## 5.1 Root Layout (`app/layout.js`)
This wraps all pages and sets metadata:

```js
export const metadata = {
  title: 'Ashok Kumar Lingutla | Technology Executive',
  description:
    'Portfolio of Ashok Kumar Lingutla — CTO, technology executive, and enterprise architect.',
};
```

Why it matters:

- `metadata` helps browser tabs + SEO
- `<body>{children}</body>` renders all app pages inside one global layout

---

## 5.2 Homepage Content (`app/page.js`)
This file defines:

- timeline data (`journey`)
- skills list
- project placeholders
- and renders each section

Example pattern:

```js
{journey.map((entry) => (
  <li key={`${entry.period}-${entry.company}`}>
    <div className="timeline-meta">
      <p>{entry.period}</p>
    </div>
    <article className="timeline-card">
      <h3>{entry.role}</h3>
      <p className="timeline-company">{entry.company}</p>
      <p>{entry.impact}</p>
    </article>
  </li>
))}
```

What this teaches:

- Store content as arrays of objects
- Render dynamic UI by mapping arrays
- Use `key` values to help React track list items

---

## 5.3 Chat UI Component (`app/components/DigitalTwinChat.js`)
This is a **client component** (`'use client'`) because it uses state and browser events.

Core state:

```js
const [messages, setMessages] = useState([...]);
const [input, setInput] = useState('');
const [isLoading, setIsLoading] = useState(false);
const [error, setError] = useState('');
```

Send function:

```js
const response = await fetch('/api/digital-twin-chat', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ messages: nextMessages }),
});
```

What this teaches:

- Controlled input (`value` + `onChange`)
- Async request handling with `try/catch/finally`
- UI states for loading and errors
- Rendering chat history from array data

---

## 5.4 API Route (`app/api/digital-twin-chat/route.js`)
This file is your backend endpoint.

### A) System prompt
A structured prompt defines who the assistant is and what to do:

- “You are the digital twin of Ashok…”
- grounded facts about experience and education
- rules to avoid hallucinating

### B) Input formatting
The route compresses recent messages into a single structured conversation block and sends it with the system prompt.

### C) OpenAI call

```js
const response = await fetch('https://api.openai.com/v1/responses', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  },
  body: JSON.stringify({
    model,
    input,
    temperature: 0.4,
    max_output_tokens: 500,
  }),
});
```

### D) Model fallback logic
The route tries models in sequence:

```js
const modelOrder = [REQUESTED_MODEL, ...FALLBACK_CANDIDATES];
for (const candidate of modelOrder) {
  response = await createResponse({ model: candidate, input, apiKey });
  if (response.ok) break;
  // if not "model not found", return immediately
}
```

Why this is useful:

- Keeps your requested model first
- Automatically recovers if your key cannot access that model

### E) Error handling
The route returns useful JSON errors:

- missing API key
- model request failure
- empty model response
- unexpected server error

This helps the frontend show meaningful feedback.

---

## 5.5 Styling (`app/globals.css`)
The stylesheet handles:

- visual identity (colors, gradients, typography)
- card layout and spacing
- timeline structure
- chat panel styling
- responsive behavior under `@media (max-width: 960px)`

Beginner tip: CSS classes are reusable “style labels” you attach to elements via `className`.

---

## 6. How To Run Locally

```bash
cd /Users/ashokl/projects/site
npm install
npm run dev
```

Then open the local URL (usually `http://localhost:3000`).

For production check:

```bash
npm run build
```

---

## 7. Beginner Concepts You Just Used

- **Client component**: runs in the browser (`useState`, form events)
- **Server route**: runs on server, can safely use secret keys
- **State**: data that changes over time in UI
- **Props & rendering loops**: converting data arrays into HTML
- **API request lifecycle**: loading -> success/error
- **Prompt engineering**: guiding model behavior with clear instructions

---

## 8. Self-Review: 5 Ways This Code Could Be Improved

1. Add schema validation for request bodies  
Use a validator (like `zod`) in `route.js` so malformed inputs are rejected cleanly.

2. Add rate limiting  
Protect `/api/digital-twin-chat` from spam/abuse (IP-based or session-based limits).

3. Add observability/logging  
Capture model used, latency, and error rates to make production troubleshooting easier.

4. Add tests  
Create unit tests for model fallback logic and integration tests for chat request/response flow.

5. Improve prompt + retrieval architecture  
Move profile facts to a dedicated data source (JSON/DB/vector store) so updates are easier than editing a large prompt string.

---

If you want, the next tutorial step can be a “Part 2” that teaches how to deploy this to Vercel and add analytics + contact form handling.

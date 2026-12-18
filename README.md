# PrepPilot AI

An AI-powered mock interview prep tool. Upload a resume, paste a job description
and a short self-description, and the backend uses Google's Gemini model to generate:

- a resume/job match score
- 7 technical interview questions (with the intent behind each one, and a model answer)
- 5 behavioral interview questions
- a skill-gap breakdown
- a 7-day preparation plan
- an optional tailored, ATS-friendly resume rendered as a downloadable PDF

## Stack

**Backend** — Node.js, Express 5, MongoDB (Mongoose), JWT cookie auth, Multer for
resume uploads, `pdf-parse` to read the resume, Google GenAI SDK + Zod for
schema-validated AI output, Puppeteer for HTML → PDF rendering.

**Frontend** — React 19, React Router, Tailwind CSS v4, Axios.

## Project layout

```
Backend/
  index.js                     entry point (loads env, connects db, starts server)
  src/
    expressApp.js              express app + middleware + route mounting
    config/database.js         mongoose connection
    models/                    account, revokedToken, prepReport schemas
    controllers/                account + prepReport request handlers
    routes/                    /api/auth and /api/interview routes
    middleware/                JWT verification, multer upload handler
    services/gemini.service.js Gemini prompts + PDF generation

Frontend/
  src/
    auth/                      login/register pages, session context, route guard
    prep/                      dashboard, session room, history pages + report context
    utils/Spinner.jsx          shared loading state
    router.jsx, Root.jsx, index.jsx
```

## Running locally

```bash
# backend
cd Backend
npm install
# MongoDB must be running (local install or a MongoDB Atlas URI)
# copy .env.example to .env and fill in MONGO_URI, JWT_SECRET_KEY, GOOGLE_GENAI_API_KEY
npm run dev

# frontend
cd Frontend
npm install
npm run dev
```

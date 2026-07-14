# AI Workflow Portfolio

A production-minded portfolio showcasing practical AI-powered web applications, workflow automation, and modern full-stack engineering.

## Live demo

[Resume Tailor AI](https://ai-workflow-portfolio-dun.vercel.app/)

> Replace the link above with your real Vercel URL.

## Featured project: Resume Tailor AI

Resume Tailor AI compares a resume with a target job description and generates practical, role-specific improvement suggestions.

### Highlights

- Responsive Next.js interface built with TypeScript and Tailwind CSS
- Secure server-side API route for AI requests
- Groq-powered AI suggestions
- Input validation and character limits
- Loading, empty, and error states
- API key protected through environment variables
- Deployed with Vercel and version-controlled with GitHub

## Tech stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- Groq API
- Vercel
- GitHub

## Architecture

The browser sends the resume and job description to a Next.js API route:

```text
Browser → Next.js API route → Groq API → Next.js API route → Browser
```

The Groq API key is used only on the server. It is stored locally in `.env.local` and in Vercel environment variables, never in client-side code or GitHub.

## Run locally

1. Clone the repository.

```bash
git clone https://github.com/RampleStealth/ai-workflow-portfolio.git
```

2. Install dependencies.

```bash
npm install
```

3. Create a `.env.local` file in the project root.

```text
GROQ_API_KEY=your_groq_api_key
```

4. Start the development server.

```bash
npm run dev
```

5. Open `http://localhost:3000`.

## Roadmap

- [x] Portfolio homepage
- [x] Resume Tailor AI
- [x] Groq AI integration
- [x] GitHub and Vercel deployment
- [ ] Email Organizer AI
- [ ] Workflow Visualizer
- [ ] Supabase authentication and saved history
- [ ] Contact form

## Author

Rameses Jay Wong  
AI Workflow Engineer

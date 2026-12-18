# Mukti Mandiri Lestari — Company Website

A responsive, bilingual company website for PT Mukti Mandiri Lestari, showcasing its integrated electronic waste management services and making it easier for visitors to explore the company, ask questions, and submit quotation requests.

This project was developed as a company website redesign and deployment prototype, combining frontend development, serverless APIs, database integration, and an AI-powered assistant in a single application.

## Live Demo

**[Visit the deployed website](https://mukti-website.muktimandirilestari.workers.dev)**

> The demo was deployed for review and presentation. Its availability may change after the project handover.

## Key Features

- Responsive interface for desktop, tablet, and mobile devices.
- Indonesian and English language support.
- Company profile, services, project gallery, and partner logo gallery.
- Smooth page transitions and interactive UI animations, with support for reduced-motion preferences.
- Gemini-powered chatbot with a fallback FAQ when AI is unavailable.
- Quotation request form with validation, database persistence, a unique reference number, and optional WhatsApp follow-up.
- Configurable daily application limits for chatbot requests and quotation submissions.

## Technology Stack

| Layer | Technology |
| --- | --- |
| Frontend | HTML5, CSS3, vanilla JavaScript |
| Backend | JavaScript, Cloudflare Workers |
| Static hosting | Cloudflare Workers Static Assets |
| Database | Cloudflare D1 (SQLite-compatible SQL) |
| AI integration | Google Gemini API — `gemini-3.1-flash-lite` |
| Local development | Node.js, SQLite |
| Deployment | Wrangler CLI |

## System Architecture

```mermaid
flowchart LR
    U[Website visitor] --> F[HTML / CSS / JavaScript]
    F -->|Chat and quote requests| W[Cloudflare Worker API]
    W -->|Save quotations and usage counters| D[(Cloudflare D1)]
    W -->|Generate chatbot responses| G[Google Gemini API]
    W -->|FAQ fallback| K[Website knowledge base]
    W -->|JSON response| F
```

The Worker serves static frontend assets and handles API requests. Quotation data is saved in D1, while AI requests are sent to Gemini from the backend. The API key is kept server-side.

## Project Structure

```text
.
├── frontend/
│   ├── index.html       # Main entry point
│   ├── style.css        # Layout, branding, responsive design
│   ├── app.js           # UI and API interactions
│   ├── pages.js         # Website page content
│   ├── knowledge.js     # Chatbot knowledge base
│   ├── archive.js       # Archive content
│   └── assets/          # Images, logos and supporting assets
├── backend/
│   ├── worker.js        # Cloudflare Worker and API handlers
│   ├── server.js        # Local Node.js server
│   └── check.js         # Project checks
├── migrations/          # D1 database schema and migrations
├── .dev.vars.example    # Example environment configuration
├── wrangler.jsonc       # Cloudflare deployment configuration
├── package.json
└── README.md
```

## Getting Started

### 1. Prerequisites

- Node.js 22.19 or newer (Node.js 24 LTS recommended).
- Git and a terminal.
- A Google Gemini API key if you want to enable AI-generated responses.
- A Cloudflare account if you want to deploy the website.

### 2. Run Locally

Clone the repository and open its root directory. Then run:

```bash
npm ci
npm start
```

Open `http://127.0.0.1:4173` in your browser. A local SQLite database is created automatically under `.local/`.

### 3. Enable the AI Chatbot

Copy `.dev.vars.example` to `.dev.vars` in the project root and configure:

```dotenv
GEMINI_API_KEY=YOUR_GEMINI_API_KEY
GEMINI_MODEL=gemini-3.1-flash-lite
AI_DAILY_LIMIT=30
QUOTE_DAILY_LIMIT=100
```

Restart the local server after editing the file. Without an API key, the chatbot can still provide FAQ-based responses.

### 4. Run Tests

```bash
npm test
```

## Deploy to Cloudflare

1. Install project dependencies and authenticate with Cloudflare:

   ```bash
   npm ci
   npx wrangler login
   ```

2. Create a D1 database:

   ```bash
   npx wrangler d1 create mukti-quotes
   ```

3. Update `wrangler.jsonc` with the returned database ID, keeping the D1 binding named `DB`.

4. Apply the database migrations and deploy:

   ```bash
   npm run db:remote
   npm run deploy
   ```

5. Set the Gemini API key as a Worker secret:

   ```bash
   npx wrangler secret put GEMINI_API_KEY
   ```

6. Open the URL printed by Wrangler and test the chatbot and quotation form using dummy data.

The prototype is designed for free-tier services, subject to each provider's current usage limits and terms. The daily limits in the application are configurable safeguards, not provider quota guarantees.

## API Overview

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/chat` | Process a visitor's chatbot message |
| GET | `/api/chat/status` | Report chatbot availability |
| POST | `/api/quotes` | Validate and store a quotation request |

Quotation requests are stored in the `quotes` table. Application usage counters are managed in the `daily_usage` table. Database records are managed through authorized Cloudflare access; there is no public quotation-listing endpoint.

## Security and Privacy Considerations

- Keep Gemini API keys in environment secrets; never commit real credentials to GitHub.
- Use test data for demonstrations and avoid entering confidential information in the chatbot.
- Quotation form records are stored in the database rather than sent to Gemini.
- The chatbot includes basic safeguards and an FAQ fallback. Review privacy, consent, abuse protection, and data retention before a full public production launch.

Before publishing this repository, exclude `.dev.vars`, `.env`, `.local/`, `.wrangler/`, `node_modules/`, database exports, and logs containing personal data. Replace any account-specific database IDs in the public configuration with placeholders.

## Portfolio Highlights

- Developed a custom responsive and bilingual interface around the company's branding and business services.
- Integrated a serverless backend with a persistent SQL database.
- Implemented an AI chatbot with graceful fallback behavior and application-level usage controls.
- Packaged the application for local development and cloud deployment using a unified codebase.

## Potential Improvements

- Authenticated administration dashboard for managing quotations.
- Automated email notifications and quotation status tracking.
- Enhanced analytics, accessibility auditing, and production monitoring.
- Content management tools for easier updates by the company.

## Ownership and Usage

PT Mukti Mandiri Lestari's branding, photographs, and partner logos belong to their respective owners. This repository is intended for project review and portfolio documentation. Publishing or reusing company assets should be subject to the relevant permissions. No open-source license is implied.

---

Project focus: **Web Development · Serverless Architecture · Database Integration · Generative AI**


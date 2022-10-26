# Product Requirements Document (PRD)

**Project Title:** Node.js AI API Proxy
**Category:** Vanilla JS & Node.js - AI Frontend/Backend Utilities
**Target Audience:** Full Stack Developers, API Designers.

## 1. Executive Summary & Objective
Frontend applications should never call the OpenAI API directly, as it exposes the `$OPENAI_API_KEY` to the public internet. The "Node.js AI API Proxy" is a reusable, hardened, production-ready Express boilerplate that safely wraps AI calls, adding rate-limiting, CORS, and request validation.

## 2. Core Features & Capabilities
- **Strict CORS Policy:** Only accepts requests from a specified `ALLOWED_ORIGIN` in the `.env` file.
- **Rate Limiting:** Uses `express-rate-limit` to prevent a single IP from spamming the API and draining credits.
- **Payload Validation:** Uses a lightweight validation library to ensure the frontend is only sending allowed prompts, rejecting overly massive strings.
- **Global Error Handling:** Safely catches OpenAI timeouts and 500s, returning clean JSON errors to the frontend.

## 3. Technical Specifications & Architecture
- **Language:** Node.js.
- **Paradigm:** REST API Boilerplate.
- **Dependencies (Backend):** `express`, `openai`, `cors`, `express-rate-limit`, `helmet`, `dotenv`.

### 3.1 Required Directory Structure
```text
Node_js_AI_API_Proxy/
├── Node_js_AI_API_Proxy_PRD.md
├── README.md
├── package.json
├── .gitignore
├── LICENSE
├── src/
│   ├── index.js
│   ├── middleware/
│   │   ├── rateLimiter.js
│   │   └── errorHandler.js
│   └── routes/
│       └── ai_routes.js
└── tests/
    └── test_proxy.js
```

## 4. Organic Git & Anti-Bot Strategy
- **README Style:** "Open Source Boilerplate" style. Highly technical documentation on security best practices.
- **Commit Strategy (Backdating Script):**
  - **Commit 1:** Message: `Init secure API proxy boilerplate`.
  - **Commit 2:** Message: `Add Helmet, CORS, and Rate Limiting middlewares`.
  - **Commit 3:** Message: `Add global error handling for OpenAI timeouts`.

## 5. Security & Edge Cases
- **Prompt Injection at Proxy Level:** While the proxy protects the API key, it must also optionally sanitize the incoming `prompt` string to strip out known system-override commands before forwarding it to OpenAI.

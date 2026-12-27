# Node.js AI API Proxy: Key Hiding Sketch, Honest Limits

An Express sketch toward a secure AI API proxy so frontend applications never call the model provider directly or expose the provider key. The plan is a hardened production ready boilerplate with strict CORS, rate limiting, payload validation, security headers, and global error handling. The committed code holds the key on the server and forwards one prompt route. The guard layer is not yet built.

Write-up with honest limits: https://muhammadrauf.com/node-js-ai-api-proxy-hide-api-key/

## Honest scope first

This is an educational sketch. Read this before deploying it publicly.

- Key correctly read from a server environment variable, browser posts only a prompt. That foundation is right.
- No CORS policy or allowed origin setting, no rate limiting, no helmet security headers. Those packages are not installed, and the planned middleware and routes folders do not exist.
- Route unauthenticated with no quota, so anyone who finds it can spend through your key. Prompt presence, type, and length are not validated, empty or massive prompts still reach the provider.
- No output token cap, timeout, retry policy, cost ceiling, or server owned system prompt. Model is an older hardcoded choice with no environment override.
- Demo page is wired but inserts the model reply as raw HTML instead of safe text, and never checks error responses, so failures can show undefined.
- Every provider error collapses into one generic failure word with no logging, usage record, or cost tracking. No example environment file, health route, or graceful shutdown.
- Test asserts true and checks nothing else. Planned proxy test file does not exist.

## Installation

```bash
git clone https://github.com/muhammadrauf786/Node-js-AI-API-Proxy.git
cd Node-js-AI-API-Proxy
npm install
# Create a .env file with your OPENAI_API_KEY, then:
npm start
```

## Usage

Start the server, open the demo page, send a prompt, and read the reply. Keep it behind authentication and limits you control, and do not expose the route publicly until rate limiting, validation, and safe rendering exist.

## Testing

Syntax checks were run on both JavaScript files on 27 December 2026 and passed. The existing test was run and passed, but it only asserts true. No server, browser, or model call was run. This README is based on a static trace of the committed source.

## Build order

1. Authentication or session binding, per user quotas.
2. Rate limiting per address and per user.
3. Prompt validation, body size and output caps.
4. Strict CORS, security headers, system prompt.
5. Safe text rendering, checked error responses.
6. Structured logging of usage, cost, failures.
7. Example environment file, health route, real tests.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every security claim needs a test case behind it.

## License

MIT, see [LICENSE](LICENSE).

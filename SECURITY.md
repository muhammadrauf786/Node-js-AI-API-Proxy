# Security Policy

Supported version: v0.1.0, the initial public release.

Known limits: key held server side but route unauthenticated with no quota or rate limiting, no CORS policy or allowed origin setting, no helmet headers, planned middleware routes and test files missing, prompt presence type and length unvalidated, empty or massive prompts forwarded, no output cap timeout retry cost ceiling or system prompt, older hardcoded model, demo page inserts model reply as raw HTML and never checks error responses, one generic failure with no logging usage or cost record, no example environment file health route or graceful shutdown, test asserts true only. Do not expose it publicly on your own key until the guard layer exists.

Report vulnerabilities through the repository issue tracker without sensitive details, or contact the maintainer through his public profile.

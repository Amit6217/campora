# Security Policy

## Supported Versions

Security fixes are applied to the `main` branch of this repository across all three services (`campora-backend`, `campora-frontend`, `campora-chatbot`).

## Reporting a Vulnerability

**Please do not report security vulnerabilities through public GitHub issues.**

If you discover a security issue (such as an authentication bypass, authorization flaw, XSS/injection issue, or exposed credential):

1. Report it privately using GitHub's **Private Vulnerability Reporting** ("Security" tab → "Report a vulnerability"), **or**
2. Email **teamcampora@gmail.com** with:
   - Affected service/file path (`campora-backend`, `campora-frontend`, or `campora-chatbot`)
   - Steps to reproduce or proof of concept
   - Potential impact

You can expect an acknowledgment within 48 hours and updates as we investigate and patch the issue.

## Repository Security Practices

- All secrets must be loaded from `.env` files (excluded via `.gitignore`) and never committed to source control.
- Sensitive endpoints (`auth`, `admin`, `marketplace`, `shop`) enforce JWT HTTP-only cookie authentication, role/ownership middleware, `helmet`, and rate limiting.
- Production deployments should rotate all secrets (`MONGO_URI`, `JWT_SECRET`, `CLOUDINARY_*`, `GEMINI_API_KEY`, `GOOGLE_CLIENT_ID`, SMTP/SendGrid keys) and enable HTTPS (`NODE_ENV=production`).

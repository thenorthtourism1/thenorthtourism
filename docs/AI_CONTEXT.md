# AI & Team Context - The North Tourism (NORTH)
- Architecture: Layered Client-Server (Next.js frontend in client/, Node.js + Express REST API in server/, MongoDB Atlas).
- Branching: main (stable), dev (integration), feature/<STORY-ID>-short-name (e.g., feature/WS-01-home-page).
- Commit format: "^<STORY-ID^>: short description" (e.g., "NORTH-59 WS-01: add navbar").
- Security rule: NEVER commit .env files, passwords, JWT secrets, or API keys.

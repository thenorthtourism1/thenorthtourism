# The North Tourism (NORTH)
A responsive website for tourists in Gilgit-Baltistan:
places, hotels, weather, volunteers, and (later) a verified
road-status Safety Map, SOS and an AI travel assistant.
North is a safety-support tool, not an emergency authority.
## Tech stack
- client: Next.js (React)
- server: Node.js, Express, MongoDB Atlas (Mongoose)
- ai-service: Python FastAPI (later phase)
## Folder structure
client/ server/ ai-service/ docs/
## Setup
1. git clone <repo-url> && cd north
2. Server: cd server && npm install
 copy .env.example to .env and fill the values
 npm run dev
3. Client: cd client && npm install && npm run dev
## Environment variables (server/.env.example)
PORT=5000
MONGODB_URI=
JWT_SECRET=
CLIENT_URL=http://localhost:3000
## Branches and commits
- main: stable. dev: integration.
- feature/<STORY-ID>-short-name, e.g. feature/WS-01-home-page
- Commit: "<STORY-ID>: what changed", e.g. "AM-01: add sign-up API"
- Open a Pull Request into dev; another member reviews.
## Team
Faizan Haider, Shehroz Karim, Monam Zahra, Syeda Nazish Fatima
Advisor: Shehla Afzal (UMT)

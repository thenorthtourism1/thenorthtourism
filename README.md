# The North Tourism (NORTH)
A responsive website for tourists in Gilgit-Baltistan:
places, hotels, weather, volunteers, and (later) a verified
road-status Safety Map, SOS and an AI travel assistant.
North is a safety-support tool, not an emergency authority.
## Tech stack
- client: Next.js (React)
- server: Node.js, Express, MongoDB Atlas (Mongoose)
- ai-service: Python FastAPI 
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




## Safety Map & Risk-Aware Routing (`NORTH-392` / `NORTH-396`)

The North Tourism includes an interactive hazard map and risk-aware routing module for **Gilgit-Baltistan (GB), Pakistan** covering major corridors and gateways (Naran, Besham, Chilas, Jaglot, Gilgit, Skardu, and Hunza).

### Key Features
- **Road-Network Data:** OSRM road geometry stored in `ai-service/data/road_segments.json` 8 primary corridors + 32 detailed sub-segments in ai-service/data/road_segments_detailed.json with risk-aware **Dijkstra** routing.

Data credits: OpenStreetMap, OSRM, Open-Meteo, and NDMA seasonal hazard data.

- **Location Search & Hybrid Routing:** Nominatim search (across Pakistan) combined with hybrid OSRM approach routing into GB gateways.
- **Hazard & Weather Signals:** NDMA seasonal hazard CSV data and Open-Meteo weather integration served via FastAPI (`ai-service`).
- **Frontend Page:** Interactive map with hazard layer toggles, route comparison, and live GPS (`My Location`) at `/safety-map`.

### Live Deployments
- **Frontend (Next.js on Vercel):** https://thenorthtourism.vercel.app/safety-map
- **AI Service Health (FastAPI on Vercel):** https://thenorthtourism-ai.vercel.app/health
- **AI Service API Docs:** https://thenorthtourism-ai.vercel.app/docs

### Environment Variable (`client`)
- `NEXT_PUBLIC_AI_API_URL=https://thenorthtourism-ai.vercel.app` (no trailing slash)

### Linked PRs & Fixes
- **PR #32** (`feat/hazard-risk-routing` -> `dev`): Added `ai-service`, `/safety-map`, hybrid OSRM routing, Nominatim search, and GB risk-aware Dijkstra.
- **PR #33** (`dev` -> `main`): Production release of Safety Map & AI service.
- `a9bda70`: Pinned Python 3.12 and Pydantic v2 for Vercel deployment.
- `af5eee0`: Fixed `Styles/theme.css` import casing in `client/src/app/layout.js` for Linux builds.
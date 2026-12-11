# Osumare Assignments



| Folder | What it is | Port |

`backend/` | Task REST API (Node.js + Express, in-memory data) | 5000 |
frontend/` | Responsive landing page (React + Vite) | 5173 |

## Run the backend
```bash
cd backend
npm install
npm start          # or: npm run dev  (restarts when you save a file)
```
Open http://localhost:5000 — you should see a JSON message.

## Run the frontend
bash
cd frontend
npm install
npm run dev

Open http://localhost:5173

Build for production: npm run build, then `npm run preview`.

You need Node.js 18 or newer (`node -v` to check).

More details: `backend/API.md` (documentation) and `backend/REPORT.md` (approach report).

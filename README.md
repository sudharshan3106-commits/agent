# AI Skill Twin — Intelligent Career Platform

AI Skill Twin is an intelligent career platform for students and job seekers. It creates an evolving digital representation of the user's skills, achievements, projects, aptitude performance, learning progress, career goals, job preferences, and job readiness.

---

## 🎯 Architecture Overview

The system is built on a clean, decoupled full-stack architecture:

- **Frontend (`client/`)**: React, Vite, Tailwind CSS, React Router, Recharts, Lucide React, Supabase Client.
- **Backend (`server/`)**: Node.js, Express.js, REST API architecture, Supabase Admin service layer, Gemini AI service stub.
- **Database & Auth**: Supabase PostgreSQL & Supabase Authentication.

```
ai-skill-twin/
│
├── client/                      # Frontend Application (React + Vite + Tailwind)
│   ├── public/
│   ├── src/
│   │   ├── assets/              # Static assets & icons
│   │   ├── components/          # Reusable UI widgets & cards
│   │   │   ├── common/          # Badge, Button, Card, ProgressBar, DemoBanner, ModulePlaceholder
│   │   │   ├── dashboard/       # 8 Core Dashboard Cards (Twin, Readiness, Gaps, Roadmap, Aptitude, Jobs, Location, Mentor)
│   │   │   └── navigation/      # Sidebar, Navbar
│   │   ├── layouts/             # DashboardLayout (Sidebar + Navbar + Content)
│   │   ├── pages/               # 15 Route views (Home, Login, Register, Dashboard, Profile, SkillTwin, etc.)
│   │   ├── services/            # Backend API & Supabase connection services
│   │   ├── utils/               # Realistic demo dataset & formatters
│   │   ├── App.jsx              # Routing table
│   │   ├── index.css            # Tailwind directives & glassmorphic styles
│   │   └── main.jsx             # React DOM entrypoint
│   ├── index.html
│   ├── package.json
│   ├── tailwind.config.js
│   └── vite.config.js
│
├── server/                      # Backend REST API (Node.js + Express)
│   ├── config/                  # Supabase & environment configs
│   ├── controllers/             # REST controllers for health, auth, skills, jobs, aptitude, roadmap, etc.
│   ├── middleware/              # Auth validator, error handler, request logger
│   ├── routes/                  # Modular route files aggregated in index.js
│   ├── services/                # Gemini AI & Supabase data access stubs
│   ├── utils/                   # Standardized response helpers
│   ├── server.js                # Express entrypoint
│   └── package.json
│
├── .env.example                 # Environment variables template
├── .gitignore
├── package.json                 # Root script runner for concurrent dev
└── README.md
```

---

## 🚀 Getting Started

### 1. Prerequisites
- **Node.js**: v18.0+ or v20.0+
- **npm**: v9.0+

### 2. Installation
Run the root install script or install client & server dependencies:

```bash
# Option A: Install all dependencies at once
npm run install:all

# Option B: Install individually
cd server && npm install
cd ../client && npm install
```

### 3. Environment Variables
Copy `.env.example` to create your `.env` file:

```bash
cp .env.example .env
```

Configurable variables:
```env
# Backend
PORT=5000
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
GEMINI_API_KEY=your_gemini_api_key

# Frontend
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_BASE_URL=http://localhost:5000/api
```

---

## 💻 Running the Application

### Run Full Stack Concurrently
From the project root:
```bash
npm run dev
```

### Run Individually
- **Start Backend (Express Server)**:
  ```bash
  npm run dev:server
  # or
  cd server && npm run dev
  ```
  API will be live at: `http://localhost:5000`  
  Health Check: `http://localhost:5000/api/health`

- **Start Frontend (Vite React App)**:
  ```bash
  npm run dev:client
  # or
  cd client && npm run dev
  ```
  Client will be live at: `http://localhost:5173`

---

## 🧭 Frontend Routes

| Route | Page | Purpose |
|---|---|---|
| `/` | Home / Landing | Product introduction, vision & launch CTA |
| `/login` | Sign In | Student login form |
| `/register` | Sign Up | Student registration & goal setup |
| `/dashboard` | Student Dashboard | Central hub with all 8 core career metric cards |
| `/profile` | My Profile | Academic background, degree, resume & targets |
| `/skill-twin` | AI Skill Twin | Multi-vector skill breakdown & competency radar |
| `/skill-gaps` | Skill Gaps | Detected gaps against target roles with hour estimates |
| `/roadmap` | Learning Roadmap | Milestone-based learning progress & active streaks |
| `/aptitude` | Aptitude Training | Quantitative, logical, and verbal speed analytics |
| `/assessments` | Technical Assessments | Live coding challenges & algorithmic benchmarks |
| `/chatbot` | AI Career Mentor | 24/7 intelligent career co-pilot |
| `/jobs` | Job & Location Matching | Matched opportunities based on skill twin vector |
| `/job-readiness` | Job Readiness | Predictive placement scores across market tiers |
| `/interview` | AI Interview Prep | Mock interviews with real-time feedback |
| `/applications` | Applications | Job application pipeline tracker |
| `/settings` | Settings | Account security, preferences, and environment config |

---

## 📡 Backend REST API Endpoints

- `GET /api/health` — Confirms server health, uptime, and configured services.
- `POST /api/auth/register` — User registration endpoint.
- `POST /api/auth/login` — User authentication endpoint.
- `GET /api/auth/session` — Active session retrieval.
- `GET /api/profile` — Student profile and academic background.
- `GET /api/skills/twin` — AI Skill Twin multidimensional score representation.
- `GET /api/skills/gaps` — Skill gap detection against target industry roles.
- `GET /api/skills/job-readiness` — Predictive job readiness scoring.
- `GET /api/roadmap` — Adaptive learning roadmap and sprint milestones.
- `GET /api/aptitude/overview` — Aptitude test percentiles and section breakdown.
- `GET /api/assessments` — Technical assessments catalog.
- `GET /api/jobs/recommendations` — Matched jobs and hiring requirements.
- `POST /api/chatbot/message` — AI career mentor chat endpoint.
- `GET /api/interview/sessions` — Mock interview history.

---

## 🔮 Upcoming Phases (Roadmap)

1. **Supabase Database Schema & Auth**: Provision PostgreSQL tables for user profiles, skills, tests, roadmaps, and applications.
2. **Google Gemini AI Integration**: Connect AI engine for resume parsing, dynamic roadmap tailoring, real-time mock interviews, and career mentoring chatbot.
3. **Adaptive Testing Engine**: Dynamic test generation based on student performance.
4. **Recruitment & Job Feeds**: Automated job aggregation and ATS keyword matching.

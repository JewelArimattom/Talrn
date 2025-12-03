# Talrn Developer Directory

A full-stack assessment project for Talrn.com showcasing a developer directory application built with React, Tailwind CSS, Node.js, Express, and MongoDB.


## ✨ Features

- **Add Developer Profiles** — Form with validation for name, role, tech stack, and experience
- **Search & Filter** — Filter by role (Frontend/Backend/Full-Stack) or search by technology
- **Clean Modern UI** — Dark theme with custom brand colors and smooth animations
- **Toast Notifications** — Success and error feedback for all actions
- **Responsive Design** — Mobile-first layout that works on all devices
- **MongoDB Integration** — Persistent data storage with MongoDB Atlas

## 🎨 Theme Colors

The app uses a professional dark theme:

| Color | Hex | Usage |
|-------|-----|-------|
| Primary Red | `#BF092F` | Buttons, accents, highlights |
| Dark Navy | `#132440` | Background, cards |
| Light Navy | `#1e3a5f` | Hover states, borders |
| Accent Pink | `#f43f5e` | Gradients, special elements |

## 🛠 Tech Stack

### Frontend
- **React 18** — Functional components + Hooks
- **Vite** — Fast development and optimized builds
- **Tailwind CSS** — Utility-first styling with custom theme
- **React Toastify** — Toast notifications
- **Axios** — HTTP client

### Backend
- **Node.js + Express** — REST API server
- **MongoDB** — Database (via MongoDB Atlas)
- **dotenv** — Environment configuration

## 📋 Prerequisites

- Node.js 18+
- npm 9+
- MongoDB Atlas account (or local MongoDB)

## 🚀 Getting Started

### 1. Clone and install dependencies

```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

### 2. Configure environment variables

**Backend** — Copy `.env.example` to `.env`:
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/?retryWrites=true&w=majority
MONGO_DB_NAME=talrn
PORT=4000
```

**Frontend** — Copy `.env.example` to `.env`:
```env
VITE_API_BASE_URL=http://localhost:4000
```

### 3. Start the servers

```bash
# Terminal 1 — Backend
cd backend
npm run start

# Terminal 2 — Frontend
cd frontend
npm run dev
```

- Backend API: `http://localhost:4000`
- Frontend App: `http://localhost:5173`

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/developers` | Fetch all developers |
| `GET` | `/developers?role=frontend` | Filter by role |
| `GET` | `/developers?tech=react` | Search by technology |
| `POST` | `/developers` | Create a new developer |

### Sample Request

```http
POST /developers HTTP/1.1
Content-Type: application/json

{
  "name": "Jane Doe",
  "role": "frontend",
  "techStack": "React, Tailwind, TypeScript",
  "experience": 3
}
```

## 📁 Project Structure

```
Talrn/
├── backend/
│   ├── src/
│   │   ├── index.js      # Express server & routes
│   │   └── store.js      # MongoDB data layer
│   ├── .env.example
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.jsx       # Main app with routing
│   │   ├── components/
│   │   │   ├── DeveloperCard.jsx
│   │   │   ├── DeveloperForm.jsx
│   │   │   ├── DeveloperList.jsx
│   │   │   └── Filters.jsx
│   │   ├── lib/
│   │   │   └── api.js    # Axios instance
│   │   └── index.css     # Tailwind + custom styles
│   ├── tailwind.config.cjs
│   ├── .env.example
│   └── package.json
└── README.md
```

## 🎯 Assessment Requirements Checklist

- [x] Form to add developer details (Name, Role, Tech Stack, Experience)
- [x] Role dropdown (Frontend / Backend / Full-Stack)
- [x] Display list of developers in clean UI
- [x] Basic validation & responsive design
- [x] POST /developers endpoint
- [x] GET /developers endpoint
- [x] MongoDB data storage
- [x] React functional components + Hooks
- [x] Clean, readable code
- [x] README.md with setup & tech used
- [x] Search/filter by role or tech stack
- [x] Tailwind CSS styling
- [x] Toast messages (success / error)

## 📜 Available Scripts

### Backend
- `npm run start` — Run production server
- `npm run dev` — Run with nodemon (auto-reload)

### Frontend
- `npm run dev` — Start Vite dev server
- `npm run build` — Production build
- `npm run preview` — Preview production build




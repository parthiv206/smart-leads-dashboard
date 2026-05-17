# Smart Leads Dashboard

A robust, type-safe Full Stack Leads Management Dashboard built using Node.js, Express, TypeScript, React, and MongoDB. This project includes server-side pagination, advanced querying, role-based access configurations, and a clean user interface.

## 🚀 Project Architecture
- **`/backend`**: Node.js & Express server built with strict TypeScript type definitions, MongoDB schema configurations, and JWT/RBAC middleware guards.
- **`/frontend`**: React client powered by Vite, styled with Tailwind CSS utility classes, utilizing debounced user lookups and data portability structures.

---

## 🛠️ Step-by-Step Local Setup Instructions

### 1. Prerequisites
Ensure you have the following software installed on your local machine:
- **Node.js** (v20+ or newer)
- **Docker Desktop** (Active and running for container operations)

### 2. Infrastructure Setup (Database)
Fire up an isolated, local MongoDB container engine inside your Docker environment:
```bash
docker run -d --name smart-mongo -p 27017:27017 mongo:latest
```

### 3. Backend Implementation & Execution
1. Navigate into the backend room and install dependencies:
   ```bash
   cd backend
   npm install
   ```
2. Seed the database with sample pipeline data for evaluation:
   ```bash
   npx tsx src/seed.ts
   ```
3. Boot up the live development backend engine:
   ```bash
   npm run dev
   ```
*The server will mount and run smoothly on port **5001**.*

### 4. Frontend Execution & Preview
1. Open a new terminal instance and step into the frontend room:
   ```bash
   cd frontend
   npm install
   ```
2. Start the hot-reloading asset compilation engine:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to: `http://localhost:5173`

---

## 💎 Completed Assignment Requirements Checklist
- [x] **Strict Type Definitions**: Segmented structural types inside `src/types/index.ts`.
- [x] **Advanced Backend Pipeline Filters**: Compound regex query structures in `leadController.ts`.
- [x] **Backend Pagination (10 records/page)**: Server-controlled limits and offsets math.
- [x] **Identity Vault Encryption**: Pre-save automatic password hashing hooks using `bcrypt`.
- [x] **Role-Based Access Control**: Standalone route middleware guard checking for Admin status.
- [x] **Real-Time Debounced Hook**: Frontend input delay preventing API flooding.
- [x] **Data Portability**: Browser-native CSV spreadsheet compiler and down-loader.
- [x] **Isolated Snapshot Environment**: Configuration `Dockerfile` layout.

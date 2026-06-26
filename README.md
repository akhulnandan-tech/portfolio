# Portfolio

Personal portfolio website built with React, Node.js, Express, and MongoDB.

## Prerequisites

- Node.js v18+
- MongoDB (running locally on port 27017)

## Setup

```bash
# 1. Clone the repo
git clone <repo-url>
cd portfolio

# 2. Install dependencies
cd frontend && npm install
cd ../backend && npm install

# 3. Configure environment
cp backend/.env.example backend/.env
# Edit backend/.env with your details

# 4. Seed sample blog posts
cd backend && npm run seed

# 5. Start backend (terminal 1)
cd backend && npm start

# 6. Start frontend (terminal 2)
cd frontend && npm run dev
```

Open http://localhost:5173

## Admin Dashboard

Visit http://localhost:5173/admin — password is set in `backend/.env` as `ADMIN_PASSWORD`.

# ShortURL — MERN URL Shortener

A compact, resume-ready URL shortener built with React, Node.js, Express, MongoDB, JWT, and Tailwind CSS.

## Features
- JWT register/login
- Protected dashboard
- Create unique short URLs
- Redirect short URLs to original URLs
- Click-count tracking
- View URL history
- Delete URLs
- Responsive Tailwind UI

## Project structure
- `server/` — Express REST API and redirect service
- `client/` — React + Vite frontend

## Run locally

### Server
```bash
cd server
npm install
cp .env.example .env
# Set MONGODB_URI and JWT_SECRET
npm run dev
```

### Client
```bash
cd client
npm install
npm run dev
```

The frontend expects the API at `http://localhost:5000/api` by default.

## Environment
Server `.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/shorturl
JWT_SECRET=replace_with_a_long_random_secret
CLIENT_URL=http://localhost:5173
BASE_URL=http://localhost:5000
```

For deployment, set `BASE_URL` to the public server URL and `CLIENT_URL` to the public frontend URL.

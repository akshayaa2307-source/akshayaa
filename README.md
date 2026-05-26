# Antigravity — Production-Grade Modular AI Chatbot Platform

Antigravity is an enterprise-level, production-grade, highly scalable AI Chatbot SaaS platform (similar to ChatGPT) designed using a clean, stateless architecture. 

It is engineered with a **React.js + Vite** frontend and a **Node.js + Express** backend, scaling seamlessly across thousands of active sessions via **Redis Pub/Sub** caching adapters and **PostgreSQL** relational schemas.

---

## 🚀 Key Architectural Strengths

- **Stateless API Web Nodes**: Enables infinite horizontal scaling.
- **SSE Stream Engine**: Direct server-sent events for instant response chunking matching ChatGPT.
- **Self-Healing AI Pipeline**: Prompt presets, automated fallback logs, and context windows validation.
- **Failproof Redis Layer**: Configured with automated in-memory Map fallbacks if a local Redis node is unavailable.
- **Security-First Headers**: Helmet integrations, dynamic rate-limiting throttles, and JWT token rotation.

---

## 📂 Tech Stack Overview

### Frontend
- **Framework**: React 18, Vite, TypeScript
- **State Management**: Zustand
- **Caching**: TanStack React Query
- **Styling**: Tailwind CSS, Lucide Icons, Custom Premium Glassmorphic system
- **Protocols**: Axios (with auto token rotation interceptors), Socket.IO client

### Backend
- **Server Framework**: Node.js, Express, TypeScript
- **Database ORM**: Prisma Client (PostgreSQL)
- **Fast cache & session metrics**: Redis (with memory fallback client)
- **Telemetry logging**: Winston Logger
- **Security**: Bcrypt, Helmet, CORS, Express Rate Limit, JsonWebToken

---

## 🛠️ Rapid Installation & Development

To spin up the entire application stack locally using Docker Compose, execute a single command:

```bash
docker-compose up --build
```

This starts:
1. **Frontend UI** at [http://localhost:3000](http://localhost:3000)
2. **Backend API Server** at [http://localhost:5000](http://localhost:5000)
3. **PostgreSQL Relational DB** on port `5432`
4. **Redis Cache** on port `6379`

### Running Manually

#### 1. Database Setup
Ensure you have PostgreSQL running. Run Prisma migrations inside `/backend`:
```bash
cd backend
npm install
npx prisma migrate dev
```

#### 2. Start API Server
```bash
npm run dev
```

#### 3. Start Frontend Client
```bash
cd ../frontend
npm install
npm run dev
```

---

## 🛡️ Production & Scalability Best Practices

### 1. Scaling Node instances
In high load production systems, deploy behind a Load Balancer (such as Nginx Ingress Controller).
The Node server processes are completely stateless:
- **WebSocket state** uses the `socket.io-redis` adapter so users on different nodes receive broadcast notifications seamlessly.
- **Token telemetry** is stored in PostgreSQL and cached using Redis.

### 2. High-Performance Caching
- **Redis Service**: Configured to cache API requests, blacklist expired JWT tokens, and throttle rate-limiting limits.
- **Fallback Client**: Integrated with an automatic high-performance Map fallback to preserve operations on connection drops.

### 3. JWT Tokens Rotation & Expiry
- Access tokens expire in `15 minutes`.
- Refresh tokens expire in `7 days`.
- On expiry, Axios interceptors auto-request a token refresh. Old sessions are immediately revoked to prevent replay attacks.

---

## 📋 Key API Specifications

### Auth Endpoints
- `POST /api/auth/register` — Create user account
- `POST /api/auth/login` — Sign in and receive credentials
- `POST /api/auth/refresh` — Issue rotated access tokens
- `POST /api/auth/logout` — Invalidate user sessions

### Conversations
- `GET /api/chat/conversations` — Fetch historic dialog channels
- `POST /api/chat/conversations` — Start a new active chat room
- `DELETE /api/chat/conversations/:id` — Soft-delete dialogue session
- `POST /api/chat/send` — Post prompt input and establish Server-Sent Events (SSE) text stream

### Admin telemetry
- `GET /api/admin/analytics` — Aggregate counts, token logs, active active workloads
- `GET /api/admin/users` — Fetch platform profiles list

---

> [!NOTE]
> Designed and built for maximum throughput, Antigravity AI is startup-ready and prepared for rapid enterprise deployment.

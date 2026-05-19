# ✈️ BidPilot AI — Cinematic Preconstruction Estimating SaaS Engine

[![Next.js Version](https://img.shields.io/badge/Next.js-16.2--App--Router-black?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org)
[![React Version](https://img.shields.io/badge/React-19.2--RC-blue?style=for-the-badge&logo=react&logoColor=white)](https://reactjs.org)
[![MongoDB Mongoose](https://img.shields.io/badge/Database-MongoDB%20%7C%20Mongoose-emerald?style=for-the-badge&logo=mongodb&logoColor=white)](https://mongoosejs.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-blue?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS v4](https://img.shields.io/badge/Styling-Tailwind%20CSS%20v4-orange?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

BidPilot AI is a high-fidelity, enterprise-grade preconstruction, takeoff, and estimating SaaS engine designed to eliminate manual blueprint scaling, scope omissions, and outdated estimating spreadsheets. 

Built with **Next.js 16 (App Router)**, **React 19**, **Mongoose/MongoDB**, and styled with custom cinematic glassmorphic elements, it offers a high-end visual workspace coupled with standard production-ready security patterns.

---

## 🎨 Cinematic Architectural Aesthetics

BidPilot AI implements a highly optimized, custom design system built entirely from scratch:
* **Cinematic Dark Theme**: Root color architecture (`#0a0d14` and `#07090e`) mapped with CSS variables, glowing vector blueprint grids, and radial halos to evoke a sleek, terminal-like atmosphere.
* **Micro-Interactions**: Smooth scroll triggers, holographic blueprints, active timeline guides, and floating physics-based particle elements compiled using **Framer Motion**.
* **Zero-Scroll Auth Ports**: Authentication interfaces (`/sign-in`, `/sign-up`, `/forgot-password`) strictly engineered to align within the layout viewport (`h-screen overflow-hidden`) with a standalone high-conversion visual layout.

---

## 🏗️ System & Authentication Pipeline

```mermaid
graph TD
    Client[Client Browser] -->|Google One-Tap / Form Submit| API[Next.js Secure Route Handler]
    API -->|Connect Cache| DB[(MongoDB Atlas via Mongoose)]
    API -->|Bcrypt Verify / JWT Sign| Token[Generate HTTP-Only JWT Cookie]
    Token -->|Cookie Verified| Dashboard[Redirect to /dashboard]
```

### Authentication Details:
1. **Credentials Flow**: 
   - User profiles are serialized and securely persisted in MongoDB with passwords hashed using **BcryptJS (12 salt rounds)**.
   - Upon sign-in, the API generates a cryptographically signed **JWT token** utilizing `jsonwebtoken`.
   - The token is dispatched in a secure, server-side **HTTP-Only cookie**, defending the session against XSS and token-theft vector attacks.
2. **Google Single Sign-On**:
   - Integrates Google Identity Services (GSI) Client SDK on the frontend.
   - Verification is processed securely on our server using Google's official `google-auth-library`.
   - Matches credentials dynamically inside the DB to automatically provision or log in users on the fly.

---

## 📂 Codebase Directory Layout

```text
BidPilot AI/
├── src/
│   ├── app/                    # Next.js App Router Page Ecosystem
│   │   ├── api/                # Core API Routing
│   │   │   └── auth/           # Secure Authentication Pipeline
│   │   │       ├── sign-in/    # Verify credentials & issue secure JWT cookie
│   │   │       ├── sign-up/    # Bcrypt password hashing & user serialization
│   │   │       ├── google/     # Server-side Google ID Token verification
│   │   │       └── forgot-password/ # Recover password trigger API
│   │   ├── dashboard/          # Glassmorphic Estimator Dashboard Workspace
│   │   ├── demo/               # High-fidelity project takeoff simulator
│   │   ├── features/           # Dynamic visual showcase layout
│   │   ├── forgot-password/    # Minimal standalone password recovery form
│   │   ├── pricing/            # Interactive tier pricing gate
│   │   ├── sign-in/            # Standalone portal login UI
│   │   ├── sign-up/            # Standalone portal registration UI
│   │   ├── solutions/          # Specialized contractor solution pages
│   │   ├── workflow/           # Scrolling blueprint execution pipeline
│   │   ├── globals.css         # CSS variables, grids, and cinematic keyframes
│   │   └── layout.tsx          # Dynamic root viewport configuration
│   ├── components/             # Reusable UI Architecture
│   │   ├── Navbar.tsx          # Scroll-aware dynamic backdrop-blur navigation
│   │   ├── Footer.tsx          # Modular cinematic bottom directory
│   │   └── Logo.tsx            # Custom SVG vector brand layout
│   ├── lib/                    # Core Infrastructure Utilities
│   │   └── mongodb.ts          # Mongoose connection cache helper
│   └── models/                 # Mongoose Database Schemas
│       └── User.ts             # User Profile schema & validator models
```

---

## 📋 API Endpoints Specification

| Method | Endpoint | Description | Payload Schema | Security |
| :--- | :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/sign-up` | Registers a new account | `{ name, email, password }` | Anonymous, Bcrypt Hashed |
| **POST** | `/api/auth/sign-in` | Validates credentials & logs in user | `{ email, password }` | Set-Cookie (`HTTP-Only JWT`) |
| **POST** | `/api/auth/google` | Authenticates Google credential token | `{ credential }` | Google OAuth Ticket Verify |
| **POST** | `/api/auth/forgot-password` | Requests password recovery link | `{ email }` | Anonymous, Security Obfuscated |

---

## 🚀 Local Development Setup

### System Prerequisites
* **Node.js**: v18.x or higher (LTS recommended)
* **MongoDB**: A local instance or a free MongoDB Atlas shared cluster

### 1. Repository Setup & Dependencies
```bash
git clone https://github.com/sheik7339/BidPilot-SaaS.git
cd BidPilot-SaaS
npm install
```

### 2. Environment Configurations
Configure a secure `.env.local` file inside the root folder:
```env
# MongoDB Connection String
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxxx.mongodb.net/bidpilot?retryWrites=true&w=majority

# JWT Cryptographic Secret Key
JWT_SECRET=use_a_strong_random_hash_key_here

# Google OAuth Setup (Optional)
GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
```

### 3. Running Dev Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) inside your browser to start building!

### 4. Compiling & Production Build
```bash
# Build production bundle with optimized static compilation
npm run build

# Start production server
npm run start
```

---

## 📄 License & Compliance

Licensed under the [MIT License](LICENSE). Built for high-volume estimative workflows in global preconstruction industries.

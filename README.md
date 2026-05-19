# ✈️ BidPilot AI — Construction Estimating Rebuilt with AI

BidPilot AI is a cinematic, enterprise-grade preconstruction and estimating SaaS platform designed to eliminate manual workflows for modern construction teams, estimators, and builders. By combining state-of-the-art OCR parsing, CSI division classification, and automated scope gap detection, BidPilot AI reduces estimating time by up to 80% while improving bid accuracy.

---

## ✨ Features & Capabilities

* **🧠 AI-Powered Project Analysis**: Multi-format spec scanning and OCR parsing. Upload plans (PDF, CAD, Images) to extract raw data instantly.
* **🏷️ Automated CSI Classification**: Intelligently parses project scopes and categorizes them into standard CSI divisions.
* **🔍 Scope Gap & Risk Detection**: Locates missing bid items, omissions, and potential project risks in digital blueprints before they cost money.
* **📈 Smart Estimator Hub**: Fully editable estimate spreadsheets with live pricing suggestions, historical calculation engines, and current market rates.
* **📋 Automated RFI & Proposal Suite**: Generates stunning contractor-ready proposal drafts, RFIs, and Schedule of Values exports in seconds.
* **📊 Cinematic Analytics Dashboard**: Premium dark-mode glassmorphic dashboard visualizing active bids, AI accuracy tracking (99.8%), and real-time project metrics.

---

## 🎨 Design System & Aesthetics

BidPilot AI uses a cinematic, custom-crafted visual layout with **dark glassmorphism** that wows construction professionals at first glance:
* **Background Atmosphere**: Deep base colors (`#0a0d14` and `#07090e`) overlayed with architectural blueprint grids and soft glowing radial halos.
* **Brand Accents**: Vibrant construction orange (`#f97316`) and blueprint blues, representing construction reliability paired with state-of-the-art AI.
* **Dynamic Micro-animations**: Handcrafted custom floating particles, blueprint scanning lasers, hover transitions, and animated logo clouds using **Framer Motion**.
* **Premium Typography**: High-fidelity modern typography layouts prioritizing readability and structural spacing.

---

## 📂 Project Architecture

The codebase follows the Next.js App Router pattern:

```text
BidPilot AI/
├── public/                # Static assets & public vectors
├── src/
│   ├── app/               # Next.js App Router Page Ecosystem
│   │   ├── api/           # Backend API Handlers (MongoDB & Auth)
│   │   │   └── auth/
│   │   │       ├── sign-in/         # Credentials verification & JWT cookie issuer
│   │   │       ├── sign-up/         # Bcrypt password hashing & user creation
│   │   │       ├── forgot-password/ # Password reset handler
│   │   │       └── google/          # Google ID Token OAuth verification
│   │   ├── dashboard/     # Premium Estimator Dashboard Workspace
│   │   ├── demo/          # Live project takeoff simulator
│   │   ├── features/      # Cinematic product feature showcases
│   │   ├── forgot-password/ # Standalone password recovery page
│   │   ├── pricing/       # Subscription plans & starter gates
│   │   ├── sign-in/       # Standalone enterprise login portal
│   │   ├── sign-up/       # Standalone free trial registration
│   │   ├── solutions/     # Vertical industry roles (Estimators, GCs, Subs)
│   │   ├── workflow/      # Step-by-step AI takeoff roadmap
│   │   ├── globals.css    # Premium CSS design system, typography, & keyframes
│   │   ├── layout.tsx     # Persistent layout frame
│   │   └── page.tsx       # Interactive landing page with rich sections
│   ├── components/        # High-reusability UX widgets
│   │   ├── Navbar.tsx     # Blended backdrop-blur navigation menu
│   │   ├── Footer.tsx     # Cinematic, multi-link footer
│   │   └── Logo.tsx       # Custom SVG constructor branding logo
│   ├── lib/               # Utility functions & Database connections
│   │   └── mongodb.ts     # Mongoose connection cache helper
│   └── models/            # Database Mongoose Schemas
│       └── User.ts        # Secure User model definition
├── package.json           # Next.js v16, React v19, TailwindCSS v4 configurations
├── tsconfig.json          # TypeScript definitions
└── next.config.ts         # Next.js compiler parameters
```

---

## 🛠️ Technology Stack

* **Framework**: Next.js 16.2 (App Router)
* **Runtime & UI**: React 19.2
* **Database**: MongoDB (via Mongoose)
* **Authentication**: JWT Cookies, BcryptJS, Google One-Tap Login (via Google Identity Services)
* **Styling**: Tailwind CSS v4 + PostCSS
* **Icons**: Lucide React
* **Animations**: Framer Motion
* **Language**: TypeScript

---

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org) (v18.x or newer recommended)
* [Git](https://git-scm.com) installed on your local machine
* A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) free cluster database

### Installation & Configuration

1. **Clone the Repository**:
   ```bash
   git clone https://github.com/sheik7339/BidPilot-AI.git
   cd BidPilot-AI
   ```

2. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_signing_key

   # Google Sign-In Setup (Optional)
   GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
   NEXT_PUBLIC_GOOGLE_CLIENT_ID=your_google_oauth_client_id.apps.googleusercontent.com
   ```

3. **Install Dependencies**:
   ```bash
   npm install
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser to experience BidPilot AI locally!

5. **Build for Production**:
   ```bash
   npm run build
   ```

---

## 📄 License

This project is licensed under the MIT License.

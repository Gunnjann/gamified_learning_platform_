<div align="center">

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=700&size=36&pause=1000&color=6C63FF&center=true&vCenter=true&width=600&lines=Welcome+to+LoopyL+%F0%9F%94%81;Learn+C+%26+C%2B%2B+the+fun+way!;Code.+Play.+Level+Up." alt="Typing SVG" />

<br/>

<p>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" />
</p>

<p>
  <img src="https://img.shields.io/badge/license-MIT-green?style=flat-square" />
  <img src="https://img.shields.io/badge/version-2.0.0-blue?style=flat-square" />
  <img src="https://img.shields.io/badge/PRs-welcome-brightgreen?style=flat-square" />
  <img src="https://img.shields.io/badge/Made%20with-%E2%9D%A4%EF%B8%8F-red?style=flat-square" />
</p>

<br/>

> **LoopyL** is a gamified learning platform for mastering **C and C++** — where every lesson earns XP, every challenge levels you up, and every streak keeps you coming back. Because learning to code should feel like playing a game. 🎮

<br/>

</div>

---

## ✨ What makes LoopyL different?

Most coding tutorials are... boring. LoopyL fixes that.

- 📚 **Structured Learning Paths** — curated C/C++ courses from zero to advanced
- ⚡ **XP & Leveling System** — earn experience points for every lesson you complete
- 🔥 **Daily Streaks** — build habits, track consistency, don't break the chain
- 🏆 **Achievements** — unlock badges as you hit milestones
- 🎮 **Mini Games** — memory card game and quiz battles to reinforce concepts
- 🥇 **Global Leaderboard** — compete with others on XP ranking
- 💻 **Coding Challenges** — practice problems with hints and expected outputs

---

## 🖥️ Screenshots

<div align="center">

| Dashboard | Learning Paths | Leaderboard |
|---|---|---|
| XP progress, streak, daily goals | Browse C/C++ courses | Global XP ranking |

| Memory Game | Achievements | Coding Practice |
|---|---|---|
| Flip cards to match C++ keywords | Unlock badges | Tackle challenges with hints |

</div>

---

## 🏗️ Tech Stack

<table>
<tr>
<td valign="top" width="50%">

### 🎨 Frontend
| Technology | Purpose |
|---|---|
| **React 18** | UI framework |
| **TypeScript** | Type safety |
| **TailwindCSS** | Utility-first styling |
| **Radix UI** | Accessible components |
| **TanStack Query v5** | Server state management |
| **React Hook Form + Zod** | Form validation |
| **Wouter** | Lightweight routing |
| **Framer Motion** | Smooth animations |
| **Lucide React** | Icon library |

</td>
<td valign="top" width="50%">

### ⚙️ Backend
| Technology | Purpose |
|---|---|
| **Node.js + Express.js** | Server framework |
| **TypeScript** | Type safety |
| **Passport.js** | Authentication (LocalStrategy) |
| **express-session** | Session management |
| **memorystore** | In-memory session store |
| **Node crypto (scrypt)** | Password hashing |
| **Zod** | Server-side validation |
| **Vite (middleware mode)** | Dev server integration |
| **esbuild** | Production bundler |

</td>
</tr>
</table>

---

## 📁 Project Structure

```
loopyl/
├── client/                     # React frontend (Vite)
│   └── src/
│       ├── components/         # Reusable UI components
│       │   └── ui/             # Radix UI + Tailwind components
│       ├── hooks/
│       │   └── use-auth.tsx    # Auth context + React Query
│       ├── lib/
│       │   └── queryClient.ts  # TanStack Query setup
│       └── pages/
│           ├── auth-page.tsx       # Login & Register
│           ├── dashboard.tsx       # Home with XP & streak
│           ├── learning-paths.tsx  # Course catalogue
│           ├── lessons.tsx         # Lesson viewer
│           ├── practice.tsx        # Coding challenges
│           ├── mini-games.tsx      # Game hub
│           ├── memory-game.tsx     # Card flip game
│           ├── quiz-game.tsx       # Multiple choice quiz
│           ├── achievements.tsx    # Badge collection
│           └── leaderboard.tsx     # Global ranking
│
├── server/                     # Express backend
│   ├── index.ts                # Server entry + Vite middleware
│   ├── routes.ts               # All API endpoints
│   ├── auth.ts                 # Passport.js configuration
│   └── storage.ts              # In-memory data store
│
└── shared/
    └── schema.ts               # Shared TypeScript types + Zod schemas
```

---

## 🔐 Authentication Flow

```
User submits login form
        │
        ▼
React Hook Form + Zod validation (client)
        │
        ▼
POST /api/login → Passport LocalStrategy
        │
        ▼
Fetch user by username → scrypt hash comparison
(timingSafeEqual — timing attack prevention)
        │
        ▼
req.login() → Session created (express-session)
        │
        ▼
updateUserStreak() → Streak logic runs
        │
        ▼
User object returned (password field stripped)
        │
        ▼
React Query cache updated → Navigate to /dashboard
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>= 18.x`
- npm `>= 9.x`

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Gunnjann/Gamified-Learning-Platform.git
cd Gamified-Learning-Platform

# 2. Install dependencies
npm install

# 3. Set up environment variables (optional but recommended)
echo "SESSION_SECRET=your_super_secret_key_here" > .env

# 4. Start the development server
npm run dev
```

> The app runs on **http://localhost:5000** — both the frontend and API on one port. No proxy needed. ✅

### Build for Production

```bash
# Build frontend + compile server
npm run build

# Start production server
npm start
```

---

## 🌐 API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| `POST` | `/api/register` | Register new user | ❌ |
| `POST` | `/api/login` | Login | ❌ |
| `POST` | `/api/logout` | Logout | ✅ |
| `GET` | `/api/user` | Get current user | ✅ |
| `GET` | `/api/learning-paths` | All learning paths | ❌ |
| `GET` | `/api/learning-paths/:id/lessons` | Lessons in a path | ❌ |
| `GET` | `/api/lessons/:id` | Single lesson | ❌ |
| `POST` | `/api/users/:userId/progress` | Mark lesson complete | ✅ |
| `GET` | `/api/users/:userId/progress` | Get all progress | ✅ |
| `GET` | `/api/coding-challenges` | All challenges | ❌ |
| `GET` | `/api/achievements` | All achievements | ❌ |
| `GET` | `/api/users/:userId/achievements` | User achievements | ✅ |
| `GET` | `/api/leaderboard` | Global XP ranking | ❌ |
| `GET` | `/api/mini-games` | Available games | ❌ |
| `GET` | `/api/daily-goals` | Today's goals | ✅ |

---

## 🎮 Features Deep Dive

<details>
<summary><b>⚡ XP & Leveling System</b></summary>
<br/>

Each lesson awards XP based on difficulty (15–35 XP). Leveling follows a simple linear formula:

```
level = Math.floor(totalXP / 100) + 1
```

So Level 2 = 100 XP, Level 3 = 200 XP, and so on. The dashboard shows a real-time progress bar toward your next level.

</details>

<details>
<summary><b>🔥 Daily Streak Tracking</b></summary>
<br/>

On every login, the streak logic checks your `lastLogin` date:
- **Yesterday** → streak increments 🔥
- **Today** → no change (already counted)
- **2+ days ago** → streak resets to 1 😅

Build a habit. Don't break the chain.

</details>

<details>
<summary><b>🎴 Memory Game</b></summary>
<br/>

A card flip game using C/C++ keywords as pairs. Fewer moves = more XP. Entirely client-side — no API calls. Tests your knowledge while you play.

</details>

<details>
<summary><b>🧠 Quiz Game</b></summary>
<br/>

Timed multiple-choice questions on C/C++ concepts. A countdown timer per question keeps the pressure on. Final XP reward scales with your score percentage.

</details>

<details>
<summary><b>🛡️ Security Measures</b></summary>
<br/>

- Passwords hashed with **scrypt** + random salt (Node.js built-in `crypto`)
- **`timingSafeEqual`** used for hash comparison — prevents timing attacks
- Session cookies are **`httpOnly`** (no JS access) and **`secure`** in production
- Input validated with **Zod** on every endpoint
- Authorization: 401 for unauthenticated, 403 for unauthorized (correctly separated)
- Password field **never returned** in API responses

</details>

---

## 🗺️ Roadmap

- [ ] 🐘 PostgreSQL database integration (replacing in-memory storage)
- [ ] ⚡ Real C/C++ code execution sandbox (Judge0 / Piston API)
- [ ] 📧 Email verification on registration
- [ ] 🔑 Password reset via email
- [ ] 🛡️ Rate limiting on auth endpoints
- [ ] 📱 Mobile responsive improvements
- [ ] 🌙 Dark / light theme toggle
- [ ] 👥 Friend system and private leaderboards
- [ ] 📊 Learning analytics dashboard

---

## 🤝 Contributing

Contributions are what make the open source community amazing. Any contributions are **greatly appreciated**!

```bash
# 1. Fork the repo
# 2. Create your feature branch
git checkout -b feature/AmazingFeature

# 3. Commit your changes
git commit -m 'Add some AmazingFeature'

# 4. Push to the branch
git push origin feature/AmazingFeature

# 5. Open a Pull Request
```

---

## 📜 License

Distributed under the **MIT License**. See `LICENSE` for more information.

---

<div align="center">

**Made with 💜 for C/C++ learners everywhere**

<br/>

*"The best way to learn programming is to write programs."* — Brian Kernighan

<br/>

⭐ **If you found this useful, drop a star!** ⭐

</div>

# DevIdea Vault 💡

A lightweight, **secure**, and private app to capture, organize, and evolve development ideas into real projects.

## 🔒 Security & Privacy

**Your ideas are confidential and protected:**

- 🔐 Password-protected login required
- 🔑 SHA-256 password hashing
- 💾 All data stored locally on your device
- ⏰ 24-hour session timeout
- 🚪 Secure logout functionality

**Important:** Your password cannot be recovered. Keep it safe!

## 🎯 The Core Problem It Solves

Developers constantly have ideas (app ideas, feature thoughts, startup concepts, code optimizations, "I'll build this later" notes), but these ideas are scattered and often forgotten. **DevIdea Vault** turns raw ideas into actionable development plans - **privately and securely**.

## ✨ Features

### 0️⃣ Secure Authentication

- First-time setup with username and password
- Secure login system
- Session management (24-hour auto-logout)
- Client-side encryption

### 1️⃣ Idea Capture (Fast)

- Quick form to capture ideas with title, description, category, priority, and status
- Tag system for organization
- Faster than opening a notes app

### 2️⃣ Idea Evolution

Each idea can grow through stages:

- Problem statement
- Target users
- Tech stack
- MVP scope
- Monetization idea
- Risks

You don't need to fill everything at once!

### 3️⃣ Tags & Filters

- Tag your ideas (react, ai, side-project, client, saas)
- Filter by priority, status, tech stack, time to build
- Search functionality

### 4️⃣ Decision Helper

Score each idea based on:

- Pain level (1-5)
- Market potential (1-5)
- Ease to build (1-5)
- Auto-calculated total score to help you decide what to build next

### 5️⃣ Action Mode

One "Start This Idea" button:

- Locks MVP scope
- Creates task checklist
- Simple roadmap
- Notes section
- Prevents endless thinking!

## 🛠️ Tech Stack

- **Next.js 15** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Local Storage** - Data persistence (no backend needed for MVP)

## 🚀 Getting Started

First, install dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

**First-time setup:**

1. Create a username and password (min 6 characters)
2. Confirm your password
3. Click "Secure My Vault"
4. Start adding ideas!

## 📁 Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ActionMode.tsx
│   ├── AuthGate.tsx         ← Authentication component
│   ├── FilterBar.tsx
│   ├── IdeaCard.tsx
│   ├── IdeaEvolutionForm.tsx
│   └── IdeaForm.tsx
├── lib/
│   ├── auth.ts              ← Authentication logic
│   └── storage.ts
├── hooks/
│   └── useIdeas.ts
└── types/
    └── index.ts
```

## 📝 Usage

1. **Login**: Enter your username and password (or set up on first visit)
2. **Capture an Idea**: Click "+ New Idea" to quickly add your idea
3. **View Ideas**: Browse your ideas in the grid view
4. **Evolve Your Idea**: Click on an idea and go to "Evolution" tab to flesh it out
5. **Score It**: Use the Decision Helper to evaluate your idea
6. **Take Action**: When ready, go to "Action Mode" and click "Start This Idea"
7. **Logout**: Click "Logout" to secure your session
8. **Track Progress**: Add tasks, update roadmap, and take notes

## 🎨 Features Highlights

- ✅ 🔒 **Secure password protection**
- ✅ Fast idea capture
- ✅ Comprehensive filtering and search
- ✅ Idea evolution tracking
- ✅ Decision scoring system with ranking
- ✅ Action mode with task management
- ✅ Progress tracking
- ✅ Fully responsive design
- ✅ Private and local storage

## 🔐 Security Features

- **Password Protection**: SHA-256 hashed passwords
- **Session Management**: 24-hour auto-logout
- **Local Storage**: All data stays on your device
- **Secure Logout**: Manual logout anytime
- **No Backend**: No data sent to external servers

## 🔮 Future Enhancements

- Export ideas to Markdown/JSON
- Supabase/Firebase integration for cloud sync (with encryption)
- Two-factor authentication
- Password recovery options
- Collaboration features (with end-to-end encryption)
- GitHub integration
- AI-powered suggestions

## 📄 License

MIT

---

Built with ❤️ for developers who have too many ideas and need to actually ship them! 🚀

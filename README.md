# DevIdea Vault 💡

A lightweight app to capture, organize, and evolve development ideas into real projects.

## 🎯 The Core Problem It Solves

Developers constantly have ideas (app ideas, feature thoughts, startup concepts, code optimizations, "I'll build this later" notes), but these ideas are scattered and often forgotten. **DevIdea Vault** turns raw ideas into actionable development plans.

## ✨ Features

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

## 📁 Project Structure

```
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ActionMode.tsx
│   ├── FilterBar.tsx
│   ├── IdeaCard.tsx
│   ├── IdeaEvolutionForm.tsx
│   └── IdeaForm.tsx
├── hooks/
│   └── useIdeas.ts
├── lib/
│   └── storage.ts
└── types/
    └── index.ts
```

## 📝 Usage

1. **Capture an Idea**: Click "+ New Idea" to quickly add your idea
2. **View Ideas**: Browse your ideas in the grid view
3. **Evolve Your Idea**: Click on an idea and go to "Evolution" tab to flesh it out
4. **Score It**: Use the Decision Helper to evaluate your idea
5. **Take Action**: When ready, go to "Action Mode" and click "Start This Idea"
6. **Track Progress**: Add tasks, update roadmap, and take notes

## 🎨 Features Highlights

- ✅ Fast idea capture
- ✅ Comprehensive filtering and search
- ✅ Idea evolution tracking
- ✅ Decision scoring system
- ✅ Action mode with task management
- ✅ Progress tracking
- ✅ Fully responsive design
- ✅ No backend required (uses localStorage)

## 🔮 Future Enhancements

- Export ideas to Markdown/JSON
- Supabase/Firebase integration for cloud sync
- Collaboration features
- GitHub integration
- AI-powered suggestions

## 📄 License

MIT

---

Built with ❤️ for developers who have too many ideas and need to actually ship them! 🚀

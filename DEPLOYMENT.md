# 🚀 Deployment Guide

## 📦 Push to GitHub

### Step 1: Create a new repository on GitHub

1. Go to https://github.com/new
2. Repository name: `devidea-vault`
3. Description: "A lightweight app to capture, organize, and evolve development ideas into real projects"
4. Set to **Public** (or Private if you prefer)
5. **Do NOT initialize with README, .gitignore, or license** (we already have them)
6. Click "Create repository"

### Step 2: Push your code

Run these commands in your terminal:

```bash
# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/devidea-vault.git

# Push to GitHub
git branch -M main
git push -u origin main
```

---

## 🌐 Deploy to Vercel

### Option 1: Deploy via Vercel Dashboard (Easiest)

1. Go to https://vercel.com
2. Sign in with GitHub
3. Click "Add New" → "Project"
4. Import your `devidea-vault` repository
5. Vercel will auto-detect Next.js settings:
   - **Framework Preset**: Next.js
   - **Build Command**: `npm run build`
   - **Output Directory**: `.next`
   - **Install Command**: `npm install`
6. Click "Deploy"
7. Done! Your app will be live in ~2 minutes 🎉

### Option 2: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Your account
# - Link to existing project? No
# - Project name? devidea-vault
# - Directory? ./
# - Override settings? No

# Deploy to production
vercel --prod
```

---

## ✅ After Deployment

Your app will be live at: `https://devidea-vault.vercel.app`

### Features that work automatically:

- ✅ Automatic HTTPS
- ✅ Global CDN
- ✅ Auto-deploy on git push
- ✅ Preview deployments for branches
- ✅ Serverless functions (if needed later)

### Important Notes:

- LocalStorage works perfectly on Vercel
- All data is stored in the user's browser
- Each user has their own local data
- No backend/database needed

---

## 🔄 Continuous Deployment

Once connected to GitHub, Vercel will automatically:

- Deploy when you push to `main` branch
- Create preview deployments for pull requests
- Show build status in GitHub

---

## 📱 Share Your App

After deployment, share your live link:

```
https://devidea-vault.vercel.app
```

Or use Vercel's custom domain feature to add your own domain!

---

## 🛠️ Useful Commands

```bash
# Check git status
git status

# Stage changes
git add .

# Commit changes
git commit -m "Your commit message"

# Push to GitHub
git push

# View Vercel deployments
vercel ls

# View deployment logs
vercel logs
```

---

**Need help?** Check:

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Deployment](https://nextjs.org/docs/deployment)

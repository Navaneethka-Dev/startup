# 🚀 QDine Deployment Guide

## Overview
This guide covers deploying QDine to:
- **Railway** for the backend API + PostgreSQL database
- **Vercel** for the frontend React application

---

## Part 1: Deploy Backend to Railway

### Step 1: Create Railway Account
1. Go to [railway.app](https://railway.app)
2. Sign up with GitHub (recommended)

### Step 2: Create New Project
1. Click **"New Project"**
2. Select **"Deploy from GitHub repo"**
3. Connect your GitHub account if not already connected
4. Select your `Qdine-pe` repository

### Step 3: Add PostgreSQL Database
1. In your Railway project, click **"+ New"**
2. Select **"Database"** → **"Add PostgreSQL"**
3. Railway will provision a PostgreSQL instance
4. Copy the `DATABASE_URL` from the **Variables** tab

### Step 4: Configure Backend Service
1. Click on your backend service
2. Go to **"Settings"** tab
3. Set **Root Directory** to: `server`
4. Go to **"Variables"** tab and add:

```env
NODE_ENV=production
DATABASE_URL=<paste from PostgreSQL service>
JWT_SECRET=<generate a random 32+ character string>
FRONTEND_URL=https://your-vercel-app.vercel.app
```

### Step 5: Deploy
1. Railway will auto-deploy on every push to main
2. Your backend URL will be like: `https://qdine-production.up.railway.app`

### Step 6: Run Migrations
After deployment, run migrations from Railway CLI or dashboard:
```bash
railway run npm run db:migrate
railway run npm run db:seed
```

---

## Part 2: Deploy Frontend to Vercel

### Step 1: Create Vercel Account
1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub

### Step 2: Import Project
1. Click **"Add New..."** → **"Project"**
2. Select your `Qdine-pe` repository
3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `./` (leave empty)
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

### Step 3: Add Environment Variables
In the Vercel project settings, add:

```env
VITE_API_URL=https://your-railway-backend.up.railway.app
```

### Step 4: Deploy
1. Click **"Deploy"**
2. Vercel will build and deploy your frontend
3. Your app URL will be like: `https://qdine.vercel.app`

---

## Part 3: Connect Frontend to Backend

### Update Railway Backend CORS
In Railway, update the `FRONTEND_URL` variable:
```env
FRONTEND_URL=https://your-vercel-app.vercel.app
```

### Update Vercel Rewrites (Optional)
To proxy API calls through Vercel, update `vercel.json`:
```json
{
  "rewrites": [
    {
      "source": "/api/:path*",
      "destination": "https://your-railway-backend.up.railway.app/api/:path*"
    }
  ]
}
```

---

## Quick Commands

### Local Development
```bash
# Terminal 1: Frontend
cd Qdine-pe
npm run dev

# Terminal 2: Backend
cd Qdine-pe/server
npm run dev
```

### Railway CLI
```bash
# Install Railway CLI
npm install -g @railway/cli

# Login
railway login

# Link to project
railway link

# Deploy
railway up

# Run commands
railway run npm run db:migrate
railway run npm run db:seed
```

### Vercel CLI
```bash
# Install Vercel CLI
npm install -g vercel

# Login
vercel login

# Deploy
vercel

# Deploy to production
vercel --prod
```

---

## Environment Variable Reference

### Backend (Railway)
| Variable | Description | Example |
|----------|-------------|---------|
| `NODE_ENV` | Environment mode | `production` |
| `PORT` | Server port (auto-set) | `3001` |
| `DATABASE_URL` | PostgreSQL connection | `postgresql://...` |
| `JWT_SECRET` | Auth secret key | `random-32-chars` |
| `FRONTEND_URL` | CORS allowed origin | `https://app.vercel.app` |

### Frontend (Vercel)
| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Backend API URL | `https://api.railway.app` |

---

## Troubleshooting

### CORS Errors
- Ensure `FRONTEND_URL` on Railway matches your Vercel domain
- Check that both URLs use HTTPS

### Database Connection Errors
- Verify `DATABASE_URL` is correctly set
- Check PostgreSQL service is running on Railway

### Build Failures
- Check build logs on Vercel/Railway dashboards
- Ensure all dependencies are in `package.json`

---

## Cost Estimate

### Railway (Backend + Database)
- **Free Tier**: $5/month credit (usually enough for development)
- **Pro**: $20/month for production

### Vercel (Frontend)
- **Hobby**: Free (for personal projects)
- **Pro**: $20/month/member for teams

---

**🎉 Once deployed, share your live QDine app!**

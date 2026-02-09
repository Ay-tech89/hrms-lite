# HRMS Lite - Deployment Guide (Render)

This guide walks through deploying the HRMS Lite application to **Render**, a free cloud hosting platform.

## Prerequisites

1. **MongoDB Atlas** - Cloud database (free tier available)
2. **Render Account** - Free account at [render.com](https://render.com)
3. **GitHub** - Repository must be on GitHub for Render to access it

## Step 1: Setup MongoDB Atlas

1. Create account at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Create a free cluster
3. Create a database user with password
4. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/hrms_lite`
5. Copy this string for later use in Render environment variables

## Step 2: Deploy Backend to Render

### Option A: Using render.yaml (Recommended)

1. Ensure `render.yaml` and `Procfile` are committed to GitHub
2. Go to [render.com](https://render.com) → Dashboard → New Blueprint
3. Connect your GitHub repository
4. Render will detect `render.yaml` and configure both services automatically

### Option B: Manual Web Service Creation

1. Go to [render.com](https://render.com) → Dashboard → New Web Service
2. Connect your GitHub repository
3. Configure:
   - **Name**: `hrms-backend`
   - **Runtime**: Python 3.11
   - **Build Command**: `cd backend && pip install -r requirements.txt`
   - **Start Command**: `cd backend && gunicorn hrms_project.wsgi`
   - **Region**: Choose closest to users
4. Add Environment Variables:
   ```
   MONGODB_URI = [Your MongoDB Atlas Connection String]
   DJANGO_SECRET_KEY = [Generate secure key]
   DEBUG = False
   ALLOWED_HOSTS = *.onrender.com,hrms-backend.onrender.com
   CORS_ALLOWED_ORIGINS = https://hrms-frontend.onrender.com
   ```
5. Click "Create Web Service"
6. Wait for deployment to complete
7. Copy the service URL (e.g., `https://hrms-backend.onrender.com`)

## Step 3: Deploy Frontend to Render

1. Go to [render.com](https://render.com) → Dashboard → New Static Site
2. Connect your GitHub repository
3. Configure:
   - **Name**: `hrms-frontend`
   - **Build Command**: `cd frontend && npm install && npm run build`
   - **Publish Directory**: `frontend/dist`
4. Add Environment Variable:
   ```
   VITE_API_BASE_URL = https://hrms-backend.onrender.com/api
   ```
   (Replace with actual backend URL from Step 2)
5. Click "Create Static Site"
6. Wait for deployment to complete
7. You'll get a public URL

## Step 4: Verify Deployment

1. Visit your frontend URL
2. Try adding an employee
3. Try marking attendance
4. Check browser console for any errors
5. If issues occur, check Render logs:
   - Backend: Dashboard → hrms-backend → Logs
   - Frontend: Dashboard → hrms-frontend → Logs

## Troubleshooting

### Backend Not Starting
- Check `MONGODB_URI` is correct (copy from MongoDB Atlas)
- Verify `DEBUG = False` is set
- Check Render logs for specific Python errors

### Frontend API Errors
- Verify `VITE_API_BASE_URL` matches your backend URL
- Check `CORS_ALLOWED_ORIGINS` includes your frontend domain
- Ensure backend is running

### Build Failures
- Check Render build logs for npm or pip errors
- Ensure `requirements.txt` and `package.json` are up-to-date
- Verify all code changes are pushed to GitHub

### Environment Variables Not Loading
- Ensure variables are added in Render dashboard (not in code)
- Redeploy service after adding variables
- Check variable names don't have typos

## Important Notes

⚠️ **Security:**
- Keep `.env.local` files in `.gitignore` (never commit)
- Change `DJANGO_SECRET_KEY` to a unique, secure value in production
- Use `DEBUG = False` in production

🔄 **Updates & Redeployment:**
- Push changes to GitHub
- Render automatically detects and redeploys
- Manual redeploy: Dashboard → Service → Manual Deploy

💾 **Data Persistence:**
- MongoDB Atlas stores all data in cloud
- Data persists across deployments
- Backup your MongoDB Atlas regularly

## Local Development (After Production Deployment)

To continue developing locally:

1. Create `.env.local` in `backend/`:
   ```
   MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/hrms_lite
   DEBUG=True
   DJANGO_SECRET_KEY=anything-for-local
   ALLOWED_HOSTS=localhost,127.0.0.1
   CORS_ALLOWED_ORIGINS=http://localhost:5173
   ```

2. Create `.env.local` in `frontend/`:
   ```
   VITE_API_BASE_URL=http://localhost:8000/api
   ```

3. Run locally:
   ```bash
   # Terminal 1: Backend
   cd backend
   python -m venv venv
   source venv/bin/activate  # or venv\Scripts\activate on Windows
   pip install -r requirements.txt
   python manage.py runserver 0.0.0.0:8000

   # Terminal 2: Frontend
   cd frontend
   npm install
   npm run dev
   ```

## Support

For Render issues: https://render.com/docs
For MongoDB help: https://docs.mongodb.com/atlas/
For Django help: https://docs.djangoproject.com/

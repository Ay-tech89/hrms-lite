# 🚀 Deployment Guide - HRMS Lite

## Prerequisites
- GitHub account (for version control)
- Render/Railway account (for backend)
- Vercel/Netlify account (for frontend)
- MongoDB Atlas account (for database)

## Step-by-Step Deployment

### 1️⃣ Set Up MongoDB Atlas (Cloud Database)

1. Go to [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Sign up or log in
3. Create a cluster:
   - Click "Create" → Choose free tier
   - Select region near you
   - Create cluster (takes 2-3 minutes)
4. Get connection string:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
   - Replace `<password>` with your database password
5. Create database name: `hrms_lite` (add to connection string)

Example string:
```
mongodb+srv://my_username:my_password@cluster0.xxxxx.mongodb.net/hrms_lite?retryWrites=true&w=majority
```

### 2️⃣ Deploy Backend (Render.com)

1. **Prepare your code:**
   ```bash
   git add .
   git commit -m "Initial commit: HRMS Lite backend"
   git push origin main
   ```

2. **Create Render account:**
   - Go to [render.com](https://render.com)
   - Sign up with GitHub

3. **Create Web Service:**
   - Click "New+" → "Web Service"
   - Select your GitHub repository
   - Connect repository

4. **Configure deployment:**
   - **Name:** hrms-lite-backend
   - **Root Directory:** backend
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`

5. **Add Environment Variables:**
   - Go to "Environment" tab
   - Add these variables:
     ```
     PORT = 5000
     MONGODB_URI = mongodb+srv://...your MongoDB Atlas URL...
     NODE_ENV = production
     FRONTEND_URL = https://your-frontend-domain.vercel.app
     ```

6. **Deploy:**
   - Click "Create Web Service"
   - Wait for deployment (2-5 minutes)
   - Your backend URL: `https://hrms-lite-backend.onrender.com`

### 3️⃣ Deploy Frontend (Vercel)

1. **Create Vercel account:**
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import project:**
   - Click "Add New" → "Project"
   - Select your GitHub repository
   - Vercel auto-detects it's a monorepo

3. **Configure:**
   - **Project Name:** hrms-lite-frontend
   - **Root Directory:** frontend
   - **Framework:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`

4. **Add Environment Variables:**
   - Go to "Environment Variables"
   - Add:
     ```
     VITE_API_BASE_URL = https://hrms-lite-backend.onrender.com/api
     ```

5. **Deploy:**
   - Click "Deploy"
   - Vercel deploys automatically
   - Your frontend URL: `https://hrms-lite-...vercel.app`

### 4️⃣ Test Deployment

1. **Test Backend:**
   ```bash
   curl https://hrms-lite-backend.onrender.com/api/health
   ```
   Should return: `{"success":true,"message":"Server is running"}`

2. **Test Frontend:**
   - Open frontend URL in browser
   - Add an employee
   - Mark attendance
   - Verify data persists

3. **Test Database:**
   - Go to MongoDB Atlas → Collections
   - Verify employees and attendance records are saved

## 🐳 Alternative: Deploy with Docker

### Create Dockerfile for Backend

Create `backend/Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package* .
RUN npm ci
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

### Deploy on Railway

1. Push code to GitHub
2. Sign up at [railway.app](https://railway.app)
3. Click "New Project" → "Deploy from GitHub repo"
4. Select repository
5. Railway auto-detects and builds from Dockerfile
6. Add environment variables in Railway dashboard
7. Watch logs for deployment status

## 📈 Production Checklist

- ✅ Set `NODE_ENV=production` in backend
- ✅ Set `VITE_API_BASE_URL` to production API URL in frontend
- ✅ Verify MongoDB Atlas credentials are correct
- ✅ Test all API endpoints in production
- ✅ Test frontend features in production
- ✅ Monitor error logs
- ✅ Set up analytics (optional)
- ✅ Enable auto-deploys on git push

## 🔒 Security Best Practices

1. **Never commit `.env` file:**
   - Keep `.env.sample` only
   - Add to `.gitignore`

2. **Use strong passwords:**
   - MongoDB Atlas password
   - Strong database credentials

3. **Enable CORS carefully:**
   - Set specific `FRONTEND_URL` (not `*`)

4. **Database credentials:**
   - Use environment variables
   - Rotate periodically

5. **Keep dependencies updated:**
   ```bash
   npm update
   npm audit fix
   ```

## 🚨 Troubleshooting

### Backend won't start
- Check MongoDB connection string
- Verify environment variables are set
- Check logs in Render dashboard

### Frontend shows "API connection error"
- Verify `VITE_API_BASE_URL` is correct
- Check CORS settings in backend
- Check browser console for error details

### Database not saving data
- Verify MongoDB is connected
- Check database permissions in MongoDB Atlas
- Verify IP whitelist includes deployment server

### Slow performance
- Check database indexes
- Verify region proximity
- Check for large queries

## 📊 Monitoring & Logs

### View Render logs
1. Go to Render dashboard
2. Select your web service
3. Click "Logs" tab
4. Real-time logs display

### Monitor MongoDB
1. Go to MongoDB Atlas
2. Click "System Events"
3. View connection, backup, and alert history

## 💰 Cost Estimate (Monthly)

- **Render Backend:** Free tier available (~$7/month for paid)
- **Vercel Frontend:** Free tier ($20/month for pro)
- **MongoDB Atlas:** Free tier available (512MB)
- **Total:** $0-27/month

## 🔄 CI/CD Pipeline (GitHub Actions)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Deploy backend
        run: |
          # Trigger Render deployment webhook
          curl -X POST ${{ secrets.RENDER_WEBHOOK_BACKEND }}
      - name: Deploy frontend
        run: |
          # Vercel auto-deploys on push
          echo "Vercel auto-deploys on push to main"
```

## ✅ Final Checklist

- [ ] MongoDB Atlas cluster created
- [ ] Backend deployed on Render (or Railway)
- [ ] Frontend deployed on Vercel (or Netlify)
- [ ] Environment variables configured correctly
- [ ] Database connection verified
- [ ] Frontend and backend communication tested
- [ ] All features tested in production
- [ ] Team has access to deployment dashboards
- [ ] Monitoring set up
- [ ] Backup strategy in place

---

## 📞 Support

If deployment fails, check:
1. Environment variables are correct
2. GitHub repository is public or Render/Vercel has access
3. MongoDB connection string is valid
4. Check deployment logs for specific errors
5. Verify firewall/network settings

**Congratulations! Your HRMS Lite is now live! 🎉**

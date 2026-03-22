# Complete Setup Guide

## Step-by-Step Installation

### Step 1: Install Prerequisites

#### MongoDB
**Windows:**
1. Download from https://www.mongodb.com/try/download/community
2. Install and run MongoDB Compass
3. Create connection to `mongodb://localhost:27017`

**Mac:**
```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

**Linux:**
```bash
sudo apt-get install mongodb
sudo systemctl start mongodb
```

#### Node.js
Download from https://nodejs.org/ (v18 or higher)

#### Python
Download from https://www.python.org/ (v3.8 or higher)

### Step 2: Clone/Download Project

```bash
cd personalized-scheme-advisor
```

### Step 3: Backend Setup

```bash
cd backend
npm install
```

Verify `.env` file exists with correct settings:
```
PORT=5001
MONGODB_URI=mongodb://localhost:27017/scheme_advisor
JWT_SECRET=your_jwt_secret_key_change_in_production
ML_SERVICE_URL=http://127.0.0.1:5000
```

Seed database:
```bash
npm run seed
```

You should see:
```
✅ MongoDB connected
🗑️  Cleared existing schemes
✅ Inserted 30 schemes
```

### Step 4: ML Service Setup

```bash
cd ../ml-service
python -m venv venv
```

Activate virtual environment:

**Windows:**
```bash
venv\Scripts\activate
```

**Mac/Linux:**
```bash
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```

### Step 5: Frontend Setup

```bash
cd ../frontend
npm install
```

### Step 6: Start All Services

Open 3 separate terminal windows:

**Terminal 1 - ML Service:**
```bash
cd ml-service
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
python app.py
```

Expected output:
```
🤖 Training ML model...
✅ Model trained successfully
 * Running on http://127.0.0.1:5000
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

Expected output:
```
✅ MongoDB connected successfully
🚀 Backend server running on port 5001
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

Expected output:
```
  VITE v5.0.8  ready in 500 ms
  ➜  Local:   http://localhost:5173/
```

### Step 7: Test the Application

1. Open browser: http://localhost:5173
2. Click "Register"
3. Fill the registration form:
   - Full Name: Test User
   - Email: test@example.com
   - Password: password123
   - Age: 25
   - Gender: Male
   - Income: 200000
   - Occupation: Software Developer
   - Education: Graduate
   - State: Tamil Nadu
   - District: Chennai
   - Category: General
   - Disability: No

4. Click "Sign Up"
5. You should be redirected to Dashboard
6. Click "View Recommended Schemes"
7. See personalized scheme recommendations

### Step 8: Test Document Upload

1. Go to "Documents" page
2. Select document type (e.g., Aadhaar)
3. Upload an image file
4. Click "Verify"
5. See verification result

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Ensure MongoDB is running
```bash
# Windows: Start MongoDB service
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongodb
```

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5001
```
**Solution:** Kill the process using the port
```bash
# Windows
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5001 | xargs kill -9
```

### ML Service Not Responding
**Solution:** Check if Flask is running on port 5000
```bash
curl http://127.0.0.1:5000/health
```

### Frontend Build Errors
**Solution:** Clear cache and reinstall
```bash
cd frontend
rm -rf node_modules package-lock.json
npm install
```

### OCR Not Working
**Solution:** Tesseract.js downloads language data on first use. Wait for download to complete.

## Verification Checklist

- [ ] MongoDB running on port 27017
- [ ] Backend running on port 5001
- [ ] ML service running on port 5000
- [ ] Frontend running on port 5173
- [ ] Database seeded with 30 schemes
- [ ] Can register new user
- [ ] Can login
- [ ] Dashboard shows statistics
- [ ] Schemes page shows recommendations
- [ ] Document upload works

## Default Test Credentials

After registration, use your own credentials. No default users are created.

## Production Deployment Notes

1. Change JWT_SECRET to a strong random string
2. Use environment-specific MongoDB URI
3. Enable HTTPS
4. Set NODE_ENV=production
5. Build frontend: `npm run build`
6. Use PM2 for Node.js process management
7. Use Gunicorn for Flask in production
8. Setup Nginx as reverse proxy
9. Enable rate limiting
10. Setup monitoring and logging

## Support

If you encounter issues:
1. Check all services are running
2. Check console logs for errors
3. Verify MongoDB connection
4. Ensure all dependencies are installed
5. Check firewall settings

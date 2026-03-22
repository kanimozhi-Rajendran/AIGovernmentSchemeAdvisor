# Quick Start Guide

## Prerequisites Check

Before starting, ensure you have:
- ✅ Node.js installed (v18+)
- ✅ Python installed (v3.8+)
- ✅ MongoDB running on localhost:27017

## Installation (First Time Only)

### 1. Backend
```bash
cd backend
npm install
npm run seed
```

### 2. ML Service
```bash
cd ml-service
python -m venv venv

# Windows
venv\Scripts\activate

# Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
```

### 3. Frontend
```bash
cd frontend
npm install
```

## Running the Application

### Option 1: Automatic Start (Windows)
```bash
start-all.bat
```

### Option 2: Automatic Start (Mac/Linux)
```bash
chmod +x start-all.sh
./start-all.sh
```

### Option 3: Manual Start (3 Terminals)

**Terminal 1 - ML Service:**
```bash
cd ml-service
venv\Scripts\activate  # Windows
source venv/bin/activate  # Mac/Linux
python app.py
```

**Terminal 2 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 3 - Frontend:**
```bash
cd frontend
npm run dev
```

## Access the Application

Open your browser and go to: **http://localhost:5173**

## Test User Registration

1. Click "Register"
2. Fill the form with sample data:
   ```
   Full Name: John Doe
   Email: john@example.com
   Password: password123
   Age: 30
   Gender: Male
   Income: 300000
   Occupation: Teacher
   Education: Graduate
   State: Tamil Nadu
   District: Chennai
   Category: General
   Disability: No
   ```
3. Click "Sign Up"
4. You'll be redirected to the Dashboard

## Explore Features

1. **Dashboard** - View your profile and statistics
2. **Schemes** - See personalized recommendations
3. **Documents** - Upload and verify documents
4. **Language Toggle** - Switch between English and Tamil

## Troubleshooting

### MongoDB not running?
```bash
# Windows: Start MongoDB service from Services
# Mac: brew services start mongodb-community
# Linux: sudo systemctl start mongodb
```

### Port already in use?
Kill the process and restart:
```bash
# Windows
netstat -ano | findstr :5001
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5001 | xargs kill -9
```

### Need to reset database?
```bash
cd backend
npm run seed
```

## Stopping the Application

Press `Ctrl+C` in each terminal window to stop the services.

## Next Steps

- Read [README.md](README.md) for detailed documentation
- Check [FEATURES.md](FEATURES.md) for complete feature list
- See [SETUP_GUIDE.md](SETUP_GUIDE.md) for troubleshooting

## Support

If you encounter issues:
1. Ensure all prerequisites are installed
2. Check that MongoDB is running
3. Verify all services started successfully
4. Check console logs for errors

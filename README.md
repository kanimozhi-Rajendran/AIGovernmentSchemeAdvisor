# Personalized Government Scheme Advisor

A full-stack application that helps citizens discover and apply for government schemes based on their eligibility using AI-powered recommendations.

## Features

✅ User Registration & Authentication (JWT)
✅ Profile Management with comprehensive user data
✅ Hybrid Recommendation System (Rule-based + ML)
✅ 30+ Government Schemes Database
✅ Document Upload & OCR Verification
✅ Multi-language Support (English & Tamil)
✅ Responsive Dashboard with Analytics
✅ Eligibility Score Calculation
✅ Professional Government-style UI

## Tech Stack

### Frontend
- React 18
- React Router v6
- Tailwind CSS
- i18next (Multi-language)
- Axios

### Backend
- Node.js & Express
- MongoDB & Mongoose
- JWT Authentication
- Multer (File Upload)
- Tesseract.js (OCR)
- bcryptjs (Password Hashing)

### ML Service
- Python Flask
- scikit-learn
- NumPy

## Project Structure

```
personalized-scheme-advisor/
├── frontend/          # React + Vite (Port 5173)
├── backend/           # Node.js + Express (Port 5001)
└── ml-service/        # Python Flask (Port 5000)
```

## Installation & Setup

### Prerequisites
- Node.js (v18+)
- Python (v3.8+)
- MongoDB (running on localhost:27017)

### 1. Backend Setup

```bash
cd backend
npm install
```

Create `.env` file (already provided):
```
PORT=5001
MONGODB_URI=mongodb://localhost:27017/scheme_advisor
JWT_SECRET=your_jwt_secret_key_change_in_production
ML_SERVICE_URL=http://127.0.0.1:5000
```

Seed the database with schemes:
```bash
npm run seed
```

Start backend server:
```bash
npm run dev
```

### 2. ML Service Setup

```bash
cd ml-service
python -m venv venv

# On Windows
venv\Scripts\activate

# On Mac/Linux
source venv/bin/activate

pip install -r requirements.txt
python app.py
```

### 3. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

## Running the Application

1. Start MongoDB (ensure it's running on port 27017)
2. Start ML Service: `cd ml-service && python app.py` (Port 5000)
3. Start Backend: `cd backend && npm run dev` (Port 5001)
4. Start Frontend: `cd frontend && npm run dev` (Port 5173)

Access the application at: http://localhost:5173

## User Flow

1. **Register** → User fills comprehensive registration form
2. **Login** → JWT authentication
3. **Dashboard** → View profile summary and statistics
4. **View Schemes** → Get personalized recommendations
5. **Upload Documents** → Verify eligibility documents using OCR
6. **Apply** → Click on scheme links to apply

## Recommendation System

### Hybrid Approach:

1. **Rule-Based Filtering**
   - Age match
   - Income match
   - Category match
   - State match

2. **Eligibility Score Calculation**
   ```
   score = 0.3 × income_match + 0.25 × age_match + 
           0.25 × category_match + 0.2 × state_match
   ```

3. **ML Probability**
   - Random Forest Classifier
   - Trained on synthetic data
   - Predicts scheme recommendation probability

4. **Final Ranking**
   - Sort by ML probability
   - Then by eligibility score

## API Endpoints

### Authentication
- POST `/api/auth/register` - Register new user
- POST `/api/auth/login` - Login user
- GET `/api/auth/profile` - Get user profile

### Schemes
- GET `/api/schemes/recommendations` - Get recommended schemes
- GET `/api/schemes` - Get all schemes
- GET `/api/schemes/:id` - Get single scheme

### Documents
- POST `/api/documents/upload` - Upload & verify document
- GET `/api/documents/status` - Get verification status

### ML Service
- GET `/health` - Health check
- POST `/predict` - Get ML predictions
- POST `/train` - Retrain model

## Security Features

- Password hashing with bcryptjs
- JWT token authentication
- Protected API routes
- File upload validation
- CORS configuration
- Input sanitization

## Multi-language Support

Toggle between English and Tamil using the language button in the navbar. All UI labels are translated using i18next.

## Database Schema

### User Model
- Personal info (name, age, gender)
- Contact (email)
- Socio-economic (income, occupation, education)
- Location (state, district)
- Category & disability status
- Verified documents tracking

### Scheme Model
- Basic info (name, description)
- Eligibility criteria (age, income, category, state)
- Benefits & required documents
- Application details

## Development

### Backend
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend
```bash
cd frontend
npm run dev  # Vite dev server with HMR
```

### ML Service
```bash
cd ml-service
python app.py  # Flask debug mode
```

## Production Deployment

1. Update environment variables
2. Build frontend: `npm run build`
3. Use process manager (PM2) for Node.js
4. Use Gunicorn for Flask
5. Setup reverse proxy (Nginx)
6. Enable HTTPS
7. Use production MongoDB instance

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License

## Support

For issues and questions, please create an issue in the repository.

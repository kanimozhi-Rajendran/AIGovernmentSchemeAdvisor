# System Architecture

## High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                         USER BROWSER                             │
│                    http://localhost:5173                         │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ HTTP/HTTPS
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                      FRONTEND (React)                            │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Components: Navbar, PrivateRoute                        │  │
│  │  Pages: Login, Register, Dashboard, Schemes, Documents   │  │
│  │  Context: AuthContext                                    │  │
│  │  i18n: English/Tamil translations                        │  │
│  │  Styling: Tailwind CSS                                   │  │
│  └──────────────────────────────────────────────────────────┘  │
│                         Port: 5173                               │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             │ REST API
                             │ JWT Token
                             │
┌────────────────────────────▼────────────────────────────────────┐
│                    BACKEND (Node.js/Express)                     │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Routes:                                                  │  │
│  │    - /api/auth (register, login, profile)               │  │
│  │    - /api/schemes (recommendations, list)               │  │
│  │    - /api/documents (upload, status)                    │  │
│  │                                                           │  │
│  │  Middleware:                                             │  │
│  │    - JWT Authentication                                  │  │
│  │    - CORS                                                │  │
│  │    - Multer (file upload)                               │  │
│  │                                                           │  │
│  │  Controllers:                                            │  │
│  │    - Auth Controller                                     │  │
│  │    - Scheme Controller                                   │  │
│  │    - Document Controller                                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                         Port: 5001                               │
└──────────────┬─────────────────────────────┬────────────────────┘
               │                             │
               │ MongoDB                     │ HTTP POST
               │ Queries                     │ /predict
               │                             │
┌──────────────▼─────────────┐  ┌───────────▼────────────────────┐
│   DATABASE (MongoDB)       │  │   ML SERVICE (Flask/Python)    │
│  ┌─────────────────────┐   │  │  ┌──────────────────────────┐ │
│  │  Collections:       │   │  │  │  Random Forest Model     │ │
│  │  - users            │   │  │  │  Feature Engineering     │ │
│  │  - schemes          │   │  │  │  Probability Prediction  │ │
│  │                     │   │  │  │  /predict endpoint       │ │
│  │  Models:            │   │  │  │  /health endpoint        │ │
│  │  - User Schema      │   │  │  │  /train endpoint         │ │
│  │  - Scheme Schema    │   │  │  └──────────────────────────┘ │
│  └─────────────────────┘   │  │         Port: 5000             │
│     Port: 27017             │  └────────────────────────────────┘
└─────────────────────────────┘
```

## Data Flow

### 1. User Registration Flow
```
User → Frontend (Register Form)
  → Backend (/api/auth/register)
    → Hash Password (bcryptjs)
      → Save to MongoDB (users collection)
        → Generate JWT Token
          → Return Token + User Data
            → Store in localStorage
              → Redirect to Dashboard
```

### 2. Scheme Recommendation Flow
```
User → Frontend (View Schemes)
  → Backend (/api/schemes/recommendations)
    → Fetch User Profile from MongoDB
      → Fetch All Schemes from MongoDB
        → Rule-Based Filtering
          ├─ Age Match
          ├─ Income Match
          ├─ Category Match
          └─ State Match
            → Calculate Eligibility Score
              → Send to ML Service (/predict)
                → ML Model Prediction
                  → Return Probabilities
                    → Merge & Rank Schemes
                      → Return to Frontend
                        → Display Ranked List
```

### 3. Document Verification Flow
```
User → Frontend (Upload Document)
  → Backend (/api/documents/upload)
    → Multer (Save File Temporarily)
      → Tesseract.js (OCR Text Extraction)
        → Verification Logic
          ├─ Aadhaar: Number + Name Match
          ├─ Income: Keyword Detection
          ├─ Community: Category Match
          └─ Disability: Certificate Validation
            → Update User Document Status in MongoDB
              → Delete Temporary File
                → Return Verification Result
                  → Update Frontend Status
```

### 4. Authentication Flow
```
User → Frontend (Login Form)
  → Backend (/api/auth/login)
    → Find User in MongoDB
      → Compare Password (bcryptjs)
        → Generate JWT Token
          → Return Token + User Data
            → Store in localStorage
              → Set Authorization Header
                → Access Protected Routes
```

## Component Architecture

### Frontend Components
```
App.jsx
├── Router
│   ├── Navbar (always visible)
│   │   ├── Language Toggle
│   │   ├── Navigation Links
│   │   └── Logout Button
│   │
│   └── Routes
│       ├── /login → Login.jsx
│       ├── /register → Register.jsx
│       ├── /dashboard → Dashboard.jsx (Protected)
│       ├── /schemes → SchemeList.jsx (Protected)
│       └── /documents → DocumentChecker.jsx (Protected)
│
└── AuthProvider (Context)
    ├── User State
    ├── Login Function
    ├── Register Function
    └── Logout Function
```

### Backend Structure
```
server.js
├── Express App
├── Middleware
│   ├── CORS
│   ├── JSON Parser
│   └── Static Files
│
├── Routes
│   ├── /api/auth → authRoutes.js
│   │   ├── POST /register
│   │   ├── POST /login
│   │   └── GET /profile (protected)
│   │
│   ├── /api/schemes → schemeRoutes.js
│   │   ├── GET /recommendations (protected)
│   │   ├── GET / (protected)
│   │   └── GET /:id (protected)
│   │
│   └── /api/documents → documentRoutes.js
│       ├── POST /upload (protected)
│       └── GET /status (protected)
│
└── MongoDB Connection
```

### ML Service Structure
```
app.py
├── Flask App
├── SchemeRecommender Class
│   ├── train_model()
│   └── predict_probability()
│
└── Routes
    ├── GET /health
    ├── POST /predict
    └── POST /train
```

## Database Schema

### User Collection
```javascript
{
  _id: ObjectId,
  fullName: String,
  email: String (unique),
  password: String (hashed),
  age: Number,
  gender: String,
  income: Number,
  occupation: String,
  education: String,
  state: String,
  district: String,
  category: String,
  disabilityStatus: Boolean,
  verifiedDocuments: {
    aadhaar: Boolean,
    income: Boolean,
    community: Boolean,
    disability: Boolean
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Scheme Collection
```javascript
{
  _id: ObjectId,
  name: String,
  description: String,
  ageMin: Number,
  ageMax: Number,
  incomeLimit: Number,
  category: [String],
  state: String,
  benefits: String,
  requiredDocuments: [String],
  eligibilityDetails: String,
  applicationProcess: String,
  officialWebsite: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Security Architecture

```
┌─────────────────────────────────────────┐
│         Security Layers                 │
├─────────────────────────────────────────┤
│  1. Frontend                            │
│     - Private Routes                    │
│     - Token Storage (localStorage)      │
│     - Input Validation                  │
├─────────────────────────────────────────┤
│  2. Network                             │
│     - CORS Configuration                │
│     - HTTPS (Production)                │
├─────────────────────────────────────────┤
│  3. Backend                             │
│     - JWT Authentication Middleware     │
│     - Password Hashing (bcryptjs)       │
│     - File Upload Validation            │
│     - Input Sanitization                │
├─────────────────────────────────────────┤
│  4. Database                            │
│     - Mongoose Schema Validation        │
│     - Unique Constraints                │
│     - Connection Security               │
└─────────────────────────────────────────┘
```

## Recommendation Algorithm

```
┌─────────────────────────────────────────────────────────┐
│              Hybrid Recommendation System               │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│  Step 1: Rule-Based Filtering                           │
│  ─────────────────────────────────────────────────────  │
│  Filter schemes where:                                  │
│    ✓ user.age >= scheme.ageMin AND                     │
│      user.age <= scheme.ageMax                          │
│    ✓ user.income <= scheme.incomeLimit                 │
│    ✓ user.category IN scheme.category OR               │
│      scheme.category = "All"                            │
│    ✓ user.state = scheme.state OR                      │
│      scheme.state = "All India"                         │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│  Step 2: Eligibility Score Calculation                  │
│  ─────────────────────────────────────────────────────  │
│  score = 0.30 × income_match +                         │
│          0.25 × age_match +                             │
│          0.25 × category_match +                        │
│          0.20 × state_match                             │
│                                                          │
│  where each match is 1 (true) or 0 (false)             │
│  Result: score between 0 and 1                          │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│  Step 3: ML Probability Prediction                      │
│  ─────────────────────────────────────────────────────  │
│  Features:                                              │
│    - age_normalized (age / 100)                         │
│    - income_normalized (income / 1000000)               │
│    - eligibility_score (from step 2)                    │
│    - category_encoded (0.25 to 1.0)                     │
│                                                          │
│  Model: Random Forest Classifier                        │
│  Output: probability (0 to 1)                           │
│                                                          │
│  Adjusted: 0.3 × ml_prob + 0.7 × eligibility_score     │
└─────────────────────────────────────────────────────────┘
                          │
                          ▼
┌─────────────────────────────────────────────────────────┐
│  Step 4: Final Ranking                                  │
│  ─────────────────────────────────────────────────────  │
│  Sort schemes by:                                       │
│    1. ML Probability (descending)                       │
│    2. Eligibility Score (descending)                    │
│                                                          │
│  Return: Top N recommended schemes                      │
└─────────────────────────────────────────────────────────┘
```

## Deployment Architecture (Production)

```
┌─────────────────────────────────────────────────────────┐
│                    Load Balancer                        │
│                    (Nginx/AWS ALB)                      │
└────────────┬────────────────────────────┬───────────────┘
             │                            │
             ▼                            ▼
┌────────────────────────┐  ┌────────────────────────────┐
│   Frontend Servers     │  │   Backend Servers          │
│   (Static Files)       │  │   (Node.js + PM2)          │
│   - React Build        │  │   - Multiple Instances     │
│   - CDN Distribution   │  │   - Load Balanced          │
└────────────────────────┘  └────────┬───────────────────┘
                                     │
                    ┌────────────────┼────────────────┐
                    │                │                │
                    ▼                ▼                ▼
         ┌──────────────┐  ┌──────────────┐  ┌──────────────┐
         │   MongoDB    │  │  ML Service  │  │  File Store  │
         │   Cluster    │  │  (Gunicorn)  │  │   (S3/GCS)   │
         └──────────────┘  └──────────────┘  └──────────────┘
```

## Technology Stack Layers

```
┌─────────────────────────────────────────────────────────┐
│  Presentation Layer                                     │
│  - React 18                                             │
│  - Tailwind CSS                                         │
│  - i18next                                              │
└─────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────────┐
│  Application Layer                                      │
│  - Express.js                                           │
│  - JWT Authentication                                   │
│  - Multer, Tesseract.js                                │
└─────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────────┐
│  Business Logic Layer                                   │
│  - Recommendation Engine                                │
│  - Document Verification                                │
│  - User Management                                      │
└─────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────────┐
│  ML Layer                                               │
│  - Flask API                                            │
│  - scikit-learn                                         │
│  - Random Forest Model                                  │
└─────────────────────────────────────────────────────────┘
                          │
┌─────────────────────────────────────────────────────────┐
│  Data Layer                                             │
│  - MongoDB                                              │
│  - Mongoose ODM                                         │
└─────────────────────────────────────────────────────────┘
```

## Scalability Considerations

1. **Horizontal Scaling**: Multiple backend instances behind load balancer
2. **Database Sharding**: MongoDB sharding for large datasets
3. **Caching**: Redis for frequently accessed data
4. **CDN**: Static assets served via CDN
5. **Microservices**: ML service as independent microservice
6. **Queue System**: Background jobs for document processing
7. **Monitoring**: Application performance monitoring
8. **Logging**: Centralized logging system

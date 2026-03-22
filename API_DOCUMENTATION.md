# API Documentation

## Base URLs

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5001`
- ML Service: `http://localhost:5000`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Authentication Endpoints

### Register User
**POST** `/api/auth/register`

**Request Body:**
```json
{
  "fullName": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "age": 30,
  "gender": "Male",
  "income": 300000,
  "occupation": "Teacher",
  "education": "Graduate",
  "state": "Tamil Nadu",
  "district": "Chennai",
  "category": "General",
  "disabilityStatus": false
}
```

**Response (201):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Login User
**POST** `/api/auth/login`

**Request Body:**
```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

---

### Get User Profile
**GET** `/api/auth/profile`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "fullName": "John Doe",
  "email": "john@example.com",
  "age": 30,
  "gender": "Male",
  "income": 300000,
  "occupation": "Teacher",
  "education": "Graduate",
  "state": "Tamil Nadu",
  "district": "Chennai",
  "category": "General",
  "disabilityStatus": false,
  "verifiedDocuments": {
    "aadhaar": false,
    "income": false,
    "community": false,
    "disability": false
  }
}
```

---

## Scheme Endpoints

### Get Recommended Schemes
**GET** `/api/schemes/recommendations`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "totalEligible": 15,
  "schemes": [
    {
      "_id": "507f1f77bcf86cd799439012",
      "name": "PM-KISAN",
      "description": "Financial support to farmers...",
      "ageMin": 18,
      "ageMax": 100,
      "incomeLimit": 1000000,
      "category": ["All"],
      "state": "All India",
      "benefits": "₹6000 per year...",
      "requiredDocuments": ["Aadhaar Card", "Land Documents"],
      "eligibilityScore": 0.85,
      "mlProbability": 0.92
    }
  ],
  "mlServiceAvailable": true
}
```

---

### Get All Schemes
**GET** `/api/schemes`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
[
  {
    "_id": "507f1f77bcf86cd799439012",
    "name": "PM-KISAN",
    "description": "Financial support to farmers...",
    "ageMin": 18,
    "ageMax": 100,
    "incomeLimit": 1000000,
    "category": ["All"],
    "state": "All India",
    "benefits": "₹6000 per year...",
    "requiredDocuments": ["Aadhaar Card"]
  }
]
```

---

### Get Single Scheme
**GET** `/api/schemes/:id`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "name": "PM-KISAN",
  "description": "Financial support to farmers...",
  "ageMin": 18,
  "ageMax": 100,
  "incomeLimit": 1000000,
  "category": ["All"],
  "state": "All India",
  "benefits": "₹6000 per year...",
  "requiredDocuments": ["Aadhaar Card"],
  "eligibilityDetails": "All landholding farmers",
  "applicationProcess": "Apply online at pmkisan.gov.in",
  "officialWebsite": "https://pmkisan.gov.in"
}
```

---

## Document Endpoints

### Upload Document
**POST** `/api/documents/upload`

**Headers:**
```
Authorization: Bearer <token>
Content-Type: multipart/form-data
```

**Form Data:**
- `document`: File (image/jpeg, image/png, application/pdf)
- `documentType`: String ("aadhaar" | "income" | "community" | "disability")

**Response (200):**
```json
{
  "success": true,
  "documentType": "aadhaar",
  "verified": true,
  "matches": [
    "Aadhaar number format detected",
    "Name matched"
  ],
  "mismatches": [],
  "extractedText": "Sample extracted text..."
}
```

---

### Get Verification Status
**GET** `/api/documents/status`

**Headers:**
```
Authorization: Bearer <token>
```

**Response (200):**
```json
{
  "aadhaar": true,
  "income": false,
  "community": false,
  "disability": false
}
```

---

## ML Service Endpoints

### Health Check
**GET** `/health`

**Response (200):**
```json
{
  "status": "ok",
  "service": "ml-service",
  "port": 5000,
  "model_trained": true
}
```

---

### Get Predictions
**POST** `/predict`

**Request Body:**
```json
{
  "user_profile": {
    "age": 30,
    "income": 300000,
    "category": "General",
    "state": "Tamil Nadu",
    "education": "Graduate",
    "disability": 0
  },
  "schemes": [
    {
      "scheme_id": "507f1f77bcf86cd799439012",
      "eligibility_score": 0.85
    }
  ]
}
```

**Response (200):**
```json
{
  "success": true,
  "predictions": [
    {
      "scheme_id": "507f1f77bcf86cd799439012",
      "probability": 0.92
    }
  ],
  "total_schemes": 1
}
```

---

### Train Model
**POST** `/train`

**Response (200):**
```json
{
  "success": true,
  "message": "Model trained successfully"
}
```

---

## Error Responses

### 400 Bad Request
```json
{
  "message": "Invalid request format"
}
```

### 401 Unauthorized
```json
{
  "message": "Not authorized, no token"
}
```

### 404 Not Found
```json
{
  "message": "Resource not found"
}
```

### 500 Internal Server Error
```json
{
  "message": "Server error",
  "error": "Error details..."
}
```

---

## Rate Limiting

Currently no rate limiting is implemented. For production, consider adding:
- Rate limiting middleware
- Request throttling
- API key authentication

---

## CORS Configuration

Backend allows requests from:
- `http://localhost:5173` (Frontend)

For production, update CORS settings in `backend/server.js`

---

## Authentication Flow

1. User registers → Receives JWT token
2. User logs in → Receives JWT token
3. Store token in localStorage
4. Include token in Authorization header for protected routes
5. Token expires in 30 days

---

## Best Practices

1. Always include Authorization header for protected routes
2. Handle token expiration gracefully
3. Validate input data before sending requests
4. Handle errors appropriately
5. Use HTTPS in production
6. Never expose JWT_SECRET
7. Implement refresh token mechanism for production

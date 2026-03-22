# Verification Checklist

Use this checklist to verify that everything is working correctly.

## ✅ Installation Verification

- [ ] Node.js installed (run `node --version`)
- [ ] Python installed (run `python --version`)
- [ ] MongoDB running (check port 27017)
- [ ] Backend dependencies installed (`backend/node_modules` exists)
- [ ] Frontend dependencies installed (`frontend/node_modules` exists)
- [ ] ML Service venv created (`ml-service/venv` exists)
- [ ] Database seeded (30 schemes in MongoDB)

## ✅ Service Startup Verification

- [ ] ML Service starts on port 5000
- [ ] Backend starts on port 5001
- [ ] Frontend starts on port 5173
- [ ] No port conflicts
- [ ] All services show "ready" messages

## ✅ Port Configuration

- [ ] ML Service running on http://127.0.0.1:5000
- [ ] Backend running on http://localhost:5001
- [ ] Frontend running on http://localhost:5173
- [ ] Backend connects to ML service correctly
- [ ] Frontend connects to backend correctly

## ✅ Authentication Flow

- [ ] Registration page loads
- [ ] Can fill all 13 registration fields
- [ ] Registration creates user in database
- [ ] Receives JWT token after registration
- [ ] Auto-redirects to dashboard after registration
- [ ] Login page loads
- [ ] Can login with registered credentials
- [ ] Receives JWT token after login
- [ ] Auto-redirects to dashboard after login
- [ ] Logout works correctly

## ✅ Dashboard

- [ ] Dashboard loads after login
- [ ] Shows welcome message with user name
- [ ] Displays 3 analytics cards
- [ ] Shows "Total Eligible Schemes" count
- [ ] Shows "Verified Documents" count (0/4 initially)
- [ ] Shows "Recommendation Accuracy" percentage
- [ ] Profile summary displays all user data
- [ ] "View Recommended Schemes" button works

## ✅ Schemes Page

- [ ] Schemes page loads
- [ ] Shows list of recommended schemes
- [ ] Each scheme shows:
  - [ ] Scheme name
  - [ ] Description
  - [ ] Age range
  - [ ] Income limit
  - [ ] Category
  - [ ] State
  - [ ] Eligibility score with progress bar
  - [ ] Benefits
  - [ ] Required documents
  - [ ] Apply button/link
- [ ] Schemes are sorted by recommendation score
- [ ] Can click on scheme links

## ✅ Document Verification

- [ ] Documents page loads
- [ ] Can select document type (4 options)
- [ ] Can upload image file
- [ ] Upload button works
- [ ] Shows loading state during upload
- [ ] OCR extracts text from image
- [ ] Shows verification result
- [ ] Displays matches and mismatches
- [ ] Updates verification status
- [ ] Status persists in database

## ✅ Multi-Language Support

- [ ] Language toggle button visible in navbar
- [ ] Can switch from English to Tamil
- [ ] Can switch from Tamil to English
- [ ] All UI labels change language
- [ ] Language preference persists

## ✅ Recommendation System

- [ ] Rule-based filtering works
- [ ] Filters by age correctly
- [ ] Filters by income correctly
- [ ] Filters by category correctly
- [ ] Filters by state correctly
- [ ] Eligibility score calculated correctly
- [ ] ML service responds to prediction requests
- [ ] ML probability scores returned
- [ ] Schemes ranked by ML probability + eligibility score

## ✅ Security

- [ ] Passwords are hashed in database
- [ ] JWT tokens are generated
- [ ] Protected routes require authentication
- [ ] Unauthorized access redirects to login
- [ ] File upload validates file types
- [ ] File size limit enforced (5MB)
- [ ] CORS configured correctly

## ✅ UI/UX

- [ ] Responsive on mobile
- [ ] Responsive on tablet
- [ ] Responsive on desktop
- [ ] Government blue theme applied
- [ ] Cards display correctly
- [ ] Progress bars animate
- [ ] Buttons have hover effects
- [ ] Forms validate input
- [ ] Error messages display
- [ ] Loading states show

## ✅ Database

- [ ] MongoDB connection successful
- [ ] Users collection created
- [ ] Schemes collection created
- [ ] 30 schemes in database
- [ ] User data saves correctly
- [ ] Document verification status saves
- [ ] Data persists after restart

## ✅ API Endpoints

- [ ] POST `/api/auth/register` works
- [ ] POST `/api/auth/login` works
- [ ] GET `/api/auth/profile` works
- [ ] GET `/api/schemes/recommendations` works
- [ ] GET `/api/schemes` works
- [ ] GET `/api/schemes/:id` works
- [ ] POST `/api/documents/upload` works
- [ ] GET `/api/documents/status` works
- [ ] GET `/health` (ML service) works
- [ ] POST `/predict` (ML service) works

## ✅ Error Handling

- [ ] Invalid login shows error
- [ ] Invalid registration shows error
- [ ] Network errors handled gracefully
- [ ] File upload errors handled
- [ ] ML service unavailable handled (fallback)
- [ ] 404 errors handled
- [ ] 500 errors handled

## ✅ Documentation

- [ ] README.md exists and is complete
- [ ] SETUP_GUIDE.md exists
- [ ] QUICK_START.md exists
- [ ] FEATURES.md exists
- [ ] API_DOCUMENTATION.md exists
- [ ] PROJECT_SUMMARY.md exists
- [ ] All documentation is accurate

## ✅ Code Quality

- [ ] Code is modular and organized
- [ ] No console errors in browser
- [ ] No console errors in backend
- [ ] No console errors in ML service
- [ ] Environment variables used correctly
- [ ] No hardcoded secrets
- [ ] Clean folder structure

## ✅ Performance

- [ ] Pages load quickly
- [ ] API responses are fast
- [ ] ML predictions return in reasonable time
- [ ] OCR processing completes
- [ ] No memory leaks
- [ ] Database queries optimized

## Test Scenarios

### Scenario 1: New User Registration
1. [ ] Open http://localhost:5173
2. [ ] Click "Register"
3. [ ] Fill all fields
4. [ ] Submit form
5. [ ] Redirected to dashboard
6. [ ] User data visible

### Scenario 2: Scheme Recommendations
1. [ ] Login as user
2. [ ] Go to dashboard
3. [ ] Click "View Recommended Schemes"
4. [ ] See list of schemes
5. [ ] Schemes match user profile
6. [ ] Eligibility scores displayed

### Scenario 3: Document Upload
1. [ ] Login as user
2. [ ] Go to Documents page
3. [ ] Select document type
4. [ ] Upload image
5. [ ] Click Verify
6. [ ] See verification result
7. [ ] Status updated

### Scenario 4: Language Switch
1. [ ] Login as user
2. [ ] Click language toggle
3. [ ] UI changes to Tamil
4. [ ] Click toggle again
5. [ ] UI changes to English

## Final Checks

- [ ] All services run independently
- [ ] Can stop and restart services
- [ ] Data persists across restarts
- [ ] No critical bugs
- [ ] Ready for production deployment

## Notes

Use this checklist during:
- Initial setup
- After code changes
- Before deployment
- During testing
- For troubleshooting

If any item fails, refer to:
- SETUP_GUIDE.md for installation issues
- API_DOCUMENTATION.md for API issues
- README.md for general help

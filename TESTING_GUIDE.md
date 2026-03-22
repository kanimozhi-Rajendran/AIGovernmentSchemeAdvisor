# Testing Guide for Upgraded Features

## ✅ All Services Running

Make sure all three services are running:
- Frontend: http://localhost:5173
- Backend: http://localhost:5001
- ML Service: http://localhost:5000 (optional)

---

## 1. TEST LOGIN / AUTHENTICATION

### Test Case 1: Invalid Email
1. Go to http://localhost:5173/login
2. Enter email: `wrong@email.com`
3. Enter password: `anything`
4. Click "Sign In"
5. **Expected:** Red error message: "Invalid Email"

### Test Case 2: Incorrect Password
1. First register a user (or use existing)
2. Go to login page
3. Enter correct email
4. Enter wrong password
5. Click "Sign In"
6. **Expected:** Red error message: "Incorrect Password"

### Test Case 3: Successful Login
1. Enter correct email and password
2. Click "Sign In"
3. **Expected:** 
   - No error message
   - Redirected to Dashboard
   - User data displayed
   - Token stored in localStorage

### Test Case 4: Auto-Login
1. Login successfully
2. Close browser tab
3. Open http://localhost:5173 again
4. **Expected:** Automatically logged in, redirected to Dashboard

---

## 2. TEST "APPLY NOW" BUTTON

### Test Case 1: View Documents Modal
1. Login to the system
2. Go to "Schemes" page
3. Find any scheme card
4. Click green "📄 Apply Now" button
5. **Expected:**
   - Modal popup appears
   - Scheme name displayed in header
   - List of required documents shown
   - Each document has green checkmark ✔
   - "Important Notes" section visible
   - "Close" and "Proceed to Apply" buttons present

### Test Case 2: Document Checklist
1. Open Apply Now modal
2. **Expected Documents Format:**
   ```
   ✔ Aadhaar Card
   ✔ Income Certificate
   ✔ Land Ownership Documents
   ✔ Bank Account Details
   ```

### Test Case 3: Proceed to Apply
1. Open Apply Now modal
2. Click "Proceed to Apply" button
3. **Expected:** Opens official website in new tab

### Test Case 4: Close Modal
1. Open Apply Now modal
2. Click "Close" button or "×" icon
3. **Expected:** Modal closes, returns to schemes list

---

## 3. TEST CHATBOT

### Test Case 1: Open Chatbot
1. Login to system
2. Look at bottom-right corner
3. Click floating blue chat icon with "!" badge
4. **Expected:**
   - Chat window opens
   - Welcome message displayed
   - Quick question buttons shown
   - Input field ready

### Test Case 2: Greeting
1. Open chatbot
2. Type: "Hello"
3. Press Enter
4. **Expected:** Bot responds with greeting

### Test Case 3: Farmer Schemes Query
1. Open chatbot
2. Type: "Which schemes are for farmers?"
3. Press Enter
4. **Expected:**
   - Bot lists 2-3 farmer schemes
   - Shows scheme names and benefits
   - Response appears after typing indicator

### Test Case 4: Student Schemes Query
1. Type: "Tell me about scholarships"
2. **Expected:** Bot lists scholarship schemes

### Test Case 5: Documents Query
1. Type: "What documents do I need?"
2. **Expected:**
   - Bot lists common documents
   - Personalized based on user profile
   - Shows user's category

### Test Case 6: Eligibility Query
1. Type: "Am I eligible?"
2. **Expected:**
   - Bot shows user's profile details
   - Age, income, category, state
   - Explains eligibility factors

### Test Case 7: Application Process
1. Type: "How do I apply?"
2. **Expected:** Bot provides step-by-step application guide

### Test Case 8: Quick Questions
1. Open fresh chatbot
2. Click any quick question button
3. **Expected:**
   - Question appears in chat
   - Bot responds automatically

### Test Case 9: Typing Indicator
1. Send any message
2. **Expected:** Three bouncing dots appear while bot is "thinking"

### Test Case 10: Close Chatbot
1. Click "×" button in chat header
2. **Expected:** Chat window closes, floating icon reappears

---

## 4. TEST DOCUMENT VERIFICATION

### Test Case 1: Upload Aadhaar
1. Go to "Documents" page
2. Select "Aadhaar Card" from dropdown
3. Upload an image file (any image for testing)
4. Click "Verify"
5. **Expected:**
   - Loading state shown
   - Verification result appears
   - Confidence score displayed (0-100%)
   - Progress bar shows confidence
   - Matches and mismatches listed
   - Status updates in verification status section

### Test Case 2: Confidence Score Display
1. After uploading document
2. **Expected:**
   - Confidence percentage shown (e.g., "75%")
   - Progress bar filled accordingly
   - Green bar if ≥60%, red if <60%
   - "✔ Verified" if ≥60%
   - "❌ Not Verified" if <60%

### Test Case 3: Detailed Matches
1. Upload document
2. **Expected Matches Format:**
   ```
   ✓ Aadhaar number format detected
   ✓ Name matched (Ravi, Kumar)
   ✓ Address details matched (Chennai, Tamil Nadu)
   ```

### Test Case 4: Detailed Mismatches
1. Upload incorrect document
2. **Expected Mismatches Format:**
   ```
   ✗ Aadhaar number not found
   ✗ Name not found or mismatch
   ✗ Address details not verified
   ```

### Test Case 5: Verification Status Persistence
1. Upload and verify Aadhaar
2. Refresh page
3. **Expected:** Aadhaar shows as "✔ Verified" in status section

### Test Case 6: Multiple Documents
1. Upload Aadhaar → Verify
2. Upload Income Certificate → Verify
3. Upload Community Certificate → Verify
4. **Expected:** All verified documents show green "✔ Verified" status

---

## 5. TEST SCHEME RECOMMENDATIONS

### Test Case 1: View Schemes
1. Login
2. Go to "Schemes" page
3. **Expected:**
   - List of 10 schemes displayed
   - Each scheme shows:
     - Name
     - Description
     - Age range
     - Income limit
     - Category
     - State
     - Eligibility score with progress bar
     - Benefits
     - Required documents
     - "Apply Now" button
     - "Visit Website" button

### Test Case 2: Eligibility Score
1. View any scheme
2. **Expected:**
   - Eligibility score shown as percentage
   - Blue progress bar
   - Higher scores at top of list

### Test Case 3: Scheme Filtering
1. Check if schemes match your profile
2. **Expected:**
   - Age within scheme's age range
   - Income below scheme's income limit
   - Category matches or scheme is "All"
   - State matches or scheme is "All India"

---

## 6. TEST DASHBOARD

### Test Case 1: Analytics Cards
1. Login
2. Go to Dashboard
3. **Expected Three Cards:**
   - Total Eligible Schemes (number)
   - Verified Documents (X/4)
   - Recommendation Accuracy (85%)

### Test Case 2: Profile Summary
1. View dashboard
2. **Expected Profile Data:**
   - Age
   - Gender
   - Income
   - Occupation
   - Education
   - State
   - District
   - Category

### Test Case 3: View Schemes Button
1. Click "View Recommended Schemes" button
2. **Expected:** Redirected to Schemes page

---

## 7. TEST UI/UX IMPROVEMENTS

### Test Case 1: Loading Indicators
1. Login
2. Navigate to Schemes
3. **Expected:** Loading spinner or "Loading..." text while fetching

### Test Case 2: Error Messages
1. Try to login with wrong credentials
2. **Expected:** Clear, specific error message in red box

### Test Case 3: Responsive Design
1. Resize browser window
2. Test on mobile size (375px)
3. Test on tablet size (768px)
4. Test on desktop size (1024px+)
5. **Expected:** Layout adapts properly, no horizontal scroll

### Test Case 4: Hover Effects
1. Hover over buttons
2. **Expected:** Color change, smooth transition

### Test Case 5: Animations
1. Open chatbot
2. Open Apply Now modal
3. **Expected:** Smooth fade-in animations

---

## 8. TEST LANGUAGE SWITCHING

### Test Case 1: Switch to Tamil
1. Click language toggle in navbar
2. **Expected:**
   - UI changes to Tamil
   - All labels translated
   - Button text in Tamil

### Test Case 2: Switch Back to English
1. Click language toggle again
2. **Expected:** UI changes back to English

---

## 9. TEST SECURITY

### Test Case 1: Protected Routes
1. Logout
2. Try to access http://localhost:5173/dashboard directly
3. **Expected:** Redirected to login page

### Test Case 2: Token Expiry
1. Login
2. Manually delete token from localStorage
3. Try to access protected page
4. **Expected:** Redirected to login

### Test Case 3: File Upload Validation
1. Go to Documents page
2. Try to upload a .exe file
3. **Expected:** Error message, file rejected

---

## 10. END-TO-END FLOW TEST

### Complete User Journey:
1. **Register**
   - Fill all 13 fields
   - Submit form
   - ✅ Redirected to Dashboard

2. **View Dashboard**
   - See welcome message
   - View profile summary
   - Check analytics cards
   - ✅ All data displayed correctly

3. **View Schemes**
   - Click "View Recommended Schemes"
   - See list of schemes
   - Check eligibility scores
   - ✅ Schemes match profile

4. **Apply for Scheme**
   - Click "Apply Now" on a scheme
   - View required documents
   - Click "Proceed to Apply"
   - ✅ Opens official website

5. **Upload Documents**
   - Go to Documents page
   - Upload Aadhaar
   - See verification result
   - Check confidence score
   - ✅ Document verified

6. **Use Chatbot**
   - Click chat icon
   - Ask about schemes
   - Get personalized response
   - ✅ Chatbot works

7. **Logout and Re-login**
   - Logout
   - Login again
   - ✅ All data persists

---

## 🐛 Common Issues & Solutions

### Issue 1: Chatbot Not Responding
**Solution:** Check if backend is running on port 5001

### Issue 2: Documents Not Verifying
**Solution:** Ensure Tesseract.js is installed: `npm install tesseract.js`

### Issue 3: Schemes Not Loading
**Solution:** Run seed script: `npm run seed`

### Issue 4: Login Fails
**Solution:** Check MongoDB is running and connected

### Issue 5: Modal Not Opening
**Solution:** Clear browser cache and reload

---

## ✅ Success Criteria

All features pass if:
- ✅ Login shows specific error messages
- ✅ Apply Now modal displays documents
- ✅ Chatbot responds to queries
- ✅ Document verification shows confidence score
- ✅ UI is responsive and smooth
- ✅ End-to-end flow works without errors

---

**Testing completed! Report any issues found during testing.**

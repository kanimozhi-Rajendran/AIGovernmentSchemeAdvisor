import express from 'express';
import multer from 'multer';
import { createWorker } from 'tesseract.js';
import { protect } from '../middleware/auth.js';
import User from '../models/User.js';
import fs from 'fs';
import path from 'path';

const router = express.Router();

// Configure multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = 'uploads/documents';
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG, and PDF are allowed.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

// OCR text extraction
const extractTextFromImage = async (imagePath) => {
  const worker = await createWorker('eng');
  try {
    const { data: { text } } = await worker.recognize(imagePath);
    await worker.terminate();
    return text;
  } catch (error) {
    await worker.terminate();
    throw error;
  }
};

// Verify document data
const verifyDocument = (extractedText, user, documentType) => {
  const text = extractedText.toLowerCase();
  const results = {
    verified: false,
    matches: [],
    mismatches: [],
    confidence: 0
  };

  let matchCount = 0;
  let totalChecks = 0;

  switch (documentType) {
    case 'aadhaar':
      // Check for Aadhaar number pattern (12 digits)
      totalChecks++;
      const aadhaarPattern = /\d{4}\s?\d{4}\s?\d{4}/;
      if (aadhaarPattern.test(text)) {
        results.matches.push('✓ Aadhaar number format detected');
        matchCount++;
      } else {
        results.mismatches.push('✗ Aadhaar number not found');
      }
      
      // Check for name (fuzzy matching)
      totalChecks++;
      const nameParts = user.fullName.toLowerCase().split(' ');
      const nameMatches = nameParts.filter(part => text.includes(part));
      if (nameMatches.length >= Math.ceil(nameParts.length / 2)) {
        results.matches.push(`✓ Name matched (${nameMatches.join(', ')})`);
        matchCount++;
      } else {
        results.mismatches.push('✗ Name not found or mismatch');
      }

      // Check for address keywords
      totalChecks++;
      const addressKeywords = [user.district.toLowerCase(), user.state.toLowerCase()];
      const addressMatches = addressKeywords.filter(keyword => text.includes(keyword));
      if (addressMatches.length > 0) {
        results.matches.push(`✓ Address details matched (${addressMatches.join(', ')})`);
        matchCount++;
      } else {
        results.mismatches.push('✗ Address details not verified');
      }
      break;

    case 'income':
      // Check for income-related keywords
      totalChecks++;
      const incomeKeywords = ['income', 'salary', 'annual', 'certificate', 'revenue'];
      const hasIncomeKeywords = incomeKeywords.some(keyword => text.includes(keyword));
      
      if (hasIncomeKeywords) {
        results.matches.push('✓ Income certificate keywords detected');
        matchCount++;
      } else {
        results.mismatches.push('✗ Income certificate keywords not found');
      }

      // Check for name
      totalChecks++;
      const incomeNameParts = user.fullName.toLowerCase().split(' ');
      const incomeNameMatches = incomeNameParts.filter(part => text.includes(part));
      if (incomeNameMatches.length >= Math.ceil(incomeNameParts.length / 2)) {
        results.matches.push(`✓ Name matched on certificate`);
        matchCount++;
      } else {
        results.mismatches.push('✗ Name not found on certificate');
      }

      // Check for income amount (if extractable)
      totalChecks++;
      const incomePattern = /(?:rs\.?|₹)\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/i;
      const incomeMatch = text.match(incomePattern);
      if (incomeMatch) {
        const extractedIncome = parseInt(incomeMatch[1].replace(/,/g, ''));
        if (Math.abs(extractedIncome - user.income) < user.income * 0.2) {
          results.matches.push(`✓ Income amount verified (₹${extractedIncome.toLocaleString()})`);
          matchCount++;
        } else {
          results.mismatches.push(`✗ Income mismatch (Found: ₹${extractedIncome.toLocaleString()}, Expected: ₹${user.income.toLocaleString()})`);
        }
      }
      break;

    case 'community':
      // Check for category
      totalChecks++;
      const categoryLower = user.category.toLowerCase();
      const categoryKeywords = ['caste', 'community', 'certificate', categoryLower];
      const hasCategoryKeywords = categoryKeywords.some(keyword => text.includes(keyword));
      
      if (hasCategoryKeywords) {
        results.matches.push(`✓ Community certificate detected (${user.category})`);
        matchCount++;
      } else {
        results.mismatches.push('✗ Community certificate not verified');
      }

      // Check for name
      totalChecks++;
      const communityNameParts = user.fullName.toLowerCase().split(' ');
      const communityNameMatches = communityNameParts.filter(part => text.includes(part));
      if (communityNameMatches.length >= Math.ceil(communityNameParts.length / 2)) {
        results.matches.push(`✓ Name matched on certificate`);
        matchCount++;
      } else {
        results.mismatches.push('✗ Name not found on certificate');
      }

      // Check for issuing authority
      totalChecks++;
      const authorityKeywords = ['tahsildar', 'collector', 'government', 'authority'];
      const hasAuthority = authorityKeywords.some(keyword => text.includes(keyword));
      if (hasAuthority) {
        results.matches.push('✓ Issuing authority detected');
        matchCount++;
      }
      break;

    case 'disability':
      // Check for disability keywords
      totalChecks++;
      const disabilityKeywords = ['disability', 'handicap', 'pwd', 'differently abled', 'disabled'];
      const hasDisabilityKeywords = disabilityKeywords.some(keyword => text.includes(keyword));
      
      if (hasDisabilityKeywords) {
        results.matches.push('✓ Disability certificate detected');
        matchCount++;
      } else {
        results.mismatches.push('✗ Disability certificate not verified');
      }

      // Check for name
      totalChecks++;
      const disabilityNameParts = user.fullName.toLowerCase().split(' ');
      const disabilityNameMatches = disabilityNameParts.filter(part => text.includes(part));
      if (disabilityNameMatches.length >= Math.ceil(disabilityNameParts.length / 2)) {
        results.matches.push(`✓ Name matched on certificate`);
        matchCount++;
      } else {
        results.mismatches.push('✗ Name not found on certificate');
      }

      // Check for percentage
      totalChecks++;
      const percentagePattern = /(\d{1,3})\s*%/;
      const percentageMatch = text.match(percentagePattern);
      if (percentageMatch) {
        results.matches.push(`✓ Disability percentage found (${percentageMatch[1]}%)`);
        matchCount++;
      }
      break;
  }

  // Calculate confidence score
  results.confidence = totalChecks > 0 ? Math.round((matchCount / totalChecks) * 100) : 0;
  
  // Verification threshold: 60% or more matches
  results.verified = results.confidence >= 60;
  
  return results;
};

// Upload and verify document
router.post('/upload', protect, upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }

    const { documentType } = req.body;
    const validTypes = ['aadhaar', 'income', 'community', 'disability'];

    if (!validTypes.includes(documentType)) {
      return res.status(400).json({ message: 'Invalid document type' });
    }

    // Extract text using OCR
    const extractedText = await extractTextFromImage(req.file.path);

    // Verify document
    const verificationResult = verifyDocument(extractedText, req.user, documentType);

    // Update user's verified documents if verified
    if (verificationResult.verified) {
      await User.findByIdAndUpdate(req.user._id, {
        [`verifiedDocuments.${documentType}`]: true
      });
    }

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    res.json({
      success: true,
      documentType,
      verified: verificationResult.verified,
      confidence: verificationResult.confidence,
      matches: verificationResult.matches,
      mismatches: verificationResult.mismatches,
      extractedText: extractedText.substring(0, 200) // Return first 200 chars for debugging
    });

  } catch (error) {
    console.error('Document upload error:', error);
    
    // Clean up file if exists
    if (req.file && fs.existsSync(req.file.path)) {
      fs.unlinkSync(req.file.path);
    }

    res.status(500).json({ message: 'Error processing document', error: error.message });
  }
});

// Get verification status
router.get('/status', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('verifiedDocuments');
    res.json(user.verifiedDocuments);
  } catch (error) {
    console.error('Status fetch error:', error);
    res.status(500).json({ message: 'Error fetching verification status' });
  }
});

export default router;

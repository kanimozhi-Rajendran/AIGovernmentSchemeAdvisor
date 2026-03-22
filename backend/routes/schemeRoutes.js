import express from 'express';
import axios from 'axios';
import Scheme from '../models/Scheme.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Calculate eligibility score
const calculateEligibilityScore = (user, scheme) => {
  let score = 0;

  // Income match (30%)
  const incomeMatch = user.income <= scheme.incomeLimit ? 1 : 0;
  score += 0.3 * incomeMatch;

  // Age match (25%)
  const ageMatch = (user.age >= scheme.ageMin && user.age <= scheme.ageMax) ? 1 : 0;
  score += 0.25 * ageMatch;

  // Category match (25%)
  const categoryMatch = scheme.category.includes('All') || scheme.category.includes(user.category) ? 1 : 0;
  score += 0.25 * categoryMatch;

  // State match (20%)
  const stateMatch = scheme.state === 'All India' || scheme.state === user.state ? 1 : 0;
  score += 0.2 * stateMatch;

  return score;
};

// Get recommended schemes
router.get('/recommendations', protect, async (req, res) => {
  try {
    const user = req.user;

    // Step 1: Rule-based filtering
    const allSchemes = await Scheme.find();
    
    const eligibleSchemes = allSchemes.filter(scheme => {
      const ageMatch = user.age >= scheme.ageMin && user.age <= scheme.ageMax;
      const incomeMatch = user.income <= scheme.incomeLimit;
      const categoryMatch = scheme.category.includes('All') || scheme.category.includes(user.category);
      const stateMatch = scheme.state === 'All India' || scheme.state === user.state;

      return ageMatch && incomeMatch && categoryMatch && stateMatch;
    });

    // Step 2: Calculate eligibility scores
    const schemesWithScores = eligibleSchemes.map(scheme => ({
      ...scheme.toObject(),
      eligibilityScore: calculateEligibilityScore(user, scheme)
    }));

    // Step 3: Get ML predictions
    try {
      const mlPayload = {
        user_profile: {
          age: user.age,
          income: user.income,
          category: user.category,
          state: user.state,
          education: user.education,
          disability: user.disabilityStatus ? 1 : 0
        },
        schemes: schemesWithScores.map(s => ({
          scheme_id: s._id.toString(),
          eligibility_score: s.eligibilityScore
        }))
      };

      const mlResponse = await axios.post(
        `${process.env.ML_SERVICE_URL}/predict`,
        mlPayload,
        { timeout: 5000 }
      );

      // Step 4: Merge ML predictions with schemes
      const predictions = mlResponse.data.predictions || [];
      const finalSchemes = schemesWithScores.map(scheme => {
        const prediction = predictions.find(p => p.scheme_id === scheme._id.toString());
        return {
          ...scheme,
          mlProbability: prediction ? prediction.probability : 0.5
        };
      });

      // Step 5: Sort by ML probability, then eligibility score
      finalSchemes.sort((a, b) => {
        if (b.mlProbability !== a.mlProbability) {
          return b.mlProbability - a.mlProbability;
        }
        return b.eligibilityScore - a.eligibilityScore;
      });

      res.json({
        totalEligible: finalSchemes.length,
        schemes: finalSchemes
      });

    } catch (mlError) {
      console.warn('ML service unavailable, using rule-based only:', mlError.message);
      
      // Fallback: Sort by eligibility score only
      schemesWithScores.sort((a, b) => b.eligibilityScore - a.eligibilityScore);
      
      res.json({
        totalEligible: schemesWithScores.length,
        schemes: schemesWithScores.map(s => ({ ...s, mlProbability: null })),
        mlServiceAvailable: false
      });
    }

  } catch (error) {
    console.error('Recommendation error:', error);
    res.status(500).json({ message: 'Error fetching recommendations' });
  }
});

// Get all schemes
router.get('/', protect, async (req, res) => {
  try {
    const schemes = await Scheme.find();
    res.json(schemes);
  } catch (error) {
    console.error('Fetch schemes error:', error);
    res.status(500).json({ message: 'Error fetching schemes' });
  }
});

// Get single scheme
router.get('/:id', protect, async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }
    res.json(scheme);
  } catch (error) {
    console.error('Fetch scheme error:', error);
    res.status(500).json({ message: 'Error fetching scheme' });
  }
});

export default router;

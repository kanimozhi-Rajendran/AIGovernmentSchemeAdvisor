import express from 'express';
import Scheme from '../models/Scheme.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// FAQ Dataset
const faqData = {
  greetings: [
    "Hello! I'm your Government Scheme Assistant. How can I help you today?",
    "Hi there! I can help you find government schemes and answer your questions.",
    "Welcome! Ask me about government schemes, eligibility, or required documents."
  ],
  help: [
    "I can help you with:\n• Finding schemes you're eligible for\n• Explaining scheme benefits\n• Listing required documents\n• Understanding eligibility criteria\n• Application process guidance"
  ],
  thanks: [
    "You're welcome! Feel free to ask if you need more help.",
    "Happy to help! Let me know if you have other questions.",
    "Glad I could assist! Don't hesitate to ask anything else."
  ]
};

// Keywords for intent detection
const keywords = {
  farmers: ['farmer', 'agriculture', 'crop', 'farming', 'kisan', 'agricultural'],
  students: ['student', 'education', 'scholarship', 'study', 'college', 'university', 'school'],
  women: ['woman', 'women', 'girl', 'female', 'mother', 'maternity'],
  elderly: ['senior', 'elderly', 'old', 'pension', 'aged', 'vayoshri'],
  disabled: ['disability', 'disabled', 'handicapped', 'pwd', 'differently abled'],
  housing: ['house', 'housing', 'home', 'awas', 'shelter', 'construction'],
  health: ['health', 'medical', 'hospital', 'insurance', 'ayushman'],
  business: ['business', 'entrepreneur', 'startup', 'loan', 'mudra', 'enterprise'],
  employment: ['job', 'employment', 'work', 'skill', 'training', 'apprentice'],
  documents: ['document', 'documents', 'required', 'need', 'necessary', 'papers'],
  eligibility: ['eligible', 'eligibility', 'qualify', 'criteria', 'requirements'],
  apply: ['apply', 'application', 'how to apply', 'process', 'procedure']
};

// Detect intent from user message
const detectIntent = (message) => {
  const lowerMessage = message.toLowerCase();
  
  // Check for greetings
  if (/^(hi|hello|hey|greetings|namaste)/i.test(lowerMessage)) {
    return 'greeting';
  }
  
  // Check for thanks
  if (/(thank|thanks|appreciate)/i.test(lowerMessage)) {
    return 'thanks';
  }
  
  // Check for help
  if (/(help|assist|support|guide)/i.test(lowerMessage)) {
    return 'help';
  }
  
  // Check for category-specific queries
  for (const [category, words] of Object.entries(keywords)) {
    if (words.some(word => lowerMessage.includes(word))) {
      return category;
    }
  }
  
  return 'general';
};

// Generate response based on intent
const generateResponse = async (intent, message, user) => {
  switch (intent) {
    case 'greeting':
      return faqData.greetings[Math.floor(Math.random() * faqData.greetings.length)];
    
    case 'thanks':
      return faqData.thanks[Math.floor(Math.random() * faqData.thanks.length)];
    
    case 'help':
      return faqData.help[0];
    
    case 'farmers':
      const farmerSchemes = await Scheme.find({
        $or: [
          { name: /kisan|farm|crop|agriculture/i },
          { description: /farmer|agriculture|crop/i }
        ]
      }).limit(3);
      
      if (farmerSchemes.length > 0) {
        let response = "Here are some schemes for farmers:\n\n";
        farmerSchemes.forEach((scheme, index) => {
          response += `${index + 1}. ${scheme.name}\n   ${scheme.benefits}\n\n`;
        });
        return response;
      }
      return "I found several schemes for farmers. Please check the Schemes page for detailed information.";
    
    case 'students':
      const studentSchemes = await Scheme.find({
        $or: [
          { name: /scholarship|student|education/i },
          { description: /student|education|scholarship/i }
        ]
      }).limit(3);
      
      if (studentSchemes.length > 0) {
        let response = "Here are some schemes for students:\n\n";
        studentSchemes.forEach((scheme, index) => {
          response += `${index + 1}. ${scheme.name}\n   ${scheme.benefits}\n\n`;
        });
        return response;
      }
      return "I found several scholarship schemes. Please check the Schemes page for detailed information.";
    
    case 'women':
      const womenSchemes = await Scheme.find({
        $or: [
          { name: /women|girl|beti|matru/i },
          { description: /women|girl|mother/i }
        ]
      }).limit(3);
      
      if (womenSchemes.length > 0) {
        let response = "Here are some schemes for women:\n\n";
        womenSchemes.forEach((scheme, index) => {
          response += `${index + 1}. ${scheme.name}\n   ${scheme.benefits}\n\n`;
        });
        return response;
      }
      return "I found several schemes for women. Please check the Schemes page for detailed information.";
    
    case 'housing':
      const housingSchemes = await Scheme.find({
        $or: [
          { name: /awas|housing|home/i },
          { description: /housing|home|shelter/i }
        ]
      }).limit(3);
      
      if (housingSchemes.length > 0) {
        let response = "Here are some housing schemes:\n\n";
        housingSchemes.forEach((scheme, index) => {
          response += `${index + 1}. ${scheme.name}\n   ${scheme.benefits}\n\n`;
        });
        return response;
      }
      return "I found several housing schemes. Please check the Schemes page for detailed information.";
    
    case 'documents':
      if (user) {
        return `Based on your profile, you typically need:\n\n✔ Aadhaar Card\n✔ Income Certificate\n✔ Category Certificate (${user.category})\n✔ Bank Account Details\n✔ Address Proof\n\nSpecific schemes may require additional documents. Check the 'Apply Now' button on each scheme for exact requirements.`;
      }
      return "Common documents required for most schemes:\n\n✔ Aadhaar Card\n✔ Income Certificate\n✔ Category Certificate\n✔ Bank Account Details\n✔ Address Proof\n\nCheck specific scheme requirements by clicking 'Apply Now' on the scheme card.";
    
    case 'eligibility':
      if (user) {
        return `Based on your profile:\n\n• Age: ${user.age} years\n• Income: ₹${user.income.toLocaleString()}\n• Category: ${user.category}\n• State: ${user.state}\n\nYou can view personalized recommendations on the Schemes page. The system automatically filters schemes based on your eligibility.`;
      }
      return "Eligibility depends on factors like:\n• Age\n• Income\n• Category (SC/ST/OBC/General)\n• State\n• Occupation\n\nPlease check the Schemes page for personalized recommendations based on your profile.";
    
    case 'apply':
      return "To apply for a scheme:\n\n1. Go to the Schemes page\n2. Find your recommended schemes\n3. Click 'Apply Now' button\n4. Review required documents\n5. Click 'Proceed to Apply' to visit the official website\n6. Complete the application on the official portal\n\nMake sure you have all required documents ready before applying!";
    
    default:
      return "I'm here to help you with government schemes! You can ask me about:\n\n• Schemes for specific groups (farmers, students, women, etc.)\n• Required documents\n• Eligibility criteria\n• Application process\n\nWhat would you like to know?";
  }
};

// Chatbot endpoint
router.post('/chat', protect, async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!message || message.trim() === '') {
      return res.status(400).json({ message: 'Message is required' });
    }
    
    // Detect intent
    const intent = detectIntent(message);
    
    // Generate response
    const response = await generateResponse(intent, message, req.user);
    
    res.json({
      success: true,
      message: response,
      intent: intent
    });
    
  } catch (error) {
    console.error('Chatbot error:', error);
    res.status(500).json({ message: 'Error processing your message' });
  }
});

export default router;

import mongoose from 'mongoose';

const schemeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  ageMin: {
    type: Number,
    required: true,
    min: 0
  },
  ageMax: {
    type: Number,
    required: true,
    max: 120
  },
  incomeLimit: {
    type: Number,
    required: true
  },
  category: {
    type: [String],
    required: true,
    enum: ['General', 'OBC', 'SC', 'ST', 'All']
  },
  state: {
    type: String,
    required: true,
    trim: true
  },
  benefits: {
    type: String,
    required: true
  },
  requiredDocuments: {
    type: [String],
    required: true
  },
  eligibilityDetails: {
    type: String,
    default: ''
  },
  applicationProcess: {
    type: String,
    default: ''
  },
  officialWebsite: {
    type: String,
    default: ''
  }
}, {
  timestamps: true
});

export default mongoose.model('Scheme', schemeSchema);

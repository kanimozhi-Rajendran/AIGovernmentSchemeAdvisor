import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Scheme from '../models/Scheme.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const schemesData = JSON.parse(readFileSync(join(__dirname, 'schemes_seed_extended.json'), 'utf-8'));

const seedSchemes = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ MongoDB connected');

    // Clear existing schemes
    await Scheme.deleteMany({});
    console.log('🗑️  Cleared existing schemes');

    // Insert new schemes
    await Scheme.insertMany(schemesData);
    console.log(`✅ Inserted ${schemesData.length} schemes`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedSchemes();

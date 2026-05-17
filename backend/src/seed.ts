import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { Lead } from './models/Lead.js';

dotenv.config();

const dummyLeads = [
  { name: "Rahul Sharma", email: "rahul@alpha.com", status: "New", source: "Website" },
  { name: "Priya Patel", email: "priya@beta.io", status: "Qualified", source: "Instagram" },
  { name: "Amit Verma", email: "amit@gamma.org", status: "Contacted", source: "Referral" },
  { name: "Sneha Nair", email: "sneha@delta.tech", status: "Lost", source: "Website" }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGO_URI || '');
    // Clean out old records first
    await Lead.deleteMany({});
    // Insert new sample records
    await Lead.insertMany(dummyLeads);
    console.log('🌱 Mock pipeline data injected successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
}

seedDatabase();

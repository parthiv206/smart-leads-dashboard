import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import leadRoutes from './routes/leadRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable sharing so our frontend can talk to the backend
app.use(cors());
app.use(express.json());

// Link our leads routes
app.use('/api/leads', leadRoutes);

// Connect to the Database
mongoose.connect(process.env.MONGO_URI || '')
  .then(() => {
    console.log('☘️ Connected to MongoDB successfully!');
    app.listen(PORT, () => console.log(`🚀 Server running smoothly on port ${PORT}`));
  })
  .catch((err) => console.error('❌ Database connection error:', err));

import { Schema, model } from 'mongoose';
import { ILead } from '../types/index.js';

const LeadSchema = new Schema<ILead>({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  status: { type: String, enum: ['New', 'Contacted', 'Qualified', 'Lost'], default: 'New' },
  source: { type: String, enum: ['Website', 'Instagram', 'Referral'], required: true },
  createdAt: { type: Date, default: Date.now }
});

export const Lead = model<ILead>('Lead', LeadSchema);

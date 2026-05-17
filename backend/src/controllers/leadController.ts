import { Request, Response } from 'express';
import { Lead } from '../models/Lead.js';

export const getLeads = async (req: Request, res: Response) => {
  try {
    const { status, source, search, sortBy } = req.query;
    let query: any = {};

    if (status) query.status = status;
    if (source) query.source = source;
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }

    const page = parseInt(req.query.page as string) || 1;
    const limit = 10;
    const skip = (page - 1) * limit;
    const sortOrder = sortBy === 'oldest' ? 1 : -1;

    const leads = await Lead.find(query).sort({ createdAt: sortOrder }).skip(skip).limit(limit);
    const totalLeads = await Lead.countDocuments(query);

    res.json({
      data: leads,
      metadata: { totalLeads, page, totalPages: Math.ceil(totalLeads / limit) }
    });
  } catch (error) {
    res.status(500).json({ error: 'Server Error' });
  }
};

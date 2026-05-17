import { Router } from 'express';
import { getLeads } from '../controllers/leadController.js';

const router = Router();

router.get('/', getLeads);

export default router;

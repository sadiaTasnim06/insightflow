import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import { getMetricsSummary, getMetricsTrends } from '../services/metricsService.js';
import { updateCustomerCount } from '../models/Settings.js';
import { AppError } from '../middleware/errorHandler.js';

type Range = '7d' | '30d' | '90d';

const parseRange = (value: unknown): Range => {
  if (value === '7d' || value === '30d' || value === '90d') return value;
  return '30d';
};

export const summary = async (req: AuthRequest, res: Response) => {
  const range = parseRange(req.query.range);
  const data = await getMetricsSummary(range);
  res.json(data);
};

export const trends = async (req: AuthRequest, res: Response) => {
  const range = parseRange(req.query.range);
  const data = await getMetricsTrends(range);
  res.json({ range, data });
};

export const updateCustomers = async (req: AuthRequest, res: Response) => {
  const { delta } = req.body as { delta: 1 | -1 };
  const customerCount = await updateCustomerCount(delta);
  res.json({ customerCount });
};

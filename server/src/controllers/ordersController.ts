import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.js';
import {
  getOrders,
  getOrderById,
  createOrder,
  updateOrder,
  deleteOrder,
} from '../services/ordersService.js';
import { AppError } from '../middleware/errorHandler.js';

const parseId = (id: string | string[] | undefined): string => {
  const value = Array.isArray(id) ? id[0] : id;
  if (!value) throw new AppError(400, 'Order ID required');
  return value;
};

export const listOrders = async (req: AuthRequest, res: Response) => {
  const page = req.query.page ? Number(req.query.page) : undefined;
  const limit = req.query.limit ? Number(req.query.limit) : undefined;

  const data = await getOrders({
    page: Number.isFinite(page) ? page : undefined,
    limit: Number.isFinite(limit) ? limit : undefined,
    search: typeof req.query.search === 'string' ? req.query.search : undefined,
    status: typeof req.query.status === 'string' ? req.query.status : undefined,
    sortBy: typeof req.query.sortBy === 'string' ? req.query.sortBy : undefined,
    sortOrder: req.query.sortOrder === 'asc' ? 'asc' : 'desc',
    dateFrom: typeof req.query.dateFrom === 'string' ? req.query.dateFrom : undefined,
    dateTo: typeof req.query.dateTo === 'string' ? req.query.dateTo : undefined,
  });

  res.json(data);
};

export const getOrder = async (req: AuthRequest, res: Response) => {
  const id = parseId(req.params.id);
  const data = await getOrderById(id);
  res.json(data);
};

export const create = async (req: AuthRequest, res: Response) => {
  const data = await createOrder(req.body);
  res.status(201).json(data);
};

export const update = async (req: AuthRequest, res: Response) => {
  const id = parseId(req.params.id);
  const data = await updateOrder(id, req.body);
  res.json(data);
};

export const remove = async (req: AuthRequest, res: Response) => {
  const id = parseId(req.params.id);
  await deleteOrder(id);
  res.status(204).send();
};

import { FilterQuery } from 'mongoose';
import { Order, IOrder, IOrderItem, OrderStatus } from '../models/Order.js';
import { AppError } from '../middleware/errorHandler.js';

export interface OrderInput {
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  items: IOrderItem[];
}

const calculateAmount = (items: IOrderItem[]) =>
  items.reduce((sum, item) => sum + item.price * item.quantity, 0);

const generateOrderNumber = () => `ORD-${Date.now()}`;

const toOrderResponse = (order: {
  _id: { toString(): string };
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  amount: number;
  items: IOrderItem[];
  createdAt: Date;
}) => ({
  id: order._id.toString(),
  orderNumber: order.orderNumber,
  customerName: order.customerName,
  customerEmail: order.customerEmail,
  status: order.status,
  amount: order.amount,
  items: order.items,
  createdAt: order.createdAt,
});

export interface OrdersQuery {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
  dateFrom?: string;
  dateTo?: string;
}

const ALLOWED_SORT_FIELDS = ['createdAt', 'amount', 'status', 'orderNumber'] as const;

export const getOrders = async (query: OrdersQuery) => {
  const page = Math.max(1, query.page ?? 1);
  const limit = Math.min(50, Math.max(1, query.limit ?? 10));
  const skip = (page - 1) * limit;

  const filter: FilterQuery<IOrder> = {};

  if (query.search) {
    const searchRegex = new RegExp(query.search, 'i');
    filter.$or = [
      { orderNumber: searchRegex },
      { customerName: searchRegex },
      { customerEmail: searchRegex },
    ];
  }

  if (query.status) {
    const statuses = query.status.split(',').filter(Boolean) as OrderStatus[];
    if (statuses.length > 0) {
      filter.status = { $in: statuses };
    }
  }

  if (query.dateFrom || query.dateTo) {
    filter.createdAt = {};
    if (query.dateFrom) filter.createdAt.$gte = new Date(query.dateFrom);
    if (query.dateTo) {
      const end = new Date(query.dateTo);
      end.setHours(23, 59, 59, 999);
      filter.createdAt.$lte = end;
    }
  }

  const sortBy = ALLOWED_SORT_FIELDS.includes(query.sortBy as typeof ALLOWED_SORT_FIELDS[number])
    ? query.sortBy!
    : 'createdAt';
  const sortOrder = query.sortOrder === 'asc' ? 1 : -1;

  const [orders, total] = await Promise.all([
    Order.find(filter)
      .sort({ [sortBy]: sortOrder })
      .skip(skip)
      .limit(limit)
      .lean(),
    Order.countDocuments(filter),
  ]);

  return {
    data: orders.map((o) => ({
      id: o._id.toString(),
      orderNumber: o.orderNumber,
      customerName: o.customerName,
      customerEmail: o.customerEmail,
      status: o.status,
      amount: o.amount,
      itemCount: o.items.length,
      createdAt: o.createdAt,
    })),
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
  };
};

export const getOrderById = async (id: string) => {
  const order = await Order.findById(id).lean();
  if (!order) {
    throw new AppError(404, 'Order not found');
  }

  return {
    ...toOrderResponse(order),
    itemCount: order.items.length,
  };
};

export const createOrder = async (input: OrderInput) => {
  const amount = calculateAmount(input.items);
  const order = await Order.create({
    orderNumber: generateOrderNumber(),
    customerName: input.customerName,
    customerEmail: input.customerEmail.toLowerCase(),
    status: input.status,
    amount,
    items: input.items,
  });

  return toOrderResponse(order);
};

export const updateOrder = async (id: string, input: OrderInput) => {
  const amount = calculateAmount(input.items);
  const order = await Order.findByIdAndUpdate(
    id,
    {
      customerName: input.customerName,
      customerEmail: input.customerEmail.toLowerCase(),
      status: input.status,
      amount,
      items: input.items,
    },
    { new: true },
  );

  if (!order) {
    throw new AppError(404, 'Order not found');
  }

  return toOrderResponse(order);
};

export const deleteOrder = async (id: string) => {
  const order = await Order.findByIdAndDelete(id);
  if (!order) {
    throw new AppError(404, 'Order not found');
  }
};

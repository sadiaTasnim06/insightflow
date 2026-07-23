import { Order } from '../models/Order.js';
import { getCustomerCount } from '../models/Settings.js';

type Range = '7d' | '30d' | '90d';

const rangeToDays: Record<Range, number> = { '7d': 7, '30d': 30, '90d': 90 };

const startOfDay = (date: Date) => {
  const d = new Date(date);
  d.setHours(0, 0, 0, 0);
  return d;
};

const endOfDay = (date: Date) => {
  const d = new Date(date);
  d.setHours(23, 59, 59, 999);
  return d;
};

const percentChange = (current: number, previous: number) => {
  if (previous === 0) return current > 0 ? 100 : 0;
  return ((current - previous) / previous) * 100;
};

interface DailyAggregate {
  date: string;
  revenue: number;
  orders: number;
}

const aggregateOrdersInRange = async (start: Date, end: Date): Promise<DailyAggregate[]> => {
  const results = await Order.aggregate([
    {
      $match: {
        createdAt: { $gte: start, $lte: end },
        status: { $ne: 'cancelled' },
      },
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
        },
        revenue: { $sum: '$amount' },
        orders: { $sum: 1 },
      },
    },
    { $sort: { _id: 1 } },
  ]);

  return results.map((r) => ({
    date: r._id as string,
    revenue: r.revenue as number,
    orders: r.orders as number,
  }));
};

const sumAggregates = (data: DailyAggregate[]) => ({
  revenue: data.reduce((sum, d) => sum + d.revenue, 0),
  orders: data.reduce((sum, d) => sum + d.orders, 0),
});

const fillDateRange = (start: Date, end: Date, data: DailyAggregate[]): DailyAggregate[] => {
  const map = new Map(data.map((d) => [d.date, d]));
  const filled: DailyAggregate[] = [];
  const cursor = new Date(start);

  while (cursor <= end) {
    const key = cursor.toISOString().split('T')[0]!;
    filled.push(map.get(key) ?? { date: key, revenue: 0, orders: 0 });
    cursor.setDate(cursor.getDate() + 1);
  }

  return filled;
};

export const getMetricsSummary = async (range: Range = '30d') => {
  const days = rangeToDays[range];
  const now = endOfDay(new Date());
  const currentStart = startOfDay(new Date());
  currentStart.setDate(currentStart.getDate() - days + 1);

  const previousEnd = new Date(currentStart);
  previousEnd.setDate(previousEnd.getDate() - 1);
  previousEnd.setHours(23, 59, 59, 999);
  const previousStart = startOfDay(new Date(previousEnd));
  previousStart.setDate(previousStart.getDate() - days + 1);

  const [currentData, previousData, customerCount] = await Promise.all([
    aggregateOrdersInRange(currentStart, now),
    aggregateOrdersInRange(previousStart, previousEnd),
    getCustomerCount(),
  ]);

  const current = sumAggregates(currentData);
  const previous = sumAggregates(previousData);

  return {
    range,
    revenue: { value: current.revenue, change: percentChange(current.revenue, previous.revenue) },
    orders: { value: current.orders, change: percentChange(current.orders, previous.orders) },
    customers: { value: customerCount, change: 0 },
  };
};

export const getMetricsTrends = async (range: Range = '30d') => {
  const days = rangeToDays[range];
  const now = endOfDay(new Date());
  const start = startOfDay(new Date());
  start.setDate(start.getDate() - days + 1);

  const data = await aggregateOrdersInRange(start, now);
  return fillDateRange(start, now, data);
};

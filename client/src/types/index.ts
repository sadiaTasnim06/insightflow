export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
  createdAt: string;
}

export type MetricRange = '7d' | '30d' | '90d';

export interface MetricValue {
  value: number;
  change: number;
}

export interface MetricsSummary {
  range: MetricRange;
  revenue: MetricValue;
  orders: MetricValue;
  customers: MetricValue;
}

export interface TrendPoint {
  date: string;
  revenue: number;
  orders: number;
}

export interface MetricsTrends {
  range: MetricRange;
  data: TrendPoint[];
}

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderListItem {
  id: string;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  amount: number;
  itemCount: number;
  createdAt: string;
}

export interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface OrderDetail extends Omit<OrderListItem, 'itemCount'> {
  items: OrderItem[];
}

export interface OrderInput {
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  items: OrderItem[];
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface OrdersResponse {
  data: OrderListItem[];
  pagination: Pagination;
}

export interface AuthResponse {
  user: User;
  token: string;
}

export interface CustomerCountResponse {
  customerCount: number;
}

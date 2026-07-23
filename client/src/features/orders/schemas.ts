import { z } from 'zod';

const orderItemSchema = z.object({
  name: z.string().min(1, 'Product name is required'),
  quantity: z.number().int().min(1, 'Quantity must be at least 1'),
  price: z.number().min(0, 'Price must be 0 or greater'),
});

export const orderFormSchema = z.object({
  customerName: z.string().min(2, 'Customer name must be at least 2 characters'),
  customerEmail: z.string().email('Enter a valid email'),
  status: z.enum(['pending', 'processing', 'shipped', 'delivered', 'cancelled']),
  items: z.array(orderItemSchema).min(1, 'At least one item is required'),
});

export type OrderFormValues = z.infer<typeof orderFormSchema>;

export const defaultOrderFormValues: OrderFormValues = {
  customerName: '',
  customerEmail: '',
  status: 'pending',
  items: [{ name: '', quantity: 1, price: 0 }],
};

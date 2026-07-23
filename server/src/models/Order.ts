import mongoose, { Schema, Document, Types } from 'mongoose';

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface IOrderItem {
  name: string;
  quantity: number;
  price: number;
}

export interface IOrder extends Document {
  _id: Types.ObjectId;
  orderNumber: string;
  customerName: string;
  customerEmail: string;
  status: OrderStatus;
  amount: number;
  items: IOrderItem[];
  createdAt: Date;
}

const orderItemSchema = new Schema<IOrderItem>(
  {
    name: { type: String, required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false },
);

const orderSchema = new Schema<IOrder>(
  {
    orderNumber: { type: String, required: true, unique: true },
    customerName: { type: String, required: true },
    customerEmail: { type: String, required: true, lowercase: true },
    status: {
      type: String,
      enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
      required: true,
    },
    amount: { type: Number, required: true, min: 0 },
    items: { type: [orderItemSchema], required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } },
);

orderSchema.index({ customerName: 'text', orderNumber: 'text', customerEmail: 'text' });
orderSchema.index({ status: 1, createdAt: -1 });

export const Order = mongoose.model<IOrder>('Order', orderSchema);

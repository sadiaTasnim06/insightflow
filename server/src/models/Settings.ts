import mongoose, { Schema, Document } from 'mongoose';

export interface ISettings extends Document {
  key: string;
  customerCount: number;
}

const settingsSchema = new Schema<ISettings>(
  {
    key: { type: String, required: true, unique: true },
    customerCount: { type: Number, required: true, default: 0, min: 0 },
  },
  { timestamps: false },
);

export const Settings = mongoose.model<ISettings>('Settings', settingsSchema);

const GLOBAL_KEY = 'global';

export const getCustomerCount = async (): Promise<number> => {
  const settings = await Settings.findOneAndUpdate(
    { key: GLOBAL_KEY },
    { $setOnInsert: { customerCount: 0 } },
    { upsert: true, new: true },
  );
  return settings.customerCount;
};

export const updateCustomerCount = async (delta: number): Promise<number> => {
  let settings = await Settings.findOneAndUpdate(
    { key: GLOBAL_KEY },
    { $setOnInsert: { customerCount: 0 } },
    { upsert: true, new: true },
  );

  if (!settings) {
    settings = await Settings.create({ key: GLOBAL_KEY, customerCount: 0 });
  }

  const newCount = Math.max(0, settings.customerCount + delta);
  const updated = await Settings.findOneAndUpdate(
    { key: GLOBAL_KEY },
    { $set: { customerCount: newCount } },
    { new: true },
  );

  return updated?.customerCount ?? 0;
};

import mongoose from 'mongoose';
import { config } from './config/index.js';
import { createApp } from './app.js';
import { seedDatabase } from './seed.js';

const start = async () => {
  await mongoose.connect(config.mongoUri);
  console.log('Connected to MongoDB');

  if (config.seedDb) {
    await seedDatabase();
  }

  const app = createApp();
  app.listen(config.port, () => {
    console.log(`Server running on port ${config.port}`);
  });
};

start().catch((error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});

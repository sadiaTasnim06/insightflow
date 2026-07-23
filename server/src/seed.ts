import bcrypt from 'bcrypt';
import { User } from './models/User.js';

const DEMO_EMAIL = 'demo@insightflow.com';
const DEMO_PASSWORD = 'Demo123!';

export const seedDatabase = async () => {
  const existingDemo = await User.findOne({ email: DEMO_EMAIL });
  if (!existingDemo) {
    const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 12);
    await User.create({
      email: DEMO_EMAIL,
      passwordHash,
      name: 'Demo User',
      role: 'user',
    });
    console.log('Seeded demo user');
  }
};

import { Router } from 'express';
import * as authController from '../controllers/authController.js';
import * as metricsController from '../controllers/metricsController.js';
import * as ordersController from '../controllers/ordersController.js';
import { authenticate } from '../middleware/auth.js';
import { validate } from '../middleware/validate.js';
import { asyncHandler } from '../middleware/asyncHandler.js';
import { registerSchema, loginSchema } from '../validators/auth.js';
import {
  createOrderSchema,
  updateOrderSchema,
  updateCustomerCountSchema,
} from '../validators/order.js';

const authRouter = Router();
authRouter.post('/register', validate(registerSchema), asyncHandler(authController.register));
authRouter.post('/login', validate(loginSchema), asyncHandler(authController.login));
authRouter.post('/logout', asyncHandler(authController.logout));
authRouter.get('/me', authenticate, asyncHandler(authController.me));

const metricsRouter = Router();
metricsRouter.use(authenticate);
metricsRouter.get('/summary', asyncHandler(metricsController.summary));
metricsRouter.get('/trends', asyncHandler(metricsController.trends));
metricsRouter.patch(
  '/customers',
  validate(updateCustomerCountSchema),
  asyncHandler(metricsController.updateCustomers),
);

const ordersRouter = Router();
ordersRouter.use(authenticate);
ordersRouter.get('/', asyncHandler(ordersController.listOrders));
ordersRouter.post('/', validate(createOrderSchema), asyncHandler(ordersController.create));
ordersRouter.get('/:id', asyncHandler(ordersController.getOrder));
ordersRouter.patch('/:id', validate(updateOrderSchema), asyncHandler(ordersController.update));
ordersRouter.delete('/:id', asyncHandler(ordersController.remove));

export { authRouter, metricsRouter, ordersRouter };

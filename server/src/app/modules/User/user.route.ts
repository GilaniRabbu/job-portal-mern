import express from 'express';
import UserController from './user.controller';
import validateRequest from '../../middlewares/validateRequest';
import { userValidation } from './user.validation';
import { rateLimit } from '../../middlewares/rateLimiter';

const router = express.Router();

router.post(
  '/create',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    message: 'Too many signup attempts. Please try again later.',
  }),
  validateRequest(userValidation.createUserValidationSchema),
  UserController.createUser
);

export const UserRoute = router;

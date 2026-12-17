import express from 'express';
import { AuthController } from './auth.controller';
import validateRequest from '../../middlewares/validateRequest';
import { authValidation } from './auth.validation';
import { rateLimit } from '../../middlewares/rateLimiter';

const router = express.Router();

router.post(
  '/login',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 30,
    message: 'Too many login attempts. Please try again later.',
  }),
  validateRequest(authValidation.loginValidationSchema),
  AuthController.loginUser
);
router.post('/refresh-token', AuthController.refreshToken);
router.post('/logout', AuthController.logoutUser);

export const AuthRoute = router;

import { Request, Response } from 'express';
import httpStatus from 'http-status';
import { CookieOptions } from 'express';
import catchAsync from '../../../shared/catchAsync';
import sendResponse from '../../../shared/sendResponse';
import { AuthServices } from './auth.service';
import config from '../../../config';

const REFRESH_TOKEN_MAX_AGE = 7 * 24 * 60 * 60 * 1000;

const refreshCookieOptions: CookieOptions = {
  httpOnly: true,
  secure: config.env === 'production',
  sameSite: config.env === 'production' ? 'none' : 'lax',
  path: '/',
  maxAge: REFRESH_TOKEN_MAX_AGE,
};

const loginUser = catchAsync(async (req: Request, res: Response) => {
  const { email, password } = req.body;
  const result = await AuthServices.loginUser({ email, password });

  res.cookie('refreshToken', result.refreshToken, refreshCookieOptions);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Login Successful',
    data: result,
  });
});

const refreshToken = catchAsync(async (req: Request, res: Response) => {
  const token = req.cookies?.refreshToken;
  const result = await AuthServices.refreshToken(token);

  res.cookie('refreshToken', result.refreshToken, refreshCookieOptions);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Token refreshed successfully',
    data: result,
  });
});

const logoutUser = catchAsync(async (req: Request, res: Response) => {
  const { maxAge: _maxAge, ...clearOptions } = refreshCookieOptions;
  res.clearCookie('refreshToken', clearOptions);

  sendResponse(res, {
    statusCode: httpStatus.OK,
    success: true,
    message: 'Logout Successful',
    data: null,
  });
});

export const AuthController = {
  loginUser,
  refreshToken,
  logoutUser,
};

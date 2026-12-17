import { NextFunction, Request, Response } from 'express';
import config from '../../config';
import { JwtPayload, Secret } from 'jsonwebtoken';
import httpStatus from 'http-status';
import ApiError from '../../errors/ApiErrors';
import { jwtHelpers } from '../../helpars/jwtHelpers';
import User from '../modules/User/user.model';

export const extractToken = (authorizationHeader?: string): string | null => {
  if (!authorizationHeader) return null;
  const match = authorizationHeader.match(/^Bearer\s+(.+)$/i);
  if (match) return match[1].trim();
  // Fallback: accept a raw token for legacy clients
  return authorizationHeader.trim() || null;
};

const assertUserIsActive = (user: {
  isDeleted?: boolean;
  userStatus?: string;
}) => {
  if (user.isDeleted || user.userStatus === 'DELETED') {
    throw new ApiError(httpStatus.FORBIDDEN, 'This account has been deleted!');
  }
  if (user.userStatus === 'BLOCKED') {
    throw new ApiError(httpStatus.FORBIDDEN, 'Your account is blocked!');
  }
};

const auth = (...roles: string[]) => {
  return async (
    req: Request & { user?: any },
    res: Response,
    next: NextFunction
  ) => {
    try {
      const token = extractToken(req.headers.authorization);
      if (!token) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized!');
      }

      const verifiedUser = jwtHelpers.verifyToken(
        token,
        config.jwt.access_token_secret as Secret
      ) as JwtPayload;

      if (!verifiedUser?.id && !verifiedUser?.email) {
        throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized!');
      }

      const user = verifiedUser.id
        ? await User.findById(verifiedUser.id)
        : await User.findOne({ email: verifiedUser.email });

      if (!user) {
        throw new ApiError(httpStatus.NOT_FOUND, 'User not found!');
      }

      assertUserIsActive(user);

      if (roles.length && !roles.includes(user.role)) {
        throw new ApiError(
          httpStatus.FORBIDDEN,
          'Forbidden! You are not authorized!'
        );
      }

      req.user = user;
      return next();
    } catch (err) {
      return next(err);
    }
  };
};

export const checkOTP = async (
  req: Request & { user?: any },
  res: Response,
  next: NextFunction
) => {
  try {
    const token = extractToken(req.headers.authorization);

    if (!token) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized!');
    }

    const verifiedUser = jwtHelpers.verifyToken(
      token,
      config.jwt.otp_token_secret as Secret
    ) as JwtPayload;

    if (!verifiedUser?.email) {
      throw new ApiError(httpStatus.UNAUTHORIZED, 'You are not authorized!');
    }

    const user = verifiedUser.id
      ? await User.findById(verifiedUser.id)
      : await User.findOne({ email: verifiedUser.email });

    if (!user) {
      throw new ApiError(httpStatus.NOT_FOUND, 'User not found!');
    }

    req.user = verifiedUser;
    return next();
  } catch (err) {
    return next(err);
  }
};

export default auth;

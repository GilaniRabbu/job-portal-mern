import bcrypt from 'bcryptjs';
import httpStatus from 'http-status';
import { JwtPayload, Secret } from 'jsonwebtoken';
import config from '../../../config';
import { jwtHelpers } from '../../../helpars/jwtHelpers';
import ApiError from '../../../errors/ApiErrors';
import User from '../User/user.model';

type LoginPayload = {
  email: string;
  password: string;
};

type AuthResult = {
  accessToken: string;
  refreshToken: string;
  user: Record<string, unknown>;
};

const assertUserCanLogin = (user: {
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

const createTokens = (user: {
  _id: unknown;
  email: string;
  name: string;
}) => {
  const jwtPayload = {
    id: String(user._id),
    email: user.email,
    name: user.name,
  };

  const accessToken = jwtHelpers.generateToken(
    jwtPayload,
    config.jwt.access_token_secret as Secret,
    config.jwt.access_token_expires_in as string
  );

  const refreshToken = jwtHelpers.generateToken(
    jwtPayload,
    config.jwt.refresh_token_secret as Secret,
    config.jwt.refresh_token_expires_in as string
  );

  return { accessToken, refreshToken };
};

const loginUser = async (payload: LoginPayload): Promise<AuthResult> => {
  const email =
    typeof payload.email === 'string'
      ? payload.email.trim().toLowerCase()
      : '';
  const password = typeof payload.password === 'string' ? payload.password : '';

  if (!email || !password) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Email and password are required'
    );
  }

  // Password is excluded by default, so explicitly select it for comparison.
  const user = await User.findOne({ email }).select('+password');

  if (!user || !user.password) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid email or password');
  }

  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid email or password');
  }

  assertUserCanLogin(user);

  const { accessToken, refreshToken } = createTokens(user);
  const userObject = user.toObject() as unknown as Record<string, unknown>;
  delete userObject.password;

  return {
    accessToken,
    refreshToken,
    user: userObject,
  };
};

const refreshToken = async (token: string): Promise<AuthResult> => {
  if (!token) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Refresh token is required');
  }

  const verifiedUser = jwtHelpers.verifyToken(
    token,
    config.jwt.refresh_token_secret as Secret
  ) as JwtPayload;

  if (!verifiedUser?.id) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'Invalid refresh token');
  }

  const user = await User.findById(verifiedUser.id);
  if (!user) {
    throw new ApiError(httpStatus.UNAUTHORIZED, 'User not found');
  }

  assertUserCanLogin(user);

  const tokens = createTokens(user);
  const userObject = user.toObject() as unknown as Record<string, unknown>;
  delete userObject.password;

  return {
    ...tokens,
    user: userObject,
  };
};

export const AuthServices = {
  loginUser,
  refreshToken,
};

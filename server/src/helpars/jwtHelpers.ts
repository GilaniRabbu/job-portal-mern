import jwt, {
  JsonWebTokenError,
  JwtPayload,
  Secret,
  SignOptions,
  TokenExpiredError,
} from 'jsonwebtoken';
import config from '../config';
import ApiError from '../errors/ApiErrors';
import httpStatus from 'http-status';

type ExpiresIn = `${number}${'ms' | 's' | 'm' | 'h' | 'd' | 'w' | 'y'}`;

const assertSecret = (secret: Secret | undefined) => {
  if (!secret) {
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'JWT secret is not configured'
    );
  }
};

// Generic Token Generator
const generateToken = (
  payload: Record<string, unknown>,
  secret: Secret,
  expiresIn: string = '1d'
): string => {
  assertSecret(secret);

  const options: SignOptions = {
    algorithm: 'HS256',
    expiresIn: expiresIn as ExpiresIn,
  };

  return jwt.sign(payload, secret, options);
};

// Generic Token Verifier
const verifyToken = (token: string, secret: Secret): JwtPayload => {
  assertSecret(secret);
  return jwt.verify(token, secret, {
    algorithms: ['HS256'],
  }) as JwtPayload;
};

// OTP Token Verifier
const verifyOtpToken = (otpToken: string, userOtp: string): boolean => {
  try {
    const decoded = jwt.verify(
      otpToken,
      config.jwt.otp_token_secret as Secret,
      { algorithms: ['HS256'] }
    ) as { email?: string; otp?: string };

    if (!decoded.otp || !userOtp || decoded.otp !== userOtp) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid OTP.');
    }

    if (!decoded.email) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'Invalid OTP token.');
    }

    return true;
  } catch (err) {
    if (err instanceof ApiError) throw err;
    if (err instanceof TokenExpiredError) {
      throw new ApiError(httpStatus.BAD_REQUEST, 'OTP has expired.');
    }
    if (err instanceof JsonWebTokenError) {
      throw new ApiError(
        httpStatus.BAD_REQUEST,
        'Invalid or expired OTP token.'
      );
    }
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Invalid or expired OTP token.'
    );
  }
};

// Access Token Generator
const generateAccessToken = (payload: {
  id: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
}): string => {
  const accessTokenSecret = config.jwt.access_token_secret;
  const expiresIn = config.jwt.access_token_expires_in || '1d';

  if (!accessTokenSecret) {
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'ACCESS_TOKEN_SECRET is not defined'
    );
  }

  return generateToken(payload, accessTokenSecret, expiresIn as string);
};

// Refresh Token Generator
const generateRefreshToken = (payload: { id: string }): string => {
  const refreshTokenSecret = config.jwt.refresh_token_secret;
  const expiresIn = config.jwt.refresh_token_expires_in || '7d';

  if (!refreshTokenSecret) {
    throw new ApiError(
      httpStatus.INTERNAL_SERVER_ERROR,
      'REFRESH_TOKEN_SECRET is not defined'
    );
  }

  return generateToken(payload, refreshTokenSecret, expiresIn as string);
};

export const jwtHelpers = {
  generateToken,
  verifyToken,
  verifyOtpToken,
  generateAccessToken,
  generateRefreshToken,
};

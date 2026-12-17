import bcrypt from 'bcryptjs';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiErrors';
import config from '../../../config';
import User from './user.model';

export type CreateUserPayload = {
  name: string;
  email: string;
  password: string;
};

const getSaltRounds = (): number => {
  const rounds = Number(config.salt);
  return Number.isFinite(rounds) && rounds >= 10 ? rounds : 12;
};

const createUser = async (
  payload: CreateUserPayload
): Promise<Record<string, unknown>> => {
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const email =
    typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const password = typeof payload.password === 'string' ? payload.password : '';

  if (!name || !email || !password) {
    throw new ApiError(
      httpStatus.BAD_REQUEST,
      'Name, email and password are required'
    );
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(
      httpStatus.CONFLICT,
      'User already exists with this email'
    );
  }

  const hashedPassword = await bcrypt.hash(password, getSaltRounds());

  // Explicit allow-list prevents privilege escalation through mass assignment.
  const user = await User.create({
    name,
    email,
    password: hashedPassword,
  });

  const userObject = user.toObject() as unknown as Record<string, unknown>;
  delete userObject.password;
  return userObject;
};

export const UserService = {
  createUser,
};

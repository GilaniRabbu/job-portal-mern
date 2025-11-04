/* eslint-disable */

import * as bcrypt from 'bcrypt';
import httpStatus from 'http-status';
import ApiError from '../../../errors/ApiErrors';
import User from './user.model';

const createUser = async (payload: any): Promise<any> => {
  const existingUser = await User.findOne({ email: payload.email });
  if (existingUser) {
    throw new ApiError(
      httpStatus.CONFLICT,
      'User already exists with this email'
    );
  }

  const hashedPassword = await bcrypt.hash(payload.password, 10);

  const userData = {
    ...payload,
    password: hashedPassword,
  };

  const user = await User.create(userData);

  return user;
};

export const UserService = {
  createUser,
};

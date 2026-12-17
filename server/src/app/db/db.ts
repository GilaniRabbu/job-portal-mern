import bcrypt from 'bcryptjs';
import User from '../modules/User/user.model';
import config from '../../config';

// Creates the initial super admin from environment variables.
// Does nothing when the required variables are not set.
export const initiateSuperAdmin = async () => {
  const email = process.env.SUPER_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.SUPER_ADMIN_PASSWORD;
  if (!email || !password) {
    return;
  }

  const payload = {
    name: process.env.SUPER_ADMIN_NAME?.trim() || 'Super Admin',
    email,
    password,
    role: 'SUPER_ADMIN' as const,
  };

  try {
    const existingSuperAdmin = await User.findOne({ email: payload.email });

    if (existingSuperAdmin) {
      console.log('Super admin already exists');
      return;
    }

    const rounds = Number(config.salt);
    const hashedPassword = await bcrypt.hash(
      payload.password,
      Number.isFinite(rounds) && rounds >= 10 ? rounds : 12
    );

    const newUser = await User.create({
      ...payload,
      password: hashedPassword,
    });
    console.log(`Super Admin created with ID: ${newUser._id}`);
  } catch (error) {
    console.error('Error creating Super Admin:', error);
  }
};

import admin from 'firebase-admin';

// Load Firebase credentials from environment variables only.
// Never hardcode private keys in source control.
export const getServiceAccount = (): admin.ServiceAccount | null => {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT;
  if (!raw) return null;

  try {
    return JSON.parse(raw) as admin.ServiceAccount;
  } catch (error) {
    console.error('Invalid FIREBASE_SERVICE_ACCOUNT JSON:', error);
    return null;
  }
};

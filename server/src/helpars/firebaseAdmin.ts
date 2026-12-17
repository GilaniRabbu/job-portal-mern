import admin from 'firebase-admin';
import { getServiceAccount } from '../config/serviceAccount';

const serviceAccount = getServiceAccount();

if (serviceAccount && admin.apps.length === 0) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount),
  });
}

export default admin;

import {
  ObjectCannedACL,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import config from '../config';
import slugify from './slugify';

const endpoint = (
  config.s3.do_space_endpoint || 'https://nyc3.digitaloceanspaces.com'
).replace(/^https?:\/\//, '');

// Configure DigitalOcean Spaces
const s3 = new S3Client({
  region: 'nyc3',
  endpoint: config.s3.do_space_endpoint || `https://${endpoint}`,
  credentials: {
    accessKeyId: config.s3.do_space_accesskey || '',
    secretAccessKey: config.s3.do_space_secret_key || '',
  },
});

// Function to upload a file to DigitalOcean Space
export const uploadFileToSpace = async (
  file: Express.Multer.File,
  folder: string
) => {
  const bucket = config.s3.do_space_bucket;
  if (!bucket) {
    throw new Error(
      'DO_SPACE_BUCKET is not defined in the environment variables.'
    );
  }

  const safeFolder = path.basename(folder || 'uploads');
  const extension = path
    .extname(file.originalname)
    .replace(/[^.\w]/g, '')
    .toLowerCase();
  const baseName =
    slugify(path.basename(file.originalname, path.extname(file.originalname))) ||
    'file';
  const key = `${safeFolder}/${Date.now()}-${baseName}-${uuidv4()}${extension}`;

  const params = {
    Bucket: bucket,
    Key: key,
    Body: file.buffer,
    ContentType: file.mimetype,
    ACL: 'public-read' as ObjectCannedACL,
  };

  try {
    await s3.send(new PutObjectCommand(params));
    return `https://${bucket}.${endpoint}/${key}`;
  } catch (error) {
    console.error('Error uploading file:', error);
    throw error;
  }
};

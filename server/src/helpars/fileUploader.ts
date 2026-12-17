import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import slugify from '../utils/slugify';
import ApiError from '../errors/ApiErrors';
import httpStatus from 'http-status';

const uploadsDir = path.join(process.cwd(), 'uploads');

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/bmp',
  'image/tiff',
  'image/webp',
  'audio/mpeg',
  'video/mp4',
  'application/pdf',
];

const fileFilter = (
  _req: Express.Request,
  file: Express.Multer.File,
  cb: multer.FileFilterCallback
) => {
  if (allowedMimeTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ApiError(httpStatus.BAD_REQUEST, 'Invalid file type'));
  }
};

const storage = multer.diskStorage({
  destination: function (_req, _file, cb) {
    cb(null, uploadsDir);
  },
  filename: function (_req, file, cb) {
    const safeExt = path
      .extname(file.originalname)
      .replace(/[^.\w]/g, '')
      .toLowerCase();
    const baseName =
      slugify(path.basename(file.originalname, path.extname(file.originalname))) ||
      'file';
    cb(null, `${baseName}-${Date.now()}-${uuidv4()}${safeExt}`);
  },
});

const upload = multer({
  storage: storage,
  fileFilter,
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
});

// upload single image
const uploadProfilePicture = upload.single('profilePicture');

const uploadSingleImage = upload.single('image');
const uploadThumbnail = upload.single('thumbnail');

// upload multiple image
const uploadMultipleMedia = upload.fields([
  { name: 'logo', maxCount: 10 },
  { name: 'images', maxCount: 10 },
]);

const uploadMultipleImages = upload.array('images', 10);

export const fileUploader = {
  upload,
  uploadMultipleMedia,
  uploadProfilePicture,
  uploadSingleImage,
  uploadMultipleImages,
  uploadThumbnail,
};

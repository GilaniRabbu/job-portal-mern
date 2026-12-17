import fs from 'fs';
import multer from 'multer';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import slugify from '../utils/slugify';
import ApiError from '../errors/ApiErrors';
import httpStatus from 'http-status';

const allowedMimeTypes = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'image/bmp',
  'image/tiff',
  'image/webp',
  'audio/mpeg',
  'video/mp4',
];

export const fileFilter = (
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

// local file storage
export const createStorage = (folder?: string) => {
  const safeFolder = folder ? path.basename(folder) : undefined;
  const uploadFolder = safeFolder
    ? path.join(process.cwd(), 'uploads', safeFolder)
    : path.join(process.cwd(), 'uploads');

  if (!fs.existsSync(uploadFolder)) {
    fs.mkdirSync(uploadFolder, { recursive: true });
  }

  return multer.diskStorage({
    destination: function (_req, _file, cb) {
      cb(null, uploadFolder);
    },
    filename: function (_req, file, cb) {
      const uniqueSuffix = `${uuidv4()}-${Date.now()}`;
      const fileExtension = path
        .extname(file.originalname)
        .replace(/[^.\w]/g, '')
        .toLowerCase();

      const slugifiedName =
        slugify(path.basename(file.originalname, path.extname(file.originalname))) ||
        'file';

      const fileName = `${slugifiedName}-${uniqueSuffix}${fileExtension}`;

      cb(null, fileName);
    },
  });
};

const uploadLimits = { fileSize: 10 * 1024 * 1024 };

// Upload messageImages
const uploadMessageImages = multer({
  storage: createStorage('messages'),
  fileFilter: fileFilter,
  limits: uploadLimits,
}).fields([{ name: 'messageImages', maxCount: 10 }]);

// File uploader for profile images
const uploadProfileImage = multer({
  storage: createStorage('profile'),
  fileFilter: fileFilter,
  limits: uploadLimits,
}).single('profileImage');

const upload = multer({
  storage: createStorage(),
  fileFilter: fileFilter,
  limits: uploadLimits,
});

export const fileUploader = {
  upload,
  uploadProfileImage,
  uploadMessageImages,
};

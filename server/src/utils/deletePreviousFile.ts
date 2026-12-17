import fs from 'fs';
import path from 'path';

export const deleteFile = (imageUrl: string) => {
  if (!imageUrl || typeof imageUrl !== 'string') return;

  const uploadsRoot = path.resolve(process.cwd(), 'uploads');
  const cleanUrl = imageUrl.split('?')[0];
  const fileName = path.basename(cleanUrl);
  const absolutePath = path.resolve(uploadsRoot, fileName);

  // Only allow deleting files that are inside the uploads directory.
  if (!absolutePath.startsWith(uploadsRoot + path.sep)) {
    return;
  }

  if (fs.existsSync(absolutePath)) {
    fs.unlink(absolutePath, (err) => {
      if (err) {
        console.error('Error while deleting file:', err);
      } else {
        console.log('File deleted successfully:', absolutePath);
      }
    });
  } else {
    console.warn('File does not exist at path:', absolutePath);
  }
};

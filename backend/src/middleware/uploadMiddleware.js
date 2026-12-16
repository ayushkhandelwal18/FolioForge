import multer from 'multer';
import { AppError } from '../utils/appError.js';

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const isPdfMime = file.mimetype === 'application/pdf';
    const isPdfExt = file.originalname?.toLowerCase().endsWith('.pdf');
    if (!isPdfMime && !isPdfExt) {
      return cb(
        new AppError(400, 'INVALID_FILE_TYPE', 'Only PDF files are accepted. Please upload a .pdf resume.')
      );
    }
    cb(null, true);
  },
});

export function uploadResumeMiddleware(req, res, next) {
  const single = upload.single('resume');
  single(req, res, (err) => {
    if (err) {
      if (err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE') {
        return next(
          new AppError(400, 'FILE_TOO_LARGE', 'File exceeds the 5 MB size limit. Please upload a smaller PDF.')
        );
      }
      if (err instanceof AppError) {
        return next(err);
      }
      return next(new AppError(400, 'INVALID_FILE_TYPE', 'Could not process uploaded file.'));
    }

    if (!req.file) {
      return next(new AppError(400, 'NO_FILE', 'No resume file was uploaded.'));
    }

    const isPdfMime = req.file.mimetype === 'application/pdf';
    const hasMagicBytes =
      req.file.buffer &&
      req.file.buffer.length >= 4 &&
      req.file.buffer.subarray(0, 4).toString('ascii') === '%PDF';

    if (!isPdfMime || !hasMagicBytes) {
      return next(
        new AppError(400, 'INVALID_FILE_TYPE', 'Invalid PDF file. Please upload a valid .pdf document.')
      );
    }

    next();
  });
}

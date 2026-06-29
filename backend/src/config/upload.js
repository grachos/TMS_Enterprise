const multer = require('multer');
const path = require('path');
const { v4: uuidv4 } = require('uuid');
const { ValidationError } = require('../shared/errors/AppError');

const UPLOAD_DIR = process.env.UPLOAD_DIR || './uploads';
const MAX_SIZE = parseInt(process.env.MAX_FILE_SIZE, 10) || 10 * 1024 * 1024;
const ALLOWED_TYPES = (process.env.ALLOWED_MIME_TYPES || 'image/jpeg,image/png,image/gif,application/pdf')
  .split(',');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const modulePath = req.baseUrl.split('/').pop() || 'general';
    cb(null, path.join(UPLOAD_DIR, modulePath));
  },
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, `${uuidv4()}${ext}`);
  },
});

const fileFilter = (req, file, cb) => {
  if (ALLOWED_TYPES.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new ValidationError(`Tipo de archivo no permitido: ${file.mimetype}`), false);
  }
};

const upload = multer({
  storage,
  limits: { fileSize: MAX_SIZE },
  fileFilter,
});

module.exports = { upload };

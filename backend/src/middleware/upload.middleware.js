import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Storage configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    let uploadPath = 'uploads/';
    
    // Determine folder based on request URL
    if (req.originalUrl.includes('/api/properties')) {
      uploadPath += 'properties/';
    } else if (req.originalUrl.includes('/api/agents')) {
      uploadPath += 'agents/';
    } else if (req.originalUrl.includes('/api/tenants') || req.originalUrl.includes('/api/auth')) {
      uploadPath += 'tenants/';
    }

    // Ensure directory exists
    if (!fs.existsSync(uploadPath)) {
      fs.mkdirSync(uploadPath, { recursive: true });
    }
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname).toLowerCase();
    cb(null, `${file.fieldname}-${uniqueSuffix}${ext}`);
  }
});

// File validation
const fileFilter = (req, file, cb) => {
  const allowedFileTypes = /jpeg|jpg|png|webp/;
  const extension = allowedFileTypes.test(path.extname(file.originalname).toLowerCase());
  const mimeType = allowedFileTypes.test(file.mimetype);

  if (extension && mimeType) {
    return cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, JPG, PNG and WEBP are allowed.'));
  }
};

// Export specialized upload middlewares
export const uploadPropertyImage = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
  fileFilter
}).single('property_image');

export const uploadAgentImage = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB for profiles
  fileFilter
}).single('agent_image');

export const uploadTenantImage = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // 2MB for profiles
  fileFilter
}).single('tenant_image');

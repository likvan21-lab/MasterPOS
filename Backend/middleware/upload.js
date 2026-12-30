const multer = require('multer');
const path = require('path');

// Save images in public/uploads
const upload = multer({
  storage: multer.diskStorage({
    destination: (req, file, cb) => {
      cb(null, path.join(__dirname, '../public/uploads'));
    },
    filename: (req, file, cb) => {
      cb(null, Date.now() + path.extname(file.originalname));
    }
  }),

  // Allow image files only
  fileFilter: (req, file, cb) => {
    cb(null, file.mimetype.startsWith('image/'));
  },

  // Maximum file size: 2 MB
  limits: { fileSize: 2 * 1024 * 1024 }
});

module.exports = upload;

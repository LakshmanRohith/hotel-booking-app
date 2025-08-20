const express = require('express');
const multer = require('multer');
const path = require('path');
const router = express.Router();

const storage = multer.diskStorage({
  destination(req, file, cb) {
    cb(null, 'uploads/');
  },
  filename(req, file, cb) {
    cb(null, `${file.fieldname}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

router.post('/', upload.array('images', 5), (req, res) => {
  const filePaths = req.files.map(file => `/${file.path.replace(/\\/g, '/')}`);
  res.send(filePaths);
});

module.exports = router;
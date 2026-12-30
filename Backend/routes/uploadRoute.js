
const {uploadImage} = require('../controller/uploadController');
const express = require('express');
const router = express.Router();
const upload = require('../middleware/upload');

router.post('/',upload.single('image'), uploadImage);

module.exports = router;

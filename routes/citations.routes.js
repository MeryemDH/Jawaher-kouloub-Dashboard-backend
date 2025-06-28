const express = require('express');
const router = express.Router();
const upload = require('../middelwares/upload.js'); // multer middleware
const citationController = require('../controllers/citation.controllers.js');

router.post('/add', upload.single('file'), citationController.createCitationWithImage);

module.exports = router;

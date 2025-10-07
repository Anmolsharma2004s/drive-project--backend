// routes/index.routes.js
const express = require('express');
const authMiddleware = require('../middlewares/authe');
const firebase = require('../Config/firebase.config');
const router = express.Router();
const upload = require('../Config/multer.config');
const fileModel = require('../models/files.models');

// 📂 Home page: List all user files
router.get('/home', authMiddleware, async (req, res) => {
  try {
    const userFiles = await fileModel.find({
      user: req.user.userId
    });

    console.log(userFiles);

    // Throw statement should not be here unless intentional
    // throw('error')

    res.render('home', {
      files: userFiles
    });

  } catch (err) {
    console.error('Error fetching files:', err);
    res.status(500).json({ message: 'Something went wrong' });
  }
});

// 📤 File Upload
router.post('/upload', authMiddleware, upload.single('file'), async (req, res) => {
  try {
    console.log(req.file);

    if (!req.file) {
      return res.status(400).json({ message: 'File upload failed' });
    }

    const newFile = await fileModel.create({
      path: req.file.path,
      originalname: req.file.originalname,
      user: req.user.userId
    });

    res.json(newFile);
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ message: 'Something went wrong while uploading' });
  }
});

// 📥 Download File (get signed URL)
router.get('/download/:path', authMiddleware, async (req, res) => {
  try {
    const loggedInUserId = req.user.userId;
    const path = req.params.path;

    const file = await fileModel.findOne({
      user: loggedInUserId,
      path: path
    });

    if (!file) {
      return res.status(401).json({
        message: 'Unauthorized: File not found or not yours'
      });
    }

    const [signedUrl] = await firebase.storage().bucket().file(path).getSignedUrl({
      action: 'read',
      expires: Date.now() + 60 * 1000 // 1 minute expiry
    });

    console.log(signedUrl);
    res.redirect(signedUrl);

  } catch (err) {
    console.error('Download error:', err);
    res.status(500).json({ message: 'Something went wrong while generating download link' });
  }
});

module.exports = router;

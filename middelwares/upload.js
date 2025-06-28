const multer = require('multer');
const path = require('path');
const fs = require('fs');

// Utiliser multer memory pour stocker en mémoire (si tu veux traiter plus tard)
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    // On récupère la sous-catégorie depuis le body
    const sousCategoryName = req.query.sousCategoryName || 'default';
    const folderPath = path.join('uploads/images', sousCategoryName);

    // Créer le dossier s'il n'existe pas
    if (!fs.existsSync(folderPath)) {
      fs.mkdirSync(folderPath, { recursive: true });
    }

    cb(null, folderPath); // destination finale
  },
  filename: function (req, file, cb) {
    cb(null,file.originalname);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|webp/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);
  if (extname && mimetype) {
    return cb(null, true);
  }
  cb(new Error('Seules les images sont autorisées'));
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter
});

module.exports = upload;

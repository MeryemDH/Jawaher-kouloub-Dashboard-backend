const Citations = require('../models/Citations.models.js');
const Image = require('../models/Image.models.js');
const SousCategorie = require('../models/SousCategoies.models.js');
const Categorie = require('../models/Categories.models.js');
const path = require('path');

const createCitationWithImage = async (req, res) => {
  try {
    const {
      citation,
      oldSousCategorieName,
      oldCategorieName,
      description,
      metaDescription,
      metaTitle,
      type,
      author,
      imageDescription,
      imageDimension
    } = req.body;

    const file = req.file;

    // ✅ Vérification des champs obligatoires
    if (!citation || !oldSousCategorieName || !oldCategorieName || !file) {
      return res.status(400).json({
        error: "Les champs 'text', 'sousCategoryName', 'categoryName' et 'file' sont obligatoires."
      });
    }

    // ✅ Récupérer la catégorie
    const category = await Categorie.findOne({ where: { name: oldCategorieName } });
    if (!category) {
      return res.status(404).json({ error: "Catégorie non trouvée." });
    }

    // ✅ Récupérer la sous-catégorie liée à cette catégorie
    const sousCategory = await SousCategorie.findOne({
      where: {
        name: oldSousCategorieName,
        categoryId: category.id
      }
    });

    if (!sousCategory) {
      return res.status(404).json({ error: "Sous-catégorie non trouvée." });
    }

    // ✅ Créer la citation
    const Citation = await Citations.create({
      text:citation,
      description,
      metaDescription,
      metaTitle,
      type,
      author,
      sousCategoryId: sousCategory.id,
    });

    // ✅ Créer l'image associée
    const image = await Image.create({
      path:  `/img/${sousCategory.name}/${file.filename}` ,
      pathWeb: `/img/${sousCategory.name}/${file.filename}`,
      description: imageDescription,
      size: file.size,
      dimension: imageDimension,
      citationId: citation.id,
      sousCategoryId : sousCategory.id
    });

    return res.status(201).json({
      message: 'Citation et image ajoutées avec succès',
      Citation,
      image,
    });

  } catch (error) {
    return res.status(500).json({ error: error.message });
  }
};

module.exports = {
  createCitationWithImage,
};

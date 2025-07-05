const CategorieModel = require('../models/Categories.models.js');
const SousCategoriesModel = require('../models/SousCategoies.models.js');
const { Op } = require('sequelize');

//  Obtenir toutes les sous-catégories
const GetSousCategories = async (req, res) => {
  try {
    const souscategories = await SousCategoriesModel.findAll({
      attributes: ['name'], // uniquement le nom de la sous-catégorie
      include: {
        model: CategorieModel,
        as: 'categorie',
        attributes: ['name'], // uniquement le nom de la catégorie
      }
    });

    if (!souscategories || souscategories.length === 0) {
      return res.status(404).json({ message: "Aucune sous-catégorie trouvée." });
    }

    const result = souscategories.map(souscat => ({
      sousCategorie: souscat.name,
      categorie: souscat.categorie?.name || null
    }));

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      message: "Erreur serveur lors de la récupération des sous-catégories.",
      error: error.message,
    });
  }
};

// ✅ Obtenir une sous-catégorie par nom
const GetSousCategory = async (req, res) => {
  try {
    const { souscategory } = req.body;

    if (!souscategory) {
      return res.status(400).json({ message: "Le nom de la sous-catégorie est requis." });
    }

    const found = await SousCategoriesModel.findOne({
      where: { name: souscategory },
    });

    if (!found) {
      return res.status(404).json({ message: "Sous-catégorie non trouvée." });
    }

    return res.status(200).json(found);
  } catch (error) {
    return res.status(500).json({
      message: `Erreur serveur lors de la récupération de la sous-catégorie : ${req.body.souscategory}`,
      error: error.message,
    });
  }
};

// ✅ Insérer une nouvelle sous-catégorie
const InsertSousCategory = async (req, res) => {
  try {
  
    const {
      sousCategoryName,
      sousCategoryDescription,
      sousCategoryMetaDescription,
      sousCategoryMetaTitle,
      etatsouscategorie,
      icon,
      oldCategorieName,
    } = req.body;

    if (!oldCategorieName || !sousCategoryName) {
      return res.status(400).json({ message: "Le nom de la catégorie et de la sous-catégorie est requis." });
    }

    // Vérifie si la catégorie existe
    const category = await CategorieModel.findOne({ where: { name: oldCategorieName } });

    if (!category) {
      return res.status(404).json({ message: "Catégorie non trouvée." });
    }

    // Vérifie si la sous-catégorie existe déjà
    const existingSousCategory = await SousCategoriesModel.findOne({
      where: {
        name: sousCategoryName,
        categoryId: category.id,
      },
    });

    if (existingSousCategory) {
      return res.status(409).json({ message: "Cette sous-catégorie existe déjà pour cette catégorie." });
    }

    // Crée la sous-catégorie
    const newSousCategory = await SousCategoriesModel.create({
      name: sousCategoryName,
      description: sousCategoryDescription,
      metaDescription: sousCategoryMetaDescription,
      metaTitle: sousCategoryMetaTitle,
      etat: etatsouscategorie,
      icon,
      categoryId: category.id,
    });

    return res.status(201).json({ message: "Sous-catégorie ajoutée avec succès.", sousCategorie: newSousCategory });

  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur lors de la création de la sous-catégorie.", error: error.message });
  }
};

module.exports = {
  GetSousCategories,
  GetSousCategory,
  InsertSousCategory,

};

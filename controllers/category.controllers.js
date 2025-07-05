const CategorieModel = require ('../models/Categories.models.js')
const { Op } = require("sequelize");

/*function cleanArabic(str) {
    return str
      .replace(/[\u064B-\u065F]/g, '')  // Harakats
      .replace(/\u0651/g, '')           // Shadda
      .replace(/أ|إ|آ/g, 'ا')           // Alif variantes
      .replace(/ى/g, 'ي')               // Alif maqsura
      .replace(/ة/g, 'ه')               // Ta marbuta
      .replace(/ؤ/g, 'و')               // Waw hamza
      .replace(/ئ/g, 'ي')               // Ya hamza
      .replace(/\s+/g, ' ')             // Extra spaces
      .trim();
  }
*/
  const GetCategories = async (req, res) => {
  try {
    let categories = await CategorieModel.findAll();
    if (categories) {
      res.json(categories.map(category => category.name));
    } else {
      res.status(404).json({ message: "Catégorie non trouvée" });
    }
  } catch (error) {
    res.status(500).json({ message: "Erreur serveur lors de la récupération des catégories" });
  }
};

  const GetCategory = async (req, res) => {
  try {
    const { category } = req.body;
    if (!category) {
      return res.status(400).json({ message: "Le nom de la catégorie est requis." });
    }


    const CategorieTrouvee = await CategorieModel.findOne({
      where: { name: category }
    });
    
    if (!CategorieTrouvee) {
      return res.status(404).json({ message: "Catégorie non trouvée." });
    }

    return res.status(200).json({ category: CategorieTrouvee.name });

  } catch (error) {
    return res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};


  const InsertCategory=async(req , res) =>{
  try {
    const {CategorieName,Categorydescription,Categorymetadescription,CategoryMetatitle,etatcategorie}= req.body ;
    if(CategorieName){
      
      let categorytrouvee = await CategorieModel.findOne({ where: { name: CategorieName } });
      if (categorytrouvee) {
        return res.status(404).json({ message: "Catégorie existe déjà !" });

      } 
      const newcategory = await CategorieModel.create({ name: CategorieName ,description:Categorydescription,metaDescription:Categorymetadescription,metaTitle:CategoryMetatitle,etat:etatcategorie });
      if(!newcategory)return  res.status(500).json({ message: "Erreur serveur  lors de la création du catégorie !" });
      return res.status(200).json({message : "Categorie ajoutée avec succée "});
    }


  } catch (error) {
      return res.status(500).json({ message: "Erreur serveur lors de la création du catégorie !", error: error.message });

  }
}


//recherche les categories qui contient une chaine de caractère spécifique 
const RechercheCategories = async (req, res) => {
  try {
    const { q } = req.body;

    if (!q) {
      return res.status(400).json({ message: "La chaîne de recherche est requise." });
    }

    const matchingCategories = await CategorieModel.findAll({
      where: {
        name: {
          [Op.like]: `%${q}%`
        }
      },
     // limit: 10 // Limite le nombre de résultats, à adapter selon ton besoin
    });

    return res.status(200).json(matchingCategories.map(c => c.name));
  } catch (error) {
    return res.status(500).json({ message: "Erreur lors de la recherche des catégories.", error: error.message });
  }
};

module.exports = {
  GetCategory,
  GetCategories,
  InsertCategory,
  RechercheCategories, 
};


var express = require('express');
const passport = require('passport');
const { inRole, ROLES } = require('../security/Rolemiddelware');
const {
  GetSousCategories,
  GetSousCategory,
  InsertSousCategory,
} = require('../controllers/souscategory.controllers');

var router = express.Router();

// Récupérer toutes les sous-catégories (ADMIN seulement)
router.get('/', 
  passport.authenticate('jwt', { session: false }), 
  inRole(ROLES.ADMIN), 
  GetSousCategories
);

// Récupérer une sous-catégorie spécifique par nom (ADMIN seulement)
router.post('/souscategory', 
  passport.authenticate('jwt', { session: false }), 
  inRole(ROLES.ADMIN), 
  GetSousCategory
);

// Insérer une nouvelle sous-catégorie (ADMIN seulement)
router.post('/insertsouscategory', 
  passport.authenticate('jwt', { session: false }), 
  inRole(ROLES.ADMIN), 
  InsertSousCategory
);


module.exports = router ;

var express = require('express');
const { inRole, ROLES } = require('../security/Rolemiddelware');
const passport=require('passport') ;
const { GetCategory, GetCategories, InsertCategory, RechercheCategories } = require('../controllers/category.controllers');
var router = express.Router();

router.get('/category',passport.authenticate('jwt', { session: false }),inRole(ROLES.ADMIN),GetCategory );
router.get('/',passport.authenticate('jwt', { session: false }),inRole(ROLES.ADMIN),GetCategories);
router.post('/insertcategory',passport.authenticate('jwt', { session: false }),inRole(ROLES.ADMIN),InsertCategory);
router.post('/rechercheCategories',passport.authenticate('jwt', { session: false }),RechercheCategories);

module.exports = router;




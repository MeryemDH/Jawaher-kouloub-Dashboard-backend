var express = require('express');
const {Login, profile} = require('../controllers/users.controllers');
const { FindSingleProfile } = require('../controllers/profile.controllers');
const { inRole, ROLES } = require('../security/Rolemiddelware');
const passport=require('passport') ;
var router = express.Router();

/*login route*/
router.post('/login',Login );
router.get('/me',passport.authenticate('jwt', { session: false }),inRole(ROLES.ADMIN),profile)

/*get one profile route */
//router.get('/profile',passport.authentixcate('jwt', { session: false }),inRole(ROLES.ADMIN),FindSingleProfile)

module.exports = router;

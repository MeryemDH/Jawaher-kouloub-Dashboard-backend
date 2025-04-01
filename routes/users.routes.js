var express = require('express');
const {Login} = require('../controllers/users.controllers');
const { FindSingleProfile } = require('../controllers/profile.controllers');
const { inRole, ROLES } = require('../security/Rolemiddelware');
const passport=require('passport') ;
var router = express.Router();

/*login route*/
router.post('/login',Login );
/*get one profile route */
//router.get('/profile',passport.authentixcate('jwt', { session: false }),inRole(ROLES.ADMIN),FindSingleProfile)

module.exports = router;

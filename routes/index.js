var express = require('express');
var router = express.Router();

const {Login} = require('../controllers/users.controllers');

/* GET home page. */
router.post('/login',Login );


module.exports = router;

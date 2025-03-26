var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var usersroutes = require('./routes/users.routes');
const sequelize = require("./BDconnection");
require('./models/users.models') ;
require('dotenv').config();
const passport = require("passport") ;


var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

/*passport*/
app.use(passport.initialize());
require('./security/passport')(passport) ;

app.use('/api', usersroutes);

module.exports = app;

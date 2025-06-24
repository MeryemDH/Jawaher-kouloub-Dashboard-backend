var express = require('express');
var path = require('path');

var cookieParser = require('cookie-parser');
var logger = require('morgan');

var usersroutes = require('./routes/users.routes');
var categoriesroutes = require('./routes/categories.routes');

const sequelize = require("./BDconnection");
require('./models/users.models') ;
require('dotenv').config();
const passport = require("passport") ;
const cors = require('cors');
var app = express();

app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));

app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");  
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    next();
});
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

/*passport*/
app.use(passport.initialize());
require('./security/passport')(passport) ;

app.use('/api', usersroutes);
app.use('/api/categories',categoriesroutes);

module.exports = app;

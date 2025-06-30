var express = require('express');
var path = require('path');

var cookieParser = require('cookie-parser');
var logger = require('morgan');

var usersroutes = require('./routes/users.routes');
var categoriesroutes = require('./routes/categories.routes');
var souscategoriesroutes = require('./routes/souscategories.routes');
var citations = require('./routes/citations.routes');

const sequelize = require("./BDconnection");
require('./models/users.models') ;
require('dotenv').config();
const passport = require("passport") ;
const cors = require('cors');
const SousCategoriesModel = require('./models/SousCategoies.models');
const CategorieModel = require('./models/Categories.models');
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
app.use('/uploads', express.static('uploads')); // Sert les fichiers dans le dossier "uploads"

/*passport*/
app.use(passport.initialize());
require('./security/passport')(passport) ;

// Une catégorie a plusieurs sous-catégories
CategorieModel.hasMany(SousCategoriesModel, {
  foreignKey: 'categoryId',
  as: 'sousCategories',
});

// Une sous-catégorie appartient à une catégorie
SousCategoriesModel.belongsTo(CategorieModel, {
  foreignKey: 'categoryId',
  as: 'categorie',
});

app.use('/api', usersroutes);
app.use('/api/categories',categoriesroutes);
app.use('/api/souscategories',souscategoriesroutes);
app.use('/api/citations',citations);

module.exports = app;

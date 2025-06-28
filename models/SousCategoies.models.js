const { DataTypes } = require('sequelize');
const sequelize = require('../BDconnection.js');

const SousCategoriesModel = sequelize.define('SousCategories', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    description: {
        type: DataTypes.STRING,
    },
    metaDescription: {
        type: DataTypes.STRING,
    },
    metaTitle: {
        type: DataTypes.STRING,
    },
    nbLikes: {
        type: DataTypes.INTEGER,
        defaultValue:0,
    },
    etat : {
       type: DataTypes.ENUM('publié', 'supprimé', 'non publié', 'archivé'),
    },
    nbPartages: {
        type: DataTypes.INTEGER,
         defaultValue:0,
    },
    icon : {
       type:DataTypes.STRING,
    },
   
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    categoryId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'Categories',
            key: 'id',
        },
    
    }, 
}, {
    tableName: 'SousCategories', 
    charset: 'utf8mb4', 
    collate: 'utf8mb4_unicode_ci',
} ,
{
    indexes: [
      { fields: ['categoryId'] },
    ],
  }

);

module.exports = SousCategoriesModel;

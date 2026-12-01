const { DataTypes } = require('sequelize');
const sequelize = require('../BDconnection.js');

const CategorieModel = sequelize.define('Categories', {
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
        type: DataTypes.ENUM('منشور على الموقع الإلكتروني', 'محذوف', 'غير منشور ', 'مؤرشف')    },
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
    updatedAt :{
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW, 
    } 
  
    
}, {
    tableName: 'Categories',
    charset: 'utf8mb4', 
    collate: 'utf8mb4_unicode_ci',  
}, 
{
    indexes: [
      { fields: ['name'] },
    ],
  }
);



module.exports = CategorieModel;

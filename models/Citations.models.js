const { DataTypes } = require('sequelize');
const sequelize = require('../BDconnection.js');

const Citations = sequelize.define('Citations', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    text: {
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
    type:{
        type: DataTypes.ENUM('versets coran','hadith', 'proverbe', 'extrait', 'sagesse', 'poème'),

    },
    author: {
        type: DataTypes.STRING,
    },
    nbPartagesINSTA : {
        type:DataTypes.INTEGER ,
        defaultValue:0,
    },
    nbPartagesTIKTOK : {
        type:DataTypes.INTEGER ,
        defaultValue:0,
    },
    nbPartagesTWITER: {
        type:DataTypes.INTEGER ,
        defaultValue:0,
    },
    nbPartagesFB : {
        type:DataTypes.INTEGER ,
        defaultValue:0,
    },
    nbLikes: {
        type:DataTypes.INTEGER ,
        defaultValue:0,
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    sousCategoryId: {
    type: DataTypes.INTEGER,
    allowNull: true,/*false*/
    references: {
        model: 'SousCategories',
        key: 'id',
    },
    
    }, 
}, {
    tableName: 'Citations', 
    indexes: [
        { fields: ['text',/*'sousCategoryId'*/] }, 
    ],
});

module.exports= Citations;

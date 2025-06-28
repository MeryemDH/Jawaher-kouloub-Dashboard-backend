const { DataTypes } = require('sequelize');
const sequelize = require('../BDconnection.js');

const ImageModel = sequelize.define('Image', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  path: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  pathWeb: {
    type: DataTypes.STRING,
  },
  description : {
    type: DataTypes.STRING,
  },
  /*contentType:{
    type: DataTypes.ENUM('png','jpg', 'jpeg', 'webp'),

  },*/
  size : {
    type: DataTypes.INTEGER,
  },
  dimension : {
    type: DataTypes.STRING,
  },
  nbLikes: {
    type: DataTypes.INTEGER,
    defaultValue: 0,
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
  sousCategoryId: {/*on va eliminer cette foreign key , car chaque image est relié avec une citation ey pas avec sous categorie */
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
        model: 'SousCategories',
        key: 'id',
    },
    
    }, 
  citationId: {
    type: DataTypes.INTEGER,
    allowNull: true,/*false*/
    references: {
        model: 'Citations',
        key: 'id',
    },
    
    }, 

} ,
{
  tableName: 'Images', 
  indexes: [
      { fields: ['sousCategoryId'] }, 
  ],
}
);

module.exports = ImageModel ;
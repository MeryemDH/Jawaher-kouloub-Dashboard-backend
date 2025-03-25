const { DataTypes } =require('sequelize') ;
const  sequelize = require('../BDconnection.js') ; 

const UserModel = sequelize.define('Users', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    login:{
        type: DataTypes.STRING,
        allowNull: false,
    } ,
    password:{
        type: DataTypes.STRING,
        allowNull: false,
    } ,
    role:{
        type: DataTypes.STRING,
        allowNull: false,
    } ,
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
});

module.exports = UserModel ;

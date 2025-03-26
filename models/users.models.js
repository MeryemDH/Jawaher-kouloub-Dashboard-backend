const { DataTypes } = require('sequelize');
const sequelize = require('../BDconnection.js');
const bcrypt = require('bcryptjs');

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
    unique: true, 
  },
  login: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  password: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  role: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW,
  },
});

async function createTables() {
  try {
    await UserModel.sync({ alter: true });
  } catch (err) {
    console.error('Erreur lors de la création des tables:', err);
  }
}

async function createAdmin() {
  try {
    const passwordAdmin = process.env.PASSWORD_ADMIN || 'defaultPassword';
    const hash = bcrypt.hashSync(passwordAdmin, 10);
    const admin = await UserModel.create({
      name: 'dalel',
      email: 'ammardalel07@gmail.com',
      login: 'admin',
      password: hash,
      role: 'ADMIN',
    });
    
    
    const users = await UserModel.findAll();
    console.log('Users:', users);
  } catch (err) {
    console.error('Erreur lors de la création de l\'admin:', err);
  }
}

//createTables();
//createAdmin();

module.exports = UserModel;

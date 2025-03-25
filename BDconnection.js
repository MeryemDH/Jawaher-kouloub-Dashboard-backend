const { Sequelize } =require('sequelize') ;
const dotenv = require("dotenv") ;

dotenv.config(); 

const sequelize = new Sequelize(process.env.database, process.env.user, process.env.password, {
    host: process.env.host,
    port: process.env.DATABASEPORT,
    dialect: 'mysql', 
    pool: {
        max: parseInt(process.env.connectionLimit, 10) || 10, 
        min: 0,
        acquire: 30000,
        idle: 10000,
    },
    dialectOptions: {
        charset: 'utf8mb4',
    },
    define: {
        charset: 'utf8mb4',
        collate: 'utf8mb4_unicode_ci',
    },
    logging: false ,
});

(async () => {
    try {
        await sequelize.authenticate();
        console.log('Connexion à la base de données réussie !');
    } catch (error) {
        console.error('Impossible de se connecter à la base de données :', error);
    }
})();

module.exports= sequelize;
const UserModel = require('../models/users.models');
const ValidateLogin = require('../validation/Login');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const Login = async (req, res) => {
    const { errors, isValid } = ValidateLogin(req.body);

    try {
        if (!isValid) {
            return res.status(400).json(errors);
        }

        console.log(req.body.login);
        const user = await UserModel.findOne({ where: { login: req.body.login } });

        if (!user) {
            errors.login = "Utilisateur non trouvé";
            return res.status(404).json(errors);
        }

        const isMatch = await bcrypt.compare(req.body.password, user.password);
        if (!isMatch) {
            errors.password = "Mot de passe incorrect";
            return res.status(400).json(errors);
        }

        
        const token = jwt.sign(
            {
                id: user.id,
                name: user.name,
                email: user.email,
                login: user.login,
                role: user.role
            },
            process.env.PRIVATE_KEY,
            { expiresIn: '12h' }
        );

        return res.status(200).json({
            message: "Connexion réussie",
            token: token
        });

    } catch (error) {
        return res.status(500).json({ error: error.message });
    }
};

module.exports = {
    Login,
};

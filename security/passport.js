const UserModel = require('../models/users.models');
const JwtStrategy = require('passport-jwt').Strategy;
const ExtractJwt = require('passport-jwt').ExtractJwt;


const cookieExtractor = function (req) {
    let token = null;
    if (req && req.cookies) {
        token = req.cookies.token;
    }
    return token;
};

const opts = {};
opts.jwtFromRequest = cookieExtractor; 
opts.secretOrKey = process.env.PRIVATE_KEY;

module.exports = (passport) => {
    passport.use(
        new JwtStrategy(opts, async (jwt_payload, done) => {
            try {
                const user = await UserModel.findOne({ where: { id: jwt_payload.id } });
                if (user) {
                    return done(null, user);
                }
                return done(null, false);
            } catch (err) {
                return done(err, false);
            }
        })
    );
};

const UserModel = require('../models/users.models');
const ValidateLogin = require('../validation/Login');

var jwt = require('jsonwebtoken');


const Login=async (req , res)=>{
    const {errors , isValid}=ValidateLogin(req.body) ;

    try{
       if(!isValid){
        res.status(404).json(errors);
       }
       else{
        UserModel.findOne({login : req.body.login})
        .then(user=>{
            if(!user){
                errors.login="not found user" ;
                res.status(404).json(errors);
            }
            else{
                var token = jwt.sign({ 
                    id:user.id ,
                    name : user.name,
                    email:user.email,
                    login:user.login ,
                    role: user.role
                 }, process.env.PRIVATE_KEY, {expiresIn : '8h' });

                res.status(200).json({
                    message:"success",
                    token:token
                })
            }
        })
       }
    }
    catch(error){
        res.status(404).json(error.message);
    }
}




module.exports={
    Login ,  
}
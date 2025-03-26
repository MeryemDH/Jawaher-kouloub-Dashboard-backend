const UserModel= require('../models/users.models')

const FindSingleProfile = async(req , res )=>{
    try{
        const data= await UserModel.findOne(
           { where:{id : req.user.id},
            attributes: ['name', 'email','role']}

        );
        res.status(200).json(data);

    }catch(error){
        res.status(404).json(error.message) ;
    }
}


module.exports={
    FindSingleProfile 
    
}

async function getAlluser(req,res){
    const {getAllUserService}=require("../services/userService")
    getAllUserService(req,res)
}

module.exports={
    getAlluser
}
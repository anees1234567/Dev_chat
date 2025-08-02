
const userService=require("@services/userService")


async function getAlluser(req,res){
   try {
      const result=await userService.getAllUsersService()
      res.send(200,data,"details fetched successfully")
   } catch (error) {
     next(error)
   }
}


async function getUserById(req, res, next) {
  try {
    const userId = req.params.id;
    const user = await userService.getUserByIdService(userId);
    res.send(200,user,"user details fetched succesfully")
  } catch (error) {
    next(error); 
  }
}

async function createUser(req,res,next){
    try{
        const result = await userService?.createUserService(req.body)
        res.send(200,result,"User created succsfully")
    }catch(error){
        next(error)
    }
}






module.exports={
    getAlluser,
    getUserById,
    createUser,
}
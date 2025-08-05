
const userService=require("@services/userService")


async function getAlluser(req,res,next){
   try {
      const result=await userService.getAllUsersService()
      res.success(200,result,"details fetched successfully")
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
        if(req.body?.id){
            const result =await userService?.updateUserService(req.body)
            res.success(200,result,"user Updated succefully")
        }else{
            
            console.log("create  is called")
            const result = await userService?.createUserService(req.body)
            res.success(200,result,"User created succsfully")
        }
    }catch(error){
        next(error)
    }
}

async function deleteUser(req,res,next){
    try {
        const userId=req.params.id
        const result=await userService?.deleteUserService(userId)
        res.success(200,result,"deleted succesfully")
    } catch (error) {
        next(error)
    }
}
module.exports={
    getAlluser,
    getUserById,
    createUser,
    deleteUser
}

const User=require("@models/UserModel")

async  function getAllUserService(){
    const result=await setTimeout(()=>({name:"anees",age:25}),1000)
    return result
}
async  function DeleteUserService(){
    const result=await setTimeout(()=>({name:"anees",age:25}),1000)
    return result
}

module.exports={
    getAllUserService,
    DeleteUserService
}



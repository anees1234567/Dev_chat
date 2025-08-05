const express=require("express")
const Router=express.Router()
const {getAlluser,createUser,getUserById,deleteUser}=require("@controller/userController")

console.log("insde router")
Router.get("/getAllUser",getAlluser)
Router.post("/createUser",createUser)
Router.post("/getUserById/:id",getUserById)
Router.delete("/deleteUser/:id",deleteUser)

module.exports=Router





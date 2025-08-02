const express=require("express")
const Router=express.Router()
const {getAlluser}=require("@controller/userController")


Router.get("/getAllUser",getAlluser)


module.exports=Router





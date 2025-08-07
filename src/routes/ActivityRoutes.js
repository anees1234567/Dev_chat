const { sendConnectionRequestController, CancelRequestController, acceptRequestController, showAllRequestController } = require("@/Controller/ActivityController")
const express=require("express")
const Router=express.Router()
const {activityValidator}=require("@utility/validators")




Router.post("/sendRequest",sendConnectionRequestController)
Router.post("/cancelRequest",CancelRequestController)
Router.post("/acceptRequest",acceptRequestController)
Router.post("/showAllRequest",showAllRequestController)

module.exports=Router





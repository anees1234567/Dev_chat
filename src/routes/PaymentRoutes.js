const express=require("express")
const Router=express.Router()
const {createOrder,verifyPayment,webhookController}=require("@controller/PaymentController")




Router.post("/create",createOrder)
Router.post("/verify",verifyPayment)
Router.post("/webhook",webhookController)



module.exports=Router





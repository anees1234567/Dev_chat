const {paymenOrderService, savepaymentStatus}=require("@services/PaymentService")
async function createOrder(req,res,next){
    try {
        const {membershipType ,name,emailId,amount}=req.body
        if(!membershipType,!name,!emailId,!amount){
            throw new Error("invalid order request")
        }
        const result =await paymenOrderService(req)
        res.success(200,null,"order created")

    } catch (error) {
        next(error)
    }

}

async function webhookController(req,res){
    try {
        const result= await savepaymentStatus(req)
        if(result){
            res.success(200,null,"payment succesfully saved")
        }else{
            throw new Error("failed to save payment")
        }
    } catch (error) {
        throw new Error("failed to save payment")
    }
}
async function verifyPayment(req,res){
    try {
        const result =await verifyPayment(req)
        res.success(200,null,result)
    } catch (error) {
        throw new Error("payment Verification failed")
    }
}

module.exports={createOrder,webhookController,verifyPayment}
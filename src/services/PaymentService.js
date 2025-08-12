
const razorpayInstance=require("@utility/Razopay")
const OrderSchema=require("@models/PaymentModel")

async function paymentOrderService(data){
    try {
     const orderData={
      amount: data.amount * 100,
      currency: "INR",
      receipt: "receipt#1",
      notes: {
        name:data.name,
        email:data.email,
        membershipType:data.membershipType
      }
    }
     const order = await razorpayInstance.orders.create(orderData);
     if(order.id){
         const newOrder =new OrderSchema(orderData)
         const saveorderInfo= await newOrder.save()
         return saveorderInfo
     }
    } catch (error) {
        throw new Error("Razopay Error,order creation failed")
    }
}

async function savepaymentStatus(data){
    try {
         const paymentDetails=data.payload.payment.entity;
         let  payment = await OrderSchema.findOne({ orderId: paymentDetails.order_id });
         if(!payment){
                throw new Error(`Order not found for ID: ${paymentDetails.order_id}`);
         }
         payment.status = paymentDetails.status;
         const result= await payment.save();
         return result
    } catch (error) {
        throw new Error("failed to save payment Details to the server")
    }
}

async  function verifyPayment(data){
    try {
        let  payment = await OrderSchema.findOne({ orderId:data.order_id });
        if(payment.status=="captured"){
            return msg="payment success"
        }else{
            return msg="payment verification failed"
        }
    } catch (error) {
        throw new Error("failed to validate payment");        
    }
}


module.exports={paymentOrderService,savepaymentStatus,verifyPayment}
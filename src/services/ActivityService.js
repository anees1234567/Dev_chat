const ConnectionModel = require("@models/ConnectionModel");
const ActivityModel = require("@models/ConnectionModel")
const UserModel = require("@models/UserModel")





async function sendRequest(data) {
    try {
        const ConnectionExist = await ConnectionModel.findOne({
            $or: [
                { requester: data.requesterId, recipient: data.recipientId },
                { requester: data.recipientId, recipient: data.requesterId }
            ],
            status: { $in: ["pending", ] }
        });

        if(ConnectionExist){
            throw new Error("connection exist")
        }else{
           const requestModel = new ActivityModel({ data })
           return result = await requestModel.save()
        }
    } catch (error) {
        throw new Error("failed to send request to the user")
    }
}

async function CancelRequest(data) {
    try {
        const result = await ConnectionModel.findOneAndDelete(
            {requester: data.requester, 
                recipient: data.recipient, 
                status: { $in: ["pending"] }
            });
            return result
    } catch (error) {
        throw new Error("failed to cancel the srequest")
    }
}

async function showAllRequest(data){
try {
    const activeRequest = await ConnectionModel.find({ recipient: data.recipient });
    return activeRequest
} catch (error) {
    throw new Error("failed to get all request")
}
}

async function AcceptRequest(data){
    try {
        const newConnection = new ConnectionModel({...data,status:"accepted"})
        return  result =await newConnection.save()
    } catch (error) {
        
        throw new Error("connection request failed")
    }

}





module.exports = { sendRequest,CancelRequest,showAllRequest,AcceptRequest }